"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { handleCetakSoftware } from "@/utils/pdfGenerator";

export default function DetailTiket() {
  const { id } = useParams(); 
  const router = useRouter();
  const [tiket, setTiket] = useState<any>(null);
  const [komentar, setKomentar] = useState("");
  const [targetSelesai, setTargetSelesai] = useState("");
  const [statusPerbaikan, setStatusPerbaikan] = useState(""); 
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<any>(null);

  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [isSubmittingRating, setIsSubmittingRating] = useState(false);

  // --- LOGIKA TEKNIS ASLI (TIDAK DISENTUH) ---
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setCurrentUser(JSON.parse(savedUser));

    fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/tiket/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setTiket(data);
        setKomentar(data.komentar_it || "");
        setStatusPerbaikan(data.status_perbaikan || "Sedang Dikerjakan");
        setTargetSelesai(data.target_selesai ? data.target_selesai.split('T')[0] : "");
        setLoading(false);
      })
      .catch((err) => {
        console.error("Gagal ambil detail:", err);
        setLoading(false);
      });
  }, [id]);

  const handleApproval = async (approveStatus: string) => {
    const idTeknisiLogin = currentUser?.id_pengguna;
    if (!idTeknisiLogin && approveStatus === "Disetujui") {
      alert("Sesi login berakhir, silakan login ulang.");
      return;
    }
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/tiket/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        status_approval: approveStatus,
        id_teknisi: approveStatus === "Disetujui" ? idTeknisiLogin : null, 
        target_selesai: targetSelesai,
        komentar_it: komentar,
        status_perbaikan: approveStatus === "Disetujui" ? "Sedang Dikerjakan" : "Ditolak",
      }),
    });
    if (res.ok) {
      alert(`Tiket Berhasil di-${approveStatus}!`);
      router.push("/tiket");
    }
  };

  const handleUpdateProgress = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/tiket/progress/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status_perbaikan: statusPerbaikan,
          komentar_it: komentar
        }),
      });
      if (res.ok) {
        alert("✅ Progress berhasil diperbarui!");
        const updated = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/tiket/${id}`).then(r => r.json());
        setTiket(updated);
      }
    } catch (error) {
      alert("Terjadi kesalahan koneksi.");
    }
  };

  const handleSelesaikan = async () => {
    if (!confirm("Yakin perbaikan sudah selesai?")) return;
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/tiket/progress/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status_perbaikan: "Selesai", komentar_it: komentar }),
    });
    if (res.ok) {
      alert("Tiket SELESAI!");
      window.location.reload();
    }
  };

  const handleHapus = async () => {
    const konfirmasi = confirm("Apakah Anda yakin ingin menghapus tiket ini secara permanen?");
    if (konfirmasi) {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/tiket/${id}`, { method: "DELETE" });
      if (res.ok) {
        alert("Tiket berhasil dihapus!");
        router.push("/tiket");
      }
    }
  };

 const kirimFeedback = async () => {
  if (rating === 0) return alert("Pilih bintang dulu, Qi!");
  setIsSubmittingRating(true);
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/tiket/feedback/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rating, feedback_user: feedback }),
    });
    
    if (res.ok) {
      alert("Terima kasih atas penilaiannya!");
      // Ambil data tiket terbaru agar state 'tiket.rating' terupdate
      const updatedData = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/tiket/${id}`).then(r => r.json());
      setTiket(updatedData); 
    }
  } catch (e) {
    alert("Gagal kirim rating.");
  } finally {
    setIsSubmittingRating(false);
  }
};

  if (loading) return <div className="p-20 text-center font-bold text-slate-400 animate-pulse uppercase tracking-[0.3em] text-xs">Synchronizing Ticket...</div>;
  if (!tiket) return <div className="p-20 text-center font-black text-slate-900 text-sm uppercase tracking-widest">Data Not Found</div>;

  // --- DYNAMIC THEME ENGINE ---
  const isSoftware = tiket.kategori_layanan === 'Software/Data';
  const isJaringan = tiket.kategori_layanan === 'Jaringan';

  const theme = {
    bg: isSoftware ? 'bg-blue-50/50' : isJaringan ? 'bg-orange-50/50' : 'bg-red-50/50',
    header: isSoftware ? 'bg-gradient-to-br from-blue-600 to-indigo-700' : isJaringan ? 'bg-gradient-to-br from-orange-500 to-amber-600' : 'bg-gradient-to-br from-rose-500 to-rose-600',
    accent: isSoftware ? 'text-blue-600' : isJaringan ? 'text-orange-600' : 'text-red-600',
    border: isSoftware ? 'border-blue-100' : isJaringan ? 'border-orange-100' : 'border-red-100',
    button: isSoftware ? 'bg-blue-600' : isJaringan ? 'bg-[#F28C28]' : 'bg-[#E11D48]',
    glow: isSoftware ? 'shadow-blue-900/20' : isJaringan ? 'shadow-orange-900/20' : 'shadow-red-700/20',
    badge: isSoftware ? 'bg-blue-900/10 text-blue-700' : isJaringan ? 'bg-orange-900/10 text-orange-700' : 'bg-red-900/10 text-red-600'
  };

  return (
    <main className={`min-h-screen ${theme.bg} p-2 md:p-4 font-sans transition-colors duration-700`}>
      <div className="max-w-5xl mx-auto">
        
        {/* 1. TOP NAVIGATION */}
        <div className="flex justify-between items-center mb-2 px-2">
          <Link href="/tiket" className="flex items-center gap-2 text-[8px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-slate-900 transition-all">
            ← Monitoring List
          </Link>
          <p className="text-[8px] font-black uppercase tracking-[0.3em] text-slate-300">RSPJ ICT Management System </p>
        </div>

        <div className="bg-white rounded-[24px] shadow-xl shadow-slate-200/40 overflow-hidden border border-white relative">

          {/* 2. DYNAMIC PREMIUM HEADER */}
          <div className={`${theme.header} p-4 md:p-6 text-white relative overflow-hidden`}>
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-black/20 backdrop-blur-md rounded-full text-[7px] font-black uppercase tracking-widest border border-white/10">
                    Case ID: #{tiket.id_tiket}
                  </span>
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[7px] font-black uppercase tracking-widest border border-white/10">
                    {isSoftware ? '📊' : isJaringan ? '🌐' : '🛠️'} {tiket.kategori_layanan}
                  </span>
                </div>
                <h1 className="text-3xl md:text-4xl font-black tracking-tighter uppercase leading-tight">
                  {tiket.nama_pelapor}
                </h1>
                <div className="flex items-center gap-3 opacity-80">
                  <p className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5">
                    <span>📅</span> {new Date(tiket.tanggal_lapor).toLocaleString('id-ID', { dateStyle: 'long' })}
                  </p>
                  <span className="w-1 h-1 rounded-full bg-white/30"></span>
                  <p className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5">
                    <span>⏰</span> {new Date(tiket.tanggal_lapor).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>

              {/* ACTION: CETAK (Hanya muncul jika Software & Selesai) */}
              {(isSoftware && tiket.status_perbaikan === 'Selesai') && (
                <button 
                  onClick={() => handleCetakSoftware(tiket)}
                  className="bg-white text-blue-700 px-5 py-2 rounded-2xl font-black text-[9px] uppercase tracking-[0.2em] shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                >
                  <span>🖨️</span> Download Audit Report
                </button>
              )}
            </div>
          </div>

          <div className="p-4 md:p-6 grid grid-cols-1 lg:grid-cols-3 gap-8 bg-white">
            
            {/* 3. LEFT COLUMN: CORE INFO (Span 2) */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* COMPLAINT BOX */}
              <div className={`${theme.bg} ${theme.border} border-2 p-8 rounded-[24px] relative group`}>
                <div className="absolute -top-3.5 left-8 px-4 py-1.5 bg-white border-2 border-inherit rounded-full">
                   <p className={`text-[8px] font-black uppercase tracking-[0.2em] ${theme.accent}`}>
                      Complaint Record
                   </p>
                </div>
                <p className="text-xl font-black text-slate-800 leading-tight tracking-tight">
                  "{tiket.deskripsi_keluhan}"
                </p>
                <div className="text-5xl text-right opacity-20 leading-none">"</div>
              </div>

              {/* TECHNICAL SPECS GRID */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-6 bg-slate-50 rounded-[24px] border border-slate-100">
                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Point of Location</p>
                  <p className="text-sm font-black text-slate-900">{tiket.lokasi_unit || "Central ICT Zone"}</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-[24px] border border-slate-100">
                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Affected System/Asset</p>
                  <p className="text-sm font-black text-slate-900">{tiket.tipe_perangkat || "Software Infrastructure"}</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-[24px] border border-slate-100">
                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Hardware Serial Number</p>
                  <p className="font-mono text-xs font-black text-[#003366]">{tiket.serial_number || "N/A - SOFTWARE BASE"}</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-[24px] border border-slate-100">
                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Classification</p>
                  <span className={`inline-block px-2 py-0.5 rounded-md text-[9px] font-black uppercase border ${theme.badge}`}>
                    {tiket.sifat_data || "Umum"}
                  </span>
                </div>
              </div>

              {/* PHOTO BUKTI */}
              {tiket.foto_bukti && (
                <div className="space-y-3 pt-2">
                  <h3 className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-300 ml-2">Evidence</h3>
                  <div className="bg-slate-100 p-2 rounded-[24px] border border-slate-200 inline-block">
                    <img src={tiket.foto_bukti} className="max-w-md w-full rounded-[20px] shadow-lg object-cover" alt="Bukti" />
                  </div>
                </div>
              )}

              {/* RATING SECTION (HANYA PELAPOR & JIKA BELUM ADA RATING) */}
{tiket.status_perbaikan === 'Selesai' && 
 currentUser?.id_pengguna === tiket.id_pengguna && 
 !tiket.rating && ( // TAMBAHKAN KONDISI INI
  <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-[24px] border-2 border-dashed border-amber-200 text-center">
     <h3 className="text-xl font-black text-amber-900 mb-1 uppercase tracking-tighter">Rate Service</h3>
     <div className="flex justify-center gap-4 mb-6">
        {[1, 2, 3, 4, 5].map((star) => (
          <button 
            key={star} 
            onClick={() => setRating(star)} 
            disabled={isSubmittingRating} // Mencegah klik ganda saat loading
            className={`text-3xl transition-all ${rating >= star ? 'scale-110' : 'grayscale opacity-20'}`}
          >
            ⭐
          </button>
        ))}
     </div>
     <button 
       onClick={kirimFeedback} 
       disabled={isSubmittingRating || rating === 0}
       className={`w-full ${isSubmittingRating ? 'bg-slate-400' : 'bg-amber-600'} text-white font-black py-4 rounded-xl uppercase text-[9px] tracking-widest transition-all`}
     >
       {isSubmittingRating ? 'Submitting...' : 'Submit Rating'}
     </button>
  </div>
)}

{/* TAMPILKAN RATING JIKA SUDAH DIISI */}
{tiket.rating > 0 && (
  <div className="p-6 bg-amber-50 rounded-[24px] border border-amber-100 text-center">
    <p className="text-[8px] font-black text-amber-600 uppercase tracking-widest mb-2">Service Quality Result</p>
    <div className="flex justify-center gap-1 text-xl">
      {[...Array(tiket.rating)].map((_, i) => <span key={i}>⭐</span>)}
    </div>
    {tiket.feedback_user && (
      <p className="mt-3 italic text-xs font-bold text-amber-800">"{tiket.feedback_user}"</p>
    )}
  </div>
)}
            </div>

            {/* 4. RIGHT COLUMN: CONTROL PANEL */}
            <div className="space-y-8">
              
              {/* MAIN STATUS CARD */}
              <div className={`${theme.button} text-white p-10 rounded-[48px] shadow-2xl ${theme.glow} relative overflow-hidden`}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40 mb-8 text-center underline decoration-white/20 underline-offset-8">Mission Status</h3>
                
                <div className="space-y-8">
                  <div className="text-center">
                    <p className="text-3xl font-black uppercase tracking-tighter mb-2">{tiket.status_perbaikan || 'QUEUED'}</p>
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                      <div className={`h-full bg-white transition-all duration-1000 ${tiket.status_perbaikan === 'Selesai' ? 'w-full' : 'w-1/2 animate-pulse'}`}></div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/10 space-y-4">
                    <div className="flex justify-between items-center">
                      <p className="text-[9px] font-black opacity-40 uppercase">Priority</p>
                      <span className="px-3 py-1 bg-white/10 rounded-lg text-[9px] font-black uppercase border border-white/20">{tiket.tingkat_prioritas}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-[9px] font-black opacity-40 uppercase">Approval</p>
                      <span className="text-[9px] font-black uppercase">{tiket.status_approval}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* ADMIN/TEKNISI CONTROLS */}
              {(currentUser?.peran === "Admin" || currentUser?.peran === "Teknisi") && (
                <div className="bg-slate-50 p-6 rounded-[24px] border border-slate-100 space-y-4">
                  <h3 className={`text-[9px] font-black uppercase tracking-[0.3em] ${theme.accent} text-center`}>ICT Command Center</h3>
                  
                  {/* Whatsapp Quick Chat */}
                  {tiket.no_telp_pelapor && (
                    <button onClick={() => {
                      let num = tiket.no_telp_pelapor.replace(/[^\d]/g, '');
                      if (num.startsWith('0')) num = '62' + num.slice(1);
                      window.open(`https://wa.me/${num}?text=${encodeURIComponent(`Halo ${tiket.nama_pelapor}, IT RSPJ terkait laporan #${tiket.id_tiket}.`)}`, '_blank');
                    }} className="w-full bg-emerald-50 text-emerald-700 border border-emerald-100 font-black py-3 rounded-xl flex items-center justify-center gap-2 text-[9px] tracking-widest uppercase hover:bg-emerald-100 transition-all">
                      🟢 Direct WA User
                    </button>
                  )}

                  {/* Estimasi Date */}
                  <div className="space-y-1">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-2">ETA (Target)</label>
                    <input type="date" className="w-full p-3 border border-slate-200 rounded-xl font-black bg-white text-xs outline-none focus:border-blue-500 transition-all" value={targetSelesai} onChange={(e) => setTargetSelesai(e.target.value)} />
                  </div>

                  {/* Status Progress */}
                  {tiket.status_approval === "Disetujui" && tiket.status_perbaikan !== "Selesai" && (
                    <div className="space-y-1">
                      <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Live Progress</label>
                      <select className="w-full p-3 border border-slate-200 rounded-xl font-black bg-white text-xs outline-none" value={statusPerbaikan} onChange={(e) => setStatusPerbaikan(e.target.value)}>
                        <option value="Sedang Dikerjakan">Dikerjakan</option>
                        <option value="Sedang Development">👨‍💻 Development</option>
                        <option value="Menunggu Sparepart">⚙️ Sparepart</option>
                        <option value="Pengecekan Lanjut">🔍 Pengecekan</option>
                        <option value="Proses Penarikan Data">📊 Data Extraction</option>
                      </select>
                    </div>
                  )}

                  {/* Comment Area */}
                  <div className="space-y-1">
                    <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">ICT Official Notes</label>
                    <textarea className="w-full p-3 border border-slate-200 rounded-2xl h-24 text-xs font-bold bg-white outline-none" value={komentar} onChange={(e) => setKomentar(e.target.value)} placeholder="Type technical notes here..." />
                  </div>

                  {/* Final Buttons */}
                  <div className="space-y-3 pt-2">
                    {tiket.status_approval === "Pending" ? (
                      <div className="grid grid-cols-2 gap-3">
                        <button onClick={() => handleApproval("Disetujui")} className="bg-slate-900 text-white font-black py-3.5 rounded-xl uppercase text-[9px] tracking-widest shadow-xl active:scale-95 transition-all">APPROVE</button>
                        <button onClick={() => handleApproval("Ditolak")} className="bg-white border border-slate-200 text-slate-400 font-black py-3.5 rounded-xl uppercase text-[9px] tracking-widest active:scale-95 transition-all">REJECT</button>
                      </div>
                    ) : tiket.status_perbaikan !== "Selesai" ? (
                      <div className="flex flex-col gap-3">
                        <button onClick={handleUpdateProgress} className="w-full bg-slate-900 text-white font-black py-3.5 rounded-xl uppercase text-[9px] tracking-widest active:scale-95 transition-all shadow-xl"> SAVE PROGRESS</button>
                        <button onClick={handleSelesaikan} className="w-full bg-emerald-600 text-white font-black py-3.5 rounded-xl uppercase text-[9px] tracking-widest active:scale-95 transition-all shadow-xl shadow-emerald-900/20"> Tiket Selesai</button>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="text-center p-3 bg-emerald-50 text-emerald-800 font-black rounded-xl border border-emerald-100 text-[9px] uppercase tracking-[0.4em]">Case Closed</div>
                        <button onClick={handleHapus} className="w-full bg-red-50 text-red-600 font-black py-3.5 rounded-xl border border-red-100 uppercase text-[9px] tracking-widest active:scale-95 transition-all">🗑️ DELETE DATA</button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* PRINT BUTTON (USER ONLY WHEN FINISHED) */}
              {(currentUser?.peran !== "Admin" && currentUser?.peran !== "Teknisi" && isSoftware && tiket.status_perbaikan === 'Selesai') && (
                <button onClick={() => handleCetakSoftware(tiket)} className="w-full bg-white text-blue-700 p-6 rounded-[24px] font-black uppercase text-[10px] tracking-widest border-2 border-blue-100 shadow-xl shadow-blue-900/5 hover:bg-blue-50 transition-all">
                  🖨️ Print Final Receipt
                </button>
              )}

            </div>
          </div>
        </div>
      </div>
    </main>
  );
}