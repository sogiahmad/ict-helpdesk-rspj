"use client";
import { useState } from "react";
import Link from "next/link";

//
export default function LoginPage() {
  const [nip, setNip] = useState(""); // State tetap 'nip' agar tidak perlu ubah nama input di JSX
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Perubahan: Mengirimkan 'identifier' (berisi nilai dari state nip) agar cocok dengan backend
        body: JSON.stringify({ identifier: nip, kata_sandi: password }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("user", JSON.stringify(data.user));
        
        // Logika pengalihan halaman berdasarkan peran
        
        if (data.user.peran === "Admin" || data.user.peran === "Teknisi") {
          window.location.href = "/dashboard"; // Admin/Teknisi ke Dashboard Utama
        } else if (data.user.peran === "Staf") {
          window.location.href = "/pilih-kendala"; // 
        } else if (data.user.peran === "Ketua") {
          window.location.href = "/dashboard";
        } else {
          window.location.href = "/pilih-kendala"; // Default aman untuk user lain
        }
      } else {
        // Pesan error diperbarui agar mencakup NIP atau Nama
        setError(data.pesan || "NIP/Nama atau Password Salah");
      }
    } catch (e) {
      setError("Terjadi kesalahan koneksi ke server.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-[#F1F5F9] -ml-64">
<div className="w-full max-w-[400px] bg-white/95 backdrop-blur-xl rounded-[32px] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.05)] p-10 border border-white mx-auto relative z-10">        
        <div className="flex flex-col items-center mb-8">
          <img 
            src="/Logo.png" 
            alt="Logo IHC RSPJ" 
            className="w-24 h-auto mb-4" 
          />
          <h1 className="text-2xl font-black text-center text-[#003366] tracking-tighter uppercase leading-none italic">
            Login <span className="text-[#B91C1C] ">Administrator</span>
          </h1>
          <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-2">
            IT Helpdesk - RS Pertamina Jaya
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-xs font-bold rounded-r-xl">
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 mb-2">Pengguna</label>
            <input
              type="text"
              className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-[#003366] outline-none"
              placeholder=" NIP atau Nama Lengkap ..."
              value={nip}
              onChange={(e) => setNip(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 mb-2">Password</label>
            <input
              type="password"
              className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-[#003366] outline-none"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#003366] hover:bg-[#001A33] text-white font-black py-4 rounded-2xl text-[11px] uppercase tracking-[0.2em] shadow-xl mt-1 transition-all"
          >
            Masuk ke Sistem
          </button>

          {/* LINK LUPA PASSWORD: Mengarah ke WhatsApp Teknisi */}
          <div className="mt-0 text-center">
            <a 
              href="https://wa.me/6289509925026?text=Halo%20IT%20RSPJ,%20saya%20lupa%20password%20untuk%20NIP%20saya(sebutkan%20NIP%20Anda)" 
              target="_blank"
              rel="noopener noreferrer"
            className="text-[11px] font-bold text-slate-400 tracking-wider hover:text-[#B91C1C] transition-all duration-300 hover:underline underline-offset-4">              Lupa Password? Hubungi Teknisi IT
            </a>
          </div>
        </form>

        {/* TULISAN REGISTER YANG KETINGGALAN TADI */}
        <div className="mt-1 pt-6 border-t border-slate-50 text-center">
          <p className="text-[11px] text-slate-400 font-medium">
            Belum punya akun?{" "}
            <Link href="/register" className="text-[#B91C1C] font-black hover:underline">
              Klik di sini
            </Link>
          </p>
        </div>

        <div className="mt-6 text-center">
          <p className="text-[9px] font-bold text-slate-300 uppercase tracking-widest">
            © 2026 ICT Department <br />
            <span className="text-[#B91C1C]">Rumah Sakit Pertamina Jaya</span>
          </p>
        </div>
      </div>
    </div>
  );
}