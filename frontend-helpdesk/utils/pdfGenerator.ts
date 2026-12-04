import jsPDF from "jspdf";

export const handleCetakSoftware = (tiket: any) => {
  const doc = new jsPDF({
    orientation: "p",
    unit: "mm",
    format: "a4",
  });

  // 1. LOGO RSPJ (TETAP DI KIRI)
  try {
    doc.addImage("/logo.png", "PNG", 15, 10, 25, 12); 
  } catch (e) {
    console.warn("Logo tidak ditemukan.");
  }

  // 2. HEADER: JUDUL DI TENGAH (TANPA ALAMAT)
  doc.setFont("times", "bold");
  doc.setFontSize(11);
  doc.text("RUMAH SAKIT PERTAMINA JAYA", 105, 15, { align: "center" });
  doc.text("SURAT PERMINTAAN DEVELOPMENT DATA DAN INFORMASI", 105, 20, { align: "center" });

  // Garis Pembatas Header
  doc.setLineWidth(0.5);
  doc.line(15, 25, 195, 25);

  // 3. INFORMASI UNIT & TANGGAL
  doc.setFont("times", "normal");
  doc.setFontSize(10);
  
  const tglRequest = tiket.tanggal_lapor 
    ? new Date(tiket.tanggal_lapor).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
    : "-";

  doc.text(`Unit                    : ${tiket.lokasi_unit || "-"}`, 15, 35);
  doc.text(`Tgl. Permintaan : ${tglRequest}`, 15, 41);
  doc.text(`Sifat Data          :`, 15, 47);
  
  // Bullet Sifat Data
  doc.text(`a. Umum`, 45, 53);
  doc.text(`b. Rahasia`, 45, 59);
  
  // Penanda (X) Sifat Data
  if (tiket.sifat_data === "Rahasia") {
    doc.text("X", 41, 59);
  } else {
    doc.text("X", 41, 53);
  }

  // 4. TABEL UTAMA (4 KOLOM)
  const startY = 65;
  const startX = 15;

  doc.setFont("times", "bold");
  doc.rect(startX, startY, 15, 8); // NO
  doc.rect(startX + 15, startY, 115, 8); // JENIS DEVELOPMENT
  doc.rect(startX + 130, startY, 50, 8); // KETERANGAN
  
  doc.text("NO", startX + 4, startY + 5.5);
  doc.text("JENIS DEVELOPMENT/DATA", startX + 45, startY + 5.5);
  doc.text("KETERANGAN", startX + 140, startY + 5.5);

  // Isi Tabel
  doc.setFont("times", "normal");
  const rowH = 45; 
  doc.rect(startX, startY + 8, 15, rowH);
  doc.rect(startX + 15, startY + 8, 115, rowH);
  doc.rect(startX + 130, startY + 8, 50, rowH);

  doc.text("1", startX + 6, startY + 16);
  const jenisDev = doc.splitTextToSize(tiket.tipe_perangkat || "-", 110);
  doc.text(jenisDev, startX + 17, startY + 16);
  
  const ketDev = doc.splitTextToSize(tiket.deskripsi_keluhan || "-", 45);
  doc.text(ketDev, startX + 132, startY + 16);

  // 5. FOOTER & TANGGAL DIBERIKAN
  const footerY = startY + 8 + rowH + 10;
  doc.text(`Tanggal Diberikan : ____________________`, 15, footerY);

  const ttdY = footerY + 15;
  doc.text(`Jakarta, ${new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}`, 105, ttdY, { align: "center" });
  doc.text("Mengetahui;", 105, ttdY + 6, { align: "center" });

// 6. AREA TANDA TANGAN (4 GARIS - VERSI JARAK LEGA)
  const jarakTandaTangan = 30; // Ruang tinggi untuk tanda tangan basah
  const jedaKeBarisBawah = 25; // Jarak antara jabatan atas dan garis bawah

  // --- Baris Atas (Pemohon & Menyetujui) ---
  doc.setFontSize(10);
//   doc.text("Pemohon,", 30, ttdY + 15);
//   doc.text("Menyetujui,", 150, ttdY + 15);

  // Garis TTD Atas
  doc.line(15, ttdY + 15 + jarakTandaTangan, 75, ttdY + 15 + jarakTandaTangan); 
  doc.line(135, ttdY + 15 + jarakTandaTangan, 195, ttdY + 15 + jarakTandaTangan); 

  doc.setFontSize(8);
  doc.text("Spv. Unit", 38, ttdY + 15 + jarakTandaTangan + 4); 
  doc.text("Direktur", 160, ttdY + 15 + jarakTandaTangan + 4);

  // --- Baris Bawah (ICT Dev & Head of ICT) ---
  // Posisi Y untuk baris bawah dihitung dari garis atas + jeda
  const barisBawahY = ttdY + 15 + jarakTandaTangan + jedaKeBarisBawah;

  doc.line(15, barisBawahY, 75, barisBawahY); // Garis TTD 3
  doc.line(135, barisBawahY, 195, barisBawahY); // Garis TTD 4

  doc.text("ICT Dev.", 38, barisBawahY + 4);
  doc.text("Head of ICT", 158, barisBawahY + 4);

  // 7. SELESAI & DOWNLOAD
  doc.save(`Form_Permintaan_Data_${tiket.id_tiket}.pdf`);
};