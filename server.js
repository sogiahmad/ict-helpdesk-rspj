const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const nodemailer = require('nodemailer');
const bcrypt = require('bcrypt');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const PORT = process.env.PORT || 5000;
const FRONTEND_URL = process.env.FRONTEND_URL || "https://ict-helpdesk-rspj.vercel.app";
const allowedOrigins = [FRONTEND_URL, "https://ict-helpdesk-rspj.vercel.app", "http://localhost:3000"];
const corsOptions = {
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin) || /.vercel.app$/.test(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
};

// --- KONFIGURASI SERVER DENGAN SOCKET.IO ---
const server = http.createServer(app); 
const io = new Server(server, {
    cors: corsOptions
});

// --- MIDDLEWARE ---
app.use(cors(corsOptions));


app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// --- KONFIGURASI DATABASE (POOL) ---
const db = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'db_helpdesk_rspj',
    ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : undefined,
    waitForConnections: true,
    connectionLimit: 3,
    connectTimeout: 10000,
    enableKeepAlive: true,
    keepAliveInitialDelay: 0,
    queueLimit: 0
});

db.getConnection((err, conn) => {
    if (err) console.error('❌ Database Gagal Konek:', err.message);
    else {
        console.log('✅ Database Terkoneksi:', process.env.DB_NAME || 'db_helpdesk_rspj');
        conn.release();
    }
});

// --- KONFIGURASI SOCKET.IO (LISTENER) ---
io.on('connection', (socket) => {
    console.log('📡 Client Terhubung:', socket.id);
    socket.on('join_room', (userId) => {
        socket.join(`user_${userId}`);
        console.log(`🏠 User ${userId} masuk ke kamar: user_${userId}`);
    });
    socket.on('disconnect', () => {
        console.log('🔌 Client Terputus');
    });
});

// --- KONFIGURASI NODEMAILER ---
const EMAIL_USER = process.env.EMAIL_USER || 'ict.support.rspj@gmail.com';
const EMAIL_PASS = process.env.EMAIL_PASS || 'gbikxupkqwhmzkxy';

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS
    }
});

const kirimNotifikasi = (tujuan, subjek, pesan) => {
    const mailOptions = {
        from: `"IT Helpdesk RSPJ" <${EMAIL_USER}>`,
        to: tujuan,
        subject: subjek,
        text: pesan
    };
    transporter.sendMail(mailOptions, (err) => {
        if (err) console.error(`❌ Gagal kirim email ke ${tujuan}:`, err.message);
        else console.log(`📧 Email terkirim ke ${tujuan}`);
    });
};

// --- HEALTH CHECK ROUTE (UNTUK RAILWAY / RENDER) ---
app.get('/', (req, res) => {
    res.send('🚀 API ICT Helpdesk & Asset Management RSPJ Aktif!');
});

// --- API ROUTES ---

// 1A. Ambil Semua Aset (Untuk Halaman Utama/Inventory)
app.get('/api/aset', (req, res) => {
    const sql = "SELECT * FROM aset ORDER BY id_aset ASC";
    db.query(sql, (err, hasil) => {
        if (err) {
            console.error("❌ Error Get All Aset:", err.message);
            return res.status(500).json({ error: err.message });
        }
        res.json(hasil);
    });
});

// 1B. Ambil Detail Aset Tunggal (Untuk Halaman Detail [id])
app.get('/api/aset/:id', (req, res) => {
    const { id } = req.params;
    const sql = "SELECT * FROM aset WHERE id_aset = ?"; 
    
    db.query(sql, [id], (err, hasil) => {
        if (err) {
            console.error("❌ Error Get Detail Aset:", err.message);
            return res.status(500).json({ error: err.message });
        }
        
        if (hasil.length === 0) {
            return res.status(404).json({ pesan: "Aset tidak ditemukan di database" });
        }
        
        res.json(hasil[0]); 
    });
});

