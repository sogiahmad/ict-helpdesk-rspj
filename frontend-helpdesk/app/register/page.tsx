"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    nip: "",
    nama_lengkap: "",
    email: "",
    no_telp: "",
    peran: "Staf",
    kata_sandi: ""
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        router.push("/login?registered=true");
      } else {
        const errorData = await res.json();
        alert(errorData.pesan || "Gagal melakukan registrasi.");
      }
    } catch (error) {
      alert("Kesalahan koneksi ke server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-[#F4F7FA] p-4 overflow-hidden -ml-64">
      
      {/* BACKGROUND DECORATION - Lebih halus */}
      <div className="absolute top-[-5%] right-[-5%] w-[25%] h-[25%] bg-blue-100/40 rounded-full blur-[80px]"></div>
      <div className="absolute bottom-[-5%] left-[-5%] w-[25%] h-[25%] bg-red-50/40 rounded-full blur-[80px]"></div>

      <div className="w-full max-w-[600px] z-10">
        <div className="bg-white/95 backdrop-blur-xl rounded-[32px] shadow-[0_20px_50px_-12px_rgba(0,51,102,0.08)] p-8 md:p-10 border border-white">
          
          {/* HEADER SECTION - Sesuai Request Kamu */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center p-2.5">
              <img src="/Logo.png" alt="Logo IHC" className="w-full h-auto object-contain" />
            </div>
            <div className="flex-1">
              <h1 className="text-xl font-black text-[#003366] leading-none tracking-tighter">
                IHC System
              </h1>
              <p className="text-[10px] font-black text-[#B91C1C] uppercase tracking-[0.2em] mt-1">
                RSPJ Helpdesk
              </p>
            </div>
            <div className="hidden md:block text-right">
                <p className="text-[14px] font-black text-slate-800 uppercase tracking-tight">Buat Akun Baru</p>
                <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Registration Portal</p>
            </div>
          </div>

          <div className="md:hidden mb-6">
             <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest border-l-4 border-[#B91C1C] pl-3">Buat Akun Baru</h2>
          </div>

          <form onSubmit={handleRegister} className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
            
            {/* NIP */}
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Personnel ID (NIP)</label>
              <input 
                type="text" 
                placeholder="ID Pegawai"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[12px] font-bold focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-[#003366] outline-none transition-all placeholder:text-slate-300"
                onChange={(e) => setFormData({...formData, nip: e.target.value})} 
                required 
              />
            </div>

            {/* Nama Lengkap */}
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
              <input 
                type="text" 
                placeholder="Nama Lengkap"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[12px] font-bold focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-[#003366] outline-none transition-all placeholder:text-slate-300"
                onChange={(e) => setFormData({...formData, nama_lengkap: e.target.value})} 
                required 
              />
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
              <input 
                type="email" 
                placeholder="corporate@email.com"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[12px] font-bold focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-[#003366] outline-none transition-all placeholder:text-slate-300"
                onChange={(e) => setFormData({...formData, email: e.target.value})} 
                required 
              />
            </div>

            {/* No Telp */}
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Contact Number</label>
              <input 
                type="text" 
                placeholder="0812xxxx"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[12px] font-bold focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-[#003366] outline-none transition-all placeholder:text-slate-300"
                onChange={(e) => setFormData({...formData, no_telp: e.target.value})} 
                required 
              />
            </div>

          {/* REGISTER PANEL - STAFF ONLY VERSION 
    Perubahan: Role dikunci ke 'Staf' untuk keamanan sistem.
*/}
<div className="space-y-4">
  {/* Field Input Lainnya (Nama, NIP, Password, dll) tetap ada di atas ... */}

  {/* ROLE SELECTOR - REPLACED WITH SECURE IDENTIFIER */}
  <div className="space-y-1.5 pt-2">
    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">
      Access Authority
    </label>
    <div className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl flex items-center justify-between group">
      <div className="flex items-center gap-3">
        <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
        <span className="text-[9px] font-black text-[#001A33] uppercase tracking-widest">
          General Staff Access
        </span>
      </div>
      
    </div>
    <p className="text-[8px] font-bold text-slate-600 mt-2 px-1 leading-relaxed italic">
"Akses khusus (Admin/Teknisi) harus diajukan melalui Departemen IT    </p>
    
    {/* Hidden input agar state formData.peran tetap terkirim sebagai 'Staf' */}
    <input type="hidden" value="Staf" />
  </div>
</div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Password</label>
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[12px] font-bold focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-[#003366] outline-none transition-all placeholder:text-slate-300"
                onChange={(e) => setFormData({...formData, kata_sandi: e.target.value})} 
                required 
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="md:col-span-2 w-full bg-[#003366] hover:bg-[#001A33] text-white font-black py-4 rounded-xl text-[10px] uppercase tracking-[0.2em] shadow-lg shadow-blue-900/10 mt-2 transition-all duration-300 active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? "Processing..." : "Register Account"}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-100 text-center">
            <p className="text-[11px] text-slate-400 font-bold ">
              Sudah punya akun?{" "}
              <Link href="/login" className="text-[#B91C1C] font-black hover:underline">
                Masuk Login
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center gap-1 opacity-50">
           <p className="text-[8px] font-black text-slate-400 uppercase tracking-[0.3em]">RS Pertamina Jaya • IT Department</p>
           <p className="text-[7px] font-bold text-slate-300 uppercase tracking-widest">Build 2026.04.13</p>
        </div>
      </div>
    </div>
  );
}