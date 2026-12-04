"use client";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

export default function Navbar() {
  const [user, setUser] = useState<any>(null);
  const [mounted, setMounted] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false); // State baru untuk dropdown
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
    setMounted(true);
  }, []);

  if (!mounted || !user) return null;

  // --- MENU NAVIGASI TERUPDATE ---
  const menuItems = [
    { name: "Dashboard Utama", icon: "", path: "/dashboard", role: ["Admin", "Teknisi", "Ketua"] },
    // Menambahkan Pilih Kendala untuk semua (Staf, Teknisi, Admin)
    { name: "Pilih Kendala", icon: "", path: "/pilih-kendala", role: ["Staf", "Admin", "Teknisi"] },
    // Menghilangkan role "Staf" dari Inventaris Aset
    { name: "Inventaris Aset", icon: "", path: "/", role: ["Admin", "Teknisi"] }, 
    { name: "Monitoring Tiket", icon: "", path: "/tiket", role: ["Admin", "Teknisi", "Staf"] },
    { name: "Inventaris Sparepart", icon: "", path: "/sparepart", role: ["Admin", "Teknisi"] },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white text-slate-900 border-r border-slate-200 flex flex-col z-50">
      
      {/* 1. BRANDING AREA */}
      <div className="pt-10 pb-8 px-8">
        <div className="flex items-center gap-4 group cursor-pointer">
          <div className="relative">
            <div className="w-14 h-14 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl flex items-center justify-center p-2.5 border border-slate-200 transition-all duration-500 group-hover:rotate-6 group-hover:shadow-lg">
              <img src="/Logo.png" alt="Logo RSPJ" className="w-full h-auto object-contain" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full shadow-sm"></div>
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight text-[#003366] leading-none">RSPJ</h1>
            <p className="text-[9px] font-black text-red-600 uppercase tracking-[0.3em] mt-1.5 opacity-80">ICT Helpdesk</p>
          </div>
        </div>
      </div>

      {/* MENU NAVIGASI */}
      <nav className="flex-1 px-4 mt-6 overflow-y-auto custom-scrollbar">
        <div className="mb-6 px-4">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Main Menu</p>
        </div>

        {menuItems.map((item) => {
          if (item.role.includes(user?.peran)) {
            const isActive = pathname === item.path;
            return (
              <Link key={item.name} href={item.path} 
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                  isActive 
                  ? "bg-slate-900 text-white shadow-md" 
                  : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                }`}>
                <span className={`text-lg transition-transform ${isActive ? "" : "group-hover:scale-110"}`}>{item.icon}</span>
                <span className="text-[10px] font-black uppercase tracking-widest">{item.name}</span>
              </Link>
            );
          }
          return null;
        })}
      </nav>

      {/* USER & LOGOUT SECTION */}
      <div className="p-6 bg-slate-50 border-t border-slate-100 relative">
        
       {/* DROPDOWN MENU - UPDATED VERSION */}
{showProfileMenu && (
  <div className="absolute bottom-full left-4 right-4 mb-3 bg-white border border-slate-100 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] rounded-[24px] overflow-hidden z-20 animate-in slide-in-from-bottom-2 fade-in duration-200">
    
    {/* 1. Link Riwayat Laporan (Default) */}
    <Link 
      href="/my-tickets" 
      onClick={() => setShowProfileMenu(false)}
      className="flex items-center gap-3 px-5 py-4 text-[9px] font-black text-slate-500 hover:bg-emerald-50 hover:text-emerald-600 transition-all uppercase tracking-[0.15em] border-b border-slate-50"
    >
      <span className="text-sm">📋</span> Riwayat Laporan
    </Link>

    {/* 2. Link Pengaturan Profil (Baru - Untuk Ganti PW Mandiri) */}
    <Link 
      href="/profile" 
      onClick={() => setShowProfileMenu(false)}
      className="flex items-center gap-3 px-5 py-4 text-[9px] font-black text-slate-500 hover:bg-blue-50 hover:text-blue-600 transition-all uppercase tracking-[0.15em] border-b border-slate-50"
    >
      <span className="text-sm">⚙️</span> Profil
    </Link>

    {/* 3. Link Manajemen Pegawai (Hanya Muncul untuk Admin/Teknisi) */}
    {(user?.peran === "Admin" || user?.peran === "Teknisi") && (
      <Link 
        href="/admin/pegawai" 
        onClick={() => setShowProfileMenu(false)}
        className="flex items-center gap-3 px-5 py-4 text-[9px] font-black text-red-600 hover:bg-red-50 transition-all uppercase tracking-[0.15em] border-b border-slate-50"
      >
        <span className="text-sm">👥</span> Manajemen Pegawai
      </Link>
    )}

  </div>
)}

        {/* PROFILE CARD - Klik area ini untuk buka dropdown */}
        <div 
          onClick={() => setShowProfileMenu(!showProfileMenu)}
          className="flex items-center gap-3 mb-6 cursor-pointer group p-1 rounded-2xl hover:bg-white transition-all"
        >
          <div className="w-10 h-10 bg-[#001A33] rounded-2xl flex items-center justify-center font-black text-white text-sm shadow-lg shadow-blue-900/20 ring-4 ring-white group-hover:bg-[#10B981] transition-colors">
            {user?.nama_lengkap?.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-black text-slate-900 truncate leading-none uppercase">{user?.nama_lengkap}</p>
            <p className="text-[8px] text-slate-400 font-bold uppercase mt-1 tracking-tighter flex items-center gap-1">
              {user?.peran} <span className="text-[6px] opacity-50">▼</span>
            </p>
          </div>
        </div>
        
        <button 
          onClick={() => { if(confirm("Yakin ingin mengakhiri sesi?")) { localStorage.clear(); window.location.href="/login"; }}}
          className="w-full py-3.5 bg-white border border-slate-200 text-slate-400 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all duration-300 hover:bg-red-50 hover:border-red-200 hover:text-red-600 hover:shadow-lg hover:shadow-red-500/10 active:scale-95 flex items-center justify-center gap-2"
        >
          Logout Portal
        </button>
      </div>
    </aside>
  );
}