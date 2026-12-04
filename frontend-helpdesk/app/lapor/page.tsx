"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useState, Suspense, useEffect } from "react";
import Link from "next/link";

function FormLaporContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const idAset = searchParams.get("id");
  const namaAset = searchParams.get("nama");
  const kategoriParam = searchParams.get("kategori");

  const [keluhan, setKeluhan] = useState("");
  const [prioritas, setPrioritas] = useState("Biasa");
  const [foto, setFoto] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState<any>(null);

  const [kategori, setKategori] = useState("Hardware");
  const [sifatData, setSifatData] = useState("-");

 // --- 1. LOGIKA TERUPDATE (Efek Samping & Pembersihan State) ---
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUserData(JSON.parse(savedUser)); // Mengambil data user untuk id_pengguna
    }

    // Mengatur kategori secara otomatis berdasarkan tombol yang diklik di halaman perantara
    if (kategoriParam === "Software") {
      setKategori("Software/Data");
      setSifatData("Umum");
    } 
    else if (kategoriParam === "Hardware") {
      setKategori("Hardware");
      setSifatData("-"); // Reset klasifikasi untuk hardware
    }
  }, [kategoriParam]);

  // --- 2. PENANGANAN FILE (Foto Bukti) ---
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setFoto(reader.result as string); // Simpan foto sebagai base64
      reader.readAsDataURL(file);
    }
  };

  // --- 3. SUBMIT FORM (VERSI RESET/ORIGINAL) ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Hanya validasi keluhan dasar
    if (!keluhan) return alert("Isi deskripsi keluhan!");

    setLoading(true);

    const payload = {
      id_pengguna: userData?.id_pengguna,
      id_aset: idAset, // Kembali menggunakan ID murni dari URL (bisa berisi ID atau kosong)
      deskripsi_keluhan: keluhan, // Kembali menggunakan keluhan murni dari textarea
      tingkat_prioritas: prioritas,
      foto_bukti: foto,
      kategori_layanan: kategori,
      sifat_data: sifatData,
    };

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/tiket`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        alert("Laporan Berhasil Terkirim!");
        router.push("/tiket"); 
      }
    } catch (err) {
      console.error(err);
      alert("Gagal mengirim laporan.");
    } finally {
      setLoading(false);
    }
  };

  // --- 4. DYNAMIC THEME (Pastikan Diletakkan SEBELUM return) ---
  // Ini untuk memperbaiki error "themeColor is not defined"[cite: 4]
  const isSoftware = kategori === "Software/Data";
  const isJaringan = kategori === "Jaringan";
  const themeColor = isSoftware 
    ? "from-blue-600 to-indigo-700" 
    : isJaringan 
      ? "from-orange-500 to-red-600" 
      : "from-red-600 to-red-800"; // Warna Merah untuk Hardware

  return (
    <main className="min-h-screen bg-[#F8FAFC] p-2 md:p-4 font-sans selection:bg-slate-900 selection:text-white">
      <div className="max-w-4xl mx-auto">
        
        {/* HEADER MINI */}
        <div className="flex justify-between items-center mb-3 px-2">
           <button onClick={() => router.back()} className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-all flex items-center gap-2">
             ← Back
           </button>
           <p className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-300">RSPJ ICT Ticketing System</p>
        </div>

        <div className="bg-white rounded-[32px] shadow-2xl shadow-slate-200/60 overflow-hidden border border-white relative">
          
          {/* TOP ACCENT STRIP */}
          <div className={`h-2 w-full bg-gradient-to-r ${themeColor}`}></div>

          <div className="grid grid-cols-1 lg:grid-cols-5">
            
            {/* LEFT SIDE: INFO PANEL */}
            <div className={`lg:col-span-2 p-6 md:p-8 bg-gradient-to-br ${themeColor} text-white relative`}>
              <div className="relative z-10 space-y-6">
                <div>
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[8px] font-black uppercase tracking-widest border border-white/10">
                    Official Report
                  </span>
                  <h1 className="text-3xl font-black uppercase tracking-tighter leading-none mt-4">
                    Create <br /> <span className="opacity-50 text-xl">Incident Ticket</span>
                  </h1>
                </div>

                <div className="space-y-4 pt-4 border-t border-white/10">
                  <div className="flex items-start gap-3">
                    <span className="text-lg">👤</span>
                    <div>
                      <p className="text-[8px] font-black uppercase opacity-60 tracking-widest">Reporter</p>
                      <p className="text-xs font-bold uppercase">{userData?.nama_lengkap || "Guest User"}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-lg">🖥️</span>
                    <div>
                      <p className="text-[8px] font-black uppercase opacity-60 tracking-widest">Target Asset</p>
                      <p className="text-xs font-bold uppercase">{namaAset || "Internal Infrastructure"}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-8 opacity-20 hidden lg:block">
                  <p className="text-[7px] font-black uppercase tracking-[0.5em] leading-relaxed">
                    ENCRYPTED TRANSMISSION • LOGGED ID: {userData?.id_pengguna || "000"} • RSPJ SECURE SYSTEM
                  </p>
                </div>
              </div>

              {/* Decorative Circle */}
              <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
            </div>

            {/* RIGHT SIDE: FORM PANEL - DYNAMIC THEME */}
<div className="lg:col-span-3 p-5 md:p-6 bg-white flex flex-col justify-center">
  <form onSubmit={handleSubmit} className="space-y-4">
    
    {/* SELECT CATEGORY & SIFAT DATA (ROW) */}
    <div className="grid grid-cols-2 gap-3">
      <div className="space-y-1.5">
        <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Kategori Layanan</label>
        <select 
          className={`w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-[11px] font-black uppercase outline-none focus:ring-4 transition-all cursor-pointer ${
            isSoftware ? 'focus:ring-blue-500/10 focus:border-blue-600' : isJaringan ? 'focus:ring-orange-500/10 focus:border-orange-600' : 'focus:ring-red-600/10 focus:border-red-600'
          }`}
          value={kategori}
          onChange={(e) => setKategori(e.target.value)}
        >
          <option value="Hardware">Hardware</option>
          <option value="Software/Data">Software/Data</option>
          <option value="Jaringan">Jaringan</option>
          <option value="Lainnya">Lainnya</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Klasifikasi Data</label>
        <select 
          className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-[11px] font-black uppercase outline-none focus:border-slate-900 transition-all cursor-pointer"
          value={sifatData}
          onChange={(e) => setSifatData(e.target.value)}
        >
          <option value="-">- Pilih Klasifikasi -</option>
          <option value="Umum">Umum</option>
          <option value="Rahasia">Rahasia</option>
        </select>
      </div>
    </div>

    {/* PRIORITY SELECT - DYNAMIC BORDER & SHADOW */}
    <div className="space-y-1.5">
      <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Tingkat Prioritas</label>
      <div className="grid grid-cols-3 gap-2">
        {["Biasa", "Sedang", "Mendesak"].map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPrioritas(p)}
            className={`py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border-2 ${
              prioritas === p 
                ? isSoftware ? 'bg-blue-600 text-white border-blue-600 shadow-blue-200 shadow-lg' : 
                  isJaringan ? 'bg-orange-600 text-white border-orange-600 shadow-orange-200 shadow-lg' :
                  'bg-red-700 text-white border-red-700 shadow-red-200 shadow-lg'
                : 'bg-white text-slate-400 border-slate-50 hover:border-slate-200'
            }`}
          >
            {p}
          </button>
        ))}
      </div>
    </div>

    
{/* 2. COMPLAINT TEXTAREA (TETAP SEPERTI BIASA) */}
    <div className="space-y-1.5">
      <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Deskripsi Teknis</label>
      <textarea
        rows={3}
        className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-[11px] font-black uppercase outline-none focus:ring-1 focus:bg-white transition-all placeholder:text-slate-300"
        placeholder="Jelaskan detail insiden secara lengkap..."
        value={keluhan}
        onChange={(e) => setKeluhan(e.target.value)}
      />
    </div>

    {/* PHOTO UPLOAD */}
    <div className="space-y-1.5">
      <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Bukti Visual</label>
      <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" id="upload-foto" />
      <label htmlFor="upload-foto" className={`flex flex-col items-center justify-center w-full h-20 border-2 border-dashed rounded-2xl cursor-pointer transition-all overflow-hidden group ${
        isSoftware ? 'hover:border-blue-600' : isJaringan ? 'hover:border-orange-600' : 'hover:border-red-600'
      } border-slate-200 bg-slate-50`}>
        {foto ? (
          <img src={foto} className="w-full h-full object-cover" alt="Preview" />
        ) : (
          <div className="text-center">
            <span className="text-lg block mb-1">📸</span>
            <span className="text-[8px] font-black uppercase text-slate-400 tracking-widest">Klik untuk upload bukti</span>
          </div>
        )}
      </label>
    </div>

    {/* SUBMIT BUTTON - DYNAMIC COLOR */}
    <button 
      type="submit" 
      disabled={loading}
      className={`w-full py-4 rounded-2xl font-black uppercase tracking-[0.3em] text-[11px] transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3 text-white ${
        loading ? 'bg-slate-200 text-slate-400' : 
        isSoftware ? 'bg-blue-600 hover:bg-blue-800 shadow-blue-900/10' : 
        isJaringan ? 'bg-orange-600 hover:bg-orange-800 shadow-orange-900/10' : 
        'bg-red-700 hover:bg-black shadow-red-900/10'
      }`}
    >
      {loading ? "MENGIRIM DATA..." : "Kirim Laporan Tiket"}
    </button>
  </form>
</div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function LaporPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin"></div>
      </div>
    }>
      <FormLaporContent />
    </Suspense>
  );
}