"use client";
import { useState, useEffect } from "react";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [passwords, setPasswords] = useState({ lama: "", baru: "" });
  const [status, setStatus] = useState({ msg: "", color: "" });

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("user") || "{}");
    setUser(data);
  }, []);

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ msg: "Sedang memproses...", color: "text-blue-600" });

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/ganti-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          nip: user.nip, 
          password_lama: passwords.lama, 
          password_baru: passwords.baru 
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus({ msg: "Password berhasil diperbarui!", color: "text-emerald-600" });
        setPasswords({ lama: "", baru: "" });
      } else {
        setStatus({ msg: data.pesan, color: "text-red-600" });
      }
    } catch (err) {
      setStatus({ msg: "Gagal terhubung ke server", color: "text-red-600" });
    }
  };

  if (!user) return null;

  return (
    <div className="py-1 px-4 animate-in fade-in duration-1000">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* HEADER - SOLID PROFILE STYLE */}
<div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-50 pb-4 px-2">
  <div className="flex items-center gap-5">
    {/* Avatar Container - Compact & Solid */}
    <div className="w-16 h-16 bg-white rounded-[22px] flex items-center justify-center text-2xl shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-slate-100 transition-transform hover:scale-105">
      👤
    </div>
    
    <div className="space-y-1.5">
      <div className="flex items-center gap-2">
        {/* Aksen Garis Maroon */}
        <span className="w-8 h-1 bg-[#B91C1C] rounded-full"></span>
        <span className="text-[9px] font-black uppercase tracking-[0.25em] text-slate-400">
          Identitas Profil
        </span>
      </div>
      
      <h1 className="text-3xl font-black uppercase text-[#001A33] tracking-tighter leading-none">
        Profil <span className="text-[#B91C1C]">Pribadi</span>
      </h1>
      
      <p className="text-slate-400 text-[9px] font-black uppercase tracking-[0.15em]">
        Sistem Informasi Pegawai RS Pertamina Jaya
      </p>
    </div>
  </div>

  {/* Status Mode Badge - Optional */}
  <div className="bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 flex items-center gap-3">
    <div className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse"></div>
    <p className="text-[8px] font-black text-[#001A33] uppercase tracking-widest">Akun Terverifikasi</p>
  </div>
</div>

        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* PANEL KIRI: DATA DIRI (7 COLS) */}
          <div className="lg:col-span-7">
            <div className="bg-white/70 backdrop-blur-xl p-10 rounded-[40px] shadow-[0_20px_60px_rgba(0,0,0,0.03)] border border-white relative overflow-hidden">
              <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] mb-10 flex items-center gap-3">
                <span className="w-10 h-[1px] bg-slate-200"></span> Direktori Pegawai
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-1">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">NIP Pegawai</label>
                  <p className="font-black text-[#001A33] text-xl tracking-tight">{user.nip}</p>
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Nama Lengkap</label>
                  <p className="font-black text-[#001A33] text-xl tracking-tight uppercase italic">{user.nama_lengkap}</p>
                </div>
                <div className="space-y-1 pt-6 border-t border-slate-50">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Email Terdaftar</label>
                  <p className="font-bold text-slate-500 text-sm italic">{user.email}</p>
                </div>
                <div className="space-y-1 pt-6 border-t border-slate-50">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Nomor Telepon</label>
                  <p className="font-black text-emerald-600 text-sm tracking-widest">{user.no_telp}</p>
                </div>
              </div>
            </div>
          </div>

          {/* PANEL KANAN: KEAMANAN (5 COLS) */}
          <div className="lg:col-span-5">
            <div className="bg-white/40 backdrop-blur-2xl p-10 rounded-[40px] shadow-[0_20px_60px_rgba(0,0,0,0.03)] border border-white/80">
              <p className="text-[10px] font-black text-red-500/60 uppercase tracking-[0.3em] mb-10 flex items-center gap-3">
                <span className="w-10 h-[1px] bg-red-100"></span> Keamanan Akun
              </p>

              <form onSubmit={handleUpdatePassword} className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Password Lama</label>
                    <input 
                      type="password" required
                      className="w-full p-4 bg-white/50 border border-slate-100 rounded-2xl text-xs font-bold outline-none focus:ring-4 focus:ring-red-500/5 focus:border-red-400 transition-all shadow-inner"
                      value={passwords.lama} onChange={e => setPasswords({...passwords, lama: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Password Baru</label>
                    <input 
                      type="password" required
                      className="w-full p-4 bg-white/50 border border-slate-100 rounded-2xl text-xs font-bold outline-none focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-400 transition-all shadow-inner"
                      value={passwords.baru} onChange={e => setPasswords({...passwords, baru: e.target.value})}
                    />
                  </div>
                </div>

                {status.msg && (
                  <div className={`p-4 rounded-2xl bg-white/50 border border-slate-100 text-[9px] font-black uppercase text-center tracking-widest ${status.color}`}>
                    {status.msg}
                  </div>
                )}

                <button type="submit" className="w-full bg-[#001A33] hover:bg-black text-white py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] shadow-xl shadow-slate-200 active:scale-95 transition-all">
                  Simpan Perubahan
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="flex justify-between items-center px-10 pt-4 opacity-30">
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#001A33]">Akses Internal Saja</p>
          <div className="h-[1px] flex-1 mx-10 bg-slate-200"></div>
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#001A33]">RS Pertamina Jaya</p>
        </div>

      </div>
    </div>
  );
}