// 1C. Ambil Riwayat Tiket per Aset (Untuk Tabel History di Detail)
app.get('/api/aset/history/:id', (req, res) => {
    const { id } = req.params;
    const sql = `
        SELECT t.id_tiket, t.tanggal_lapor, t.deskripsi_keluhan, t.status_perbaikan, 
               p.nama_lengkap as pelapor
        FROM tiket t
        JOIN pengguna p ON t.id_pengguna = p.id_pengguna
        WHERE t.id_aset = ?
        ORDER BY t.tanggal_lapor DESC`;

    db.query(sql, [id], (err, hasil) => {
        if (err) {
            console.error("❌ Error Get Aset History:", err.message);
            return res.status(500).json({ error: err.message });
        }
        res.json(hasil || []);
    });
});

// 2. Simpan Tiket Baru
app.post('/api/tiket', (req, res) => {
    const { id_pengguna, id_aset, deskripsi_keluhan, tingkat_prioritas, foto_bukti, kategori_layanan, sifat_data } = req.body;
    
    let finalIdUser = parseInt(id_pengguna);
    if (isNaN(finalIdUser)) finalIdUser = 1;
    let finalIdAset = parseInt(id_aset);
    if (isNaN(finalIdAset)) finalIdAset = 1;

    const sqlInsert = `INSERT INTO tiket (id_pengguna, id_aset, deskripsi_keluhan, tingkat_prioritas, status_perbaikan, status_approval, foto_bukti, kategori_layanan, sifat_data) 
                       VALUES (?, ?, ?, ?, 'Menunggu IT', 'Pending', ?, ?, ?)`;

    db.query(sqlInsert, [finalIdUser, finalIdAset, deskripsi_keluhan, tingkat_prioritas, foto_bukti, kategori_layanan, sifat_data], (err, hasil) => {
        if (err) return res.status(500).json({ error: err.message });

        const sqlDetail = `
            SELECT p.nama_lengkap, a.tipe_perangkat, a.lokasi_unit 
            FROM pengguna p 
            LEFT JOIN aset a ON a.id_aset = ? 
            WHERE p.id_pengguna = ?`;

        db.query(sqlDetail, [finalIdAset, finalIdUser], (errDetail, hasilDetail) => {
            const data = hasilDetail[0] || {};
            const namaPelapor = data.nama_lengkap || "User Tidak Dikenal";
            const infoAset = data.tipe_perangkat ? `${data.tipe_perangkat} (${data.lokasi_unit})` : "Sistem/Aset Software";
            const kategoriText = kategori_layanan || "Umum";
            const prioritasText = tingkat_prioritas || "Normal";

            io.emit('notif_tiket_baru', {
                pesan: `Tiket Baru dari ${namaPelapor}`,
                deskripsi: deskripsi_keluhan,
                prioritas: prioritasText
            });

            const emailContent = `Halo Tim IT, ada laporan ${kategoriText.toUpperCase()} masuk.\n` +
                                `--------------------------------------------------\n` +
                                `DETAIL LAPORAN:\n` +
                                `--------------------------------------------------\n` +
                                `Jenis        : ${kategoriText}\n` +
                                `Pelapor      : ${namaPelapor} (ID: ${finalIdUser})\n` +
                                `Sistem/Aset  : ${infoAset}\n` +
                                `Detail       : ${deskripsi_keluhan}\n` +
                                `Prioritas    : ${prioritasText}\n` +
                                `--------------------------------------------------\n` +
                                `Segera cek dashboard IT Helpdesk untuk tindak lanjut.`;

            kirimNotifikasi(EMAIL_USER, `[${kategoriText.toUpperCase()}] [${prioritasText.toUpperCase()}] - ${namaPelapor}`, emailContent);
        });
        res.status(201).json({ pesan: 'Sukses', id_tiket: hasil.insertId });
    });
});

// 3. Ambil Semua Tiket (Monitoring)
app.get('/api/tiket', (req, res) => {
    const sql = `
        SELECT t.*, a.tipe_perangkat, a.serial_number, a.lokasi_unit,
               p.nama_lengkap as nama_pelapor, 
               tek.nama_lengkap as nama_teknisi, tek.no_telp as no_telp_teknisi
        FROM tiket t
        LEFT JOIN aset a ON t.id_aset = a.id_aset
        LEFT JOIN pengguna p ON t.id_pengguna = p.id_pengguna
        LEFT JOIN pengguna tek ON t.id_teknisi = tek.id_pengguna
        ORDER BY t.id_tiket DESC`;
    
    db.query(sql, (err, hasil) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(hasil);
    });
});

// 4. Update Tiket (Approval Admin)
app.put('/api/tiket/:id', (req, res) => {
    const { id } = req.params;
    const { status_approval, id_teknisi, target_selesai, komentar_it, status_perbaikan } = req.body;
    
    const sql = `UPDATE tiket SET status_approval=?, id_teknisi=?, target_selesai=?, komentar_it=?, status_perbaikan=? WHERE id_tiket=?`;
    
    db.query(sql, [status_approval, id_teknisi, target_selesai, komentar_it, status_perbaikan, id], (err) => {
        if (err) return res.status(500).json({ error: err.message });

        const sqlUser = `SELECT t.id_pengguna, t.deskripsi_keluhan, p.email, p.nama_lengkap, a.tipe_perangkat 
                         FROM tiket t JOIN pengguna p ON t.id_pengguna = p.id_pengguna 
                         LEFT JOIN aset a ON t.id_aset = a.id_aset WHERE t.id_tiket = ?`;

        db.query(sqlUser, [id], (errUser, resUser) => {
            if (!errUser && resUser.length > 0 && status_approval === 'Disetujui') {
                const u = resUser[0];
                const isiEmail = `Halo ${u.nama_lengkap},\n\nTiket #${id} telah DISETUJUI.\n` +
                                 `--------------------------------------------------\n` +
                                 `Aset/Sistem  : ${u.tipe_perangkat || 'Software/Data'}\n` +
                                 `Keluhan      : ${u.deskripsi_keluhan}\n` +
                                 `Target       : ${target_selesai || 'Segera'}\n` +
                                 `Komentar IT  : ${komentar_it || 'Sedang diproses.'}\n` +
                                 `--------------------------------------------------\n` +
                                 `Terima kasih.`;
                kirimNotifikasi(u.email, `[DISETUJUI] Update Tiket #${id}`, isiEmail);

                io.to(`user_${u.id_pengguna}`).emit('update_tiket_pribadi', {
                    id_tiket: id,
                    status: status_approval,
                    pesan: `Laporan kamu #${id} telah ${status_approval} oleh IT.`
                });
            }
        });
        res.json({ pesan: "Berhasil update tiket" });
    });
});

// 4b. Update Progress Teknisi
app.put('/api/tiket/progress/:id', (req, res) => {
    const { id } = req.params;
    const { status_perbaikan, komentar_it } = req.body;
    let sql = `UPDATE tiket SET status_perbaikan=?, komentar_it=?`;
    const params = [status_perbaikan, komentar_it];
    if (status_perbaikan === 'Selesai') sql += `, tanggal_selesai = NOW()`;
    sql += ` WHERE id_tiket=?`;
    params.push(id);

    db.query(sql, params, (err) => {
        if (err) return res.status(500).json({ error: "Gagal update progress" });
        
        io.emit('updateTiket', { 
            id: id, 
            status_perbaikan: status_perbaikan 
        });

        if (status_perbaikan === 'Selesai') {
            const sqlMail = `SELECT p.email FROM tiket t JOIN pengguna p ON t.id_pengguna = p.id_pengguna WHERE t.id_tiket = ?`;
            db.query(sqlMail, [id], (errM, resM) => {
                if (!errM && resM.length > 0) {
                    kirimNotifikasi(resM[0].email, '🎉 PERBAIKAN SELESAI', `Tiket #${id} selesai.`);
                }
            });
        }
        res.json({ pesan: "Progress diperbarui" });
    });
});     

// 5. Rating & Feedback
app.put('/api/tiket/feedback/:id', (req, res) => {
    const { id } = req.params;
    const { rating, feedback_user } = req.body;
    db.query(`UPDATE tiket SET rating = ?, feedback_user = ? WHERE id_tiket = ?`, [rating, feedback_user, id], (err) => {
        if (err) return res.status(500).json({ error: "Gagal" });
        db.query(`INSERT INTO log_tiket (id_tiket, status_perubahan, keterangan) VALUES (?, 'Feedback', ?)`, [id, `User memberi rating ${rating}`]);
        
        io.emit('notif_feedback', { id_tiket: id, rating });
        res.json({ pesan: "Feedback disimpan" });
    });
});

// 6. Detail Tiket
app.get('/api/tiket/:id', (req, res) => {
    const { id } = req.params;
    const sql = `
        SELECT 
            t.*, 
            a.tipe_perangkat, 
            a.serial_number, 
            a.lokasi_unit,
            p.nama_lengkap AS nama_pelapor
        FROM tiket t
        LEFT JOIN aset a ON t.id_aset = a.id_aset
        LEFT JOIN pengguna p ON t.id_pengguna = p.id_pengguna
        WHERE t.id_tiket = ?
    `;
    
    db.query(sql, [id], (err, hasil) => {
        if (err) {
            console.error("Database Error:", err);
            return res.status(500).json({ error: err.message });
        }
        if (hasil.length === 0) {
            return res.status(404).json({ pesan: "Tiket tidak ditemukan" });
        }
        res.json(hasil[0]);
    });
});

// 6B. Daftar Tiket per Pelapor
app.get('/api/tickets', (req, res) => {
    const { pelapor } = req.query;

    if (pelapor) {
        const sql = `
            SELECT t.*, p.nama_lengkap 
            FROM tiket t
            JOIN pengguna p ON t.id_pengguna = p.id_pengguna
            WHERE p.nama_lengkap = ? 
            ORDER BY t.tanggal_lapor DESC
        `;
        db.query(sql, [pelapor], (err, hasil) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(hasil);
        });
    } else {
        const sql = "SELECT * FROM tiket ORDER BY tanggal_lapor DESC";
        db.query(sql, (err, hasil) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(hasil);
        });
    }
});

// 7. Hapus Tiket
app.delete('/api/tiket/:id', (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM log_tiket WHERE id_tiket = ?", [id], (errLog) => {
        if (errLog) return res.status(500).json({ error: "Gagal menghapus data log terkait" });
        db.query("DELETE FROM tiket WHERE id_tiket = ?", [id], (errTiket) => {
            if (errTiket) return res.status(500).json({ error: "Gagal menghapus tiket utama" });
            res.json({ pesan: "Tiket berhasil dihapus secara permanen" });
        });
    });
});

// 8. Register
app.post('/api/register', async (req, res) => {
    const { nip, nama_lengkap, email, no_telp, peran, kata_sandi } = req.body;
    const checkSql = `SELECT * FROM pengguna WHERE nip = ? OR nama_lengkap = ?`;
    
    db.query(checkSql, [nip, nama_lengkap], async (err, hasil) => {
        if (err) return res.status(500).json({ pesan: 'Database Error' });
        if (hasil.length > 0) {
            return res.status(400).json({ pesan: 'NIP atau Nama Lengkap sudah terdaftar!' });
        }

        try {
            const salt = await bcrypt.genSalt(10);
            const hashPassword = await bcrypt.hash(kata_sandi, salt);
            db.query(
                `INSERT INTO pengguna (nip, nama_lengkap, email, no_telp, peran, kata_sandi) VALUES (?, ?, ?, ?, ?, ?)`, 
                [nip, nama_lengkap, email, no_telp, peran, hashPassword], 
                (err) => {
                    if (err) return res.status(500).json({ pesan: 'Gagal Registrasi' });
                    res.json({ pesan: 'Registrasi Berhasil' });
                }
            );
        } catch (e) { res.status(500).json({ pesan: 'Error' }); }
    });
});

// 9. Login
app.post('/api/login', (req, res) => {
    const { identifier, kata_sandi } = req.body; 
    const sql = `SELECT * FROM pengguna WHERE nip = ? OR nama_lengkap = ?`;

    db.query(sql, [identifier, identifier], async (err, hasil) => {
        if (err) return res.status(500).json({ pesan: 'Database Error', detail: err });
        if (hasil.length === 0) {
            return res.status(401).json({ pesan: 'NIP atau Nama tidak ditemukan' });
        }

        const match = await bcrypt.compare(kata_sandi, hasil[0].kata_sandi);
        if (match) {
            const user = hasil[0];
            delete user.kata_sandi; 
            res.json({ pesan: 'Login Berhasil', user });
        } else {
            res.status(401).json({ pesan: 'Password salah' });
        }
    });
});

// A. Ganti Password Sendiri
app.post('/api/ganti-password', async (req, res) => {
    const { nip, password_lama, password_baru } = req.body;
    db.query('SELECT kata_sandi FROM pengguna WHERE nip = ?', [nip], async (err, hasil) => {
        if (err || hasil.length === 0) return res.status(404).json({ pesan: 'User tidak ditemukan' });

        const match = await bcrypt.compare(password_lama, hasil[0].kata_sandi);
        if (!match) return res.status(401).json({ pesan: 'Password lama salah!' });

        const salt = await bcrypt.genSalt(10);
        const hashBaru = await bcrypt.hash(password_baru, salt);
        db.query('UPDATE pengguna SET kata_sandi = ? WHERE nip = ?', [hashBaru, nip], (err) => {
            if (err) return res.status(500).json({ pesan: 'Gagal update database' });
            res.json({ pesan: 'Berhasil' });
        });
    });
});

// B. Admin Reset Password
app.post('/api/admin/reset-password', async (req, res) => {
    const { nip_target } = req.body;
    const passDefault = "RSPJ123";
    const salt = await bcrypt.genSalt(10);
    const hashDefault = await bcrypt.hash(passDefault, salt);

    db.query('UPDATE pengguna SET kata_sandi = ? WHERE nip = ?', [hashDefault, nip_target], (err) => {
        if (err) return res.status(500).json({ pesan: 'Gagal reset' });
        res.json({ pesan: 'Berhasil' });
    });
});

// Endpoint Ambil Semua Pegawai
app.get('/api/users', (req, res) => {
    const sql = "SELECT nip, nama_lengkap, email, no_telp, peran FROM pengguna ORDER BY nama_lengkap ASC";
    db.query(sql, (err, hasil) => {
        if (err) return res.status(500).json({ pesan: "Gagal mengambil data", error: err });
        res.json(hasil);
    });
});

// 10. API Logs
app.get('/api/logs', (req, res) => {
    const sql = `SELECT l.*, t.deskripsi_keluhan FROM log_tiket l LEFT JOIN tiket t ON l.id_tiket = t.id_tiket ORDER BY l.id_log DESC LIMIT 5`; 
    db.query(sql, (err, hasil) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(hasil);
    });
});

// 11. API Statistik
app.get('/api/statistik', (req, res) => {
    const { range } = req.query;
    const filterBulan = range === 'year' ? "" : "WHERE t.tanggal_lapor >= DATE_SUB(NOW(), INTERVAL 1 MONTH)";
    const filterBulanTanpaAlias = range === 'year' ? "" : "WHERE tanggal_lapor >= DATE_SUB(NOW(), INTERVAL 1 MONTH)";
    const junction = range === 'year' ? "WHERE" : "AND";

    const queries = {
        totalAset: "SELECT COUNT(*) as total FROM aset",
        tiketPending: `SELECT COUNT(*) as total FROM tiket ${filterBulanTanpaAlias} ${junction} status_perbaikan IN ('Menunggu IT', 'Sedang Dikerjakan', 'Pengecekan Lanjut')`,
        tiketSelesaiTotal: `SELECT COUNT(*) as total FROM tiket ${filterBulanTanpaAlias} ${junction} status_perbaikan = 'Selesai'`,
        rataRatingGlobal: "SELECT AVG(rating) as total FROM tiket WHERE rating > 0", 
        dataTren: `SELECT DATE_FORMAT(tanggal_lapor, '%b') as bulan, COUNT(*) as jumlah FROM tiket GROUP BY MONTH(tanggal_lapor) ORDER BY MONTH(tanggal_lapor) ASC LIMIT 12`,
        dataKategori: `SELECT a.tipe_perangkat as name, COUNT(t.id_tiket) as value FROM tiket t JOIN aset a ON t.id_aset = a.id_aset ${filterBulan} GROUP BY a.tipe_perangkat ORDER BY value DESC LIMIT 5`,
        performaTeknisi: `SELECT p.id_pengguna, p.nama_lengkap, COUNT(t.id_tiket) as total_selesai, AVG(t.rating) as rata_rating FROM pengguna p JOIN tiket t ON p.id_pengguna = t.id_teknisi WHERE t.status_perbaikan = 'Selesai' GROUP BY p.id_pengguna ORDER BY total_selesai DESC`
    };

    const promises = Object.keys(queries).map(key => {
        return new Promise((resolve, reject) => {
            db.query(queries[key], (err, result) => {
                if (err) reject(err);
                else resolve({ key, data: result });
            });
        });
    });

    Promise.all(promises).then(results => {
        const response = {};
        results.forEach(resObj => {
            if (['totalAset', 'tiketPending', 'tiketSelesaiTotal', 'rataRatingGlobal'].includes(resObj.key)) response[resObj.key] = resObj.data[0]?.total || 0;
            else response[resObj.key] = resObj.data;
        });

        res.json({ 
            totalAset: response.totalAset, 
            tiketPending: response.tiketPending, 
            tiketSelesai: response.tiketSelesaiTotal, 
            rataRating: response.rataRatingGlobal, 
            chartTren: response.dataTren, 
            chartKategori: response.dataKategori, 
            teknisi: response.performaTeknisi 
        });
    }).catch(err => {
        console.error("❌ Error Statistik:", err.message);
        res.status(500).send("Error Statistik");
    });
});

// D. Update Data Aset
app.put('/api/aset/:id', (req, res) => {
    const { id } = req.params;
    const { 
        kepemilikan, nama_user, sppb, fungsi, 
        tipe_perangkat, serial_number, nama_teknisi, 
        lokasi_unit, status_kondisi, kesimpulan 
    } = req.body;

    const sql = `
        UPDATE aset SET 
            kepemilikan = ?, nama_user = ?, sppb = ?, fungsi = ?, 
            tipe_perangkat = ?, serial_number = ?, nama_teknisi = ?, 
            lokasi_unit = ?, status_kondisi = ?, kesimpulan = ? 
        WHERE id_aset = ?`;

    const values = [
        kepemilikan, nama_user, sppb, fungsi, 
        tipe_perangkat, serial_number, nama_teknisi, 
        lokasi_unit, status_kondisi, kesimpulan, 
        id
    ];

    db.query(sql, values, (err, hasil) => {
        if (err) {
            console.error("❌ Gagal Update DB:", err.message);
            return res.status(500).json({ error: err.message });
        }
        if (hasil.affectedRows === 0) {
            return res.status(404).json({ pesan: "Aset tidak ditemukan" });
        }
        console.log(`✅ Aset ID ${id} berhasil diperbarui`);
        res.json({ pesan: "Database berhasil diperbarui" });
    });
});

// Endpoint Ambil Semua Sparepart
app.get('/api/spareparts', (req, res) => {
    const sql = "SELECT * FROM spareparts ORDER BY nama_barang ASC";
    db.query(sql, (err, hasil) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(hasil);
    });
});

// Endpoint Tambah/Update Stok
app.put('/api/spareparts/:id', (req, res) => {
    const { id } = req.params;
    const { stok } = req.body;
    const sql = "UPDATE spareparts SET stok = ? WHERE id_part = ?";
    db.query(sql, [stok, id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ pesan: "Stok berhasil diperbarui" });
    });
});

// Endpoint Registrasi Sparepart Baru
app.post('/api/spareparts', (req, res) => {
    const { nama_barang, kategori, stok, satuan, min_stok, lokasi_rak } = req.body;
    const sql = `INSERT INTO spareparts (nama_barang, kategori, stok, satuan, min_stok, lokasi_rak) 
                 VALUES (?, ?, ?, ?, ?, ?)`;
    
    db.query(sql, [nama_barang, kategori, stok, satuan, min_stok, lokasi_rak], (err, hasil) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ pesan: "Barang baru berhasil didaftarkan!", id: hasil.insertId });
    });
});

// Endpoint Hapus Sparepart
app.delete('/api/spareparts/:id', (req, res) => {
    const { id } = req.params;
    const sql = "DELETE FROM spareparts WHERE id_part = ?";
    db.query(sql, [id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ pesan: "Barang berhasil dihapus dari sistem" });
    });
});

server.listen(PORT, () => {
    console.log(`🚀 Server RSPJ berjalan di port ${PORT} (Socket.io Ready)`);
});