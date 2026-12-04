"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function PilihKendala() {
  const router = useRouter();

  return (
    <main className="p- md:p- bg-[#F4F7FA] min-h-screen font-sans">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* --- HEADER SECTION: IHC CORPORATE STYLE --- */}
        <div className="bg-white/90 backdrop-blur-xl p-7 rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/50 flex flex-col md:flex-row justify-between items-center gap-6 transition-all">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center p-2 border border-slate-100 shadow-sm">
              <img src="/logo.png" alt="Logo RSPJ" className="w-full h-auto object-contain" />
            </div>
            
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-10 h-1.5 bg-red-600 rounded-full"></span>
                <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400">ICT Infrastructure</p>
              </div>
              <h1 className="text-3xl font-black text-[#001A33] tracking-tighter leading-none uppercase">
                RS Pertamina <span className="text-red-600">Jaya</span>
              </h1>
              <p className="text-slate-500 text-[10px] font-black uppercase tracking-tight mt-2">
                Manajemen Aset Infrastruktur & IT Support
              </p>
            </div>
          </div>
        </div>
        
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black text-[#001A33] tracking-tighter uppercase italic">
            Pilih Jenis <span className="text-red-600">Kendala</span>
          </h1>
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] mt-2">
            IT Helpdesk - RS Pertamina Jaya
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* OPSI SOFTWARE - TETAP KE LAPOR */}
          <Link 
            href="/lapor?kategori=Software" 
            className="group p-8 bg-blue-600 rounded-[32px] text-white shadow-xl shadow-blue-900/20 hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between min-h-[200px]"
          >
            <div>
              <span className="text-3xl">💻</span>
              <h2 className="text-2xl font-black mt-4 leading-none uppercase">SOFTWARE / DATA</h2>
              <p className="text-[10px] font-medium opacity-70 mt-2 leading-relaxed uppercase tracking-wider">
                Aplikasi SIMRS, Email, Masalah Database, <br /> Penarikan Data, dll.
              </p>
            </div>
            <div className="text-[10px] font-black uppercase tracking-widest mt-4 group-hover:translate-x-2 transition-transform">
              Buka Tiket →
            </div>
          </Link>

          {/* OPSI HARDWARE - UPDATE KE SEARCH ASET */}
          <Link 
            href="/search-aset" 
            className="group p-8 bg-red-600 rounded-[32px] text-white shadow-xl shadow-red-900/20 hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between min-h-[200px]"
          >
            <div>
              <span className="text-3xl">🔌</span>
              <h2 className="text-2xl font-black mt-4 leading-none uppercase">HARDWARE / FISIK</h2>
              <p className="text-[10px] font-medium opacity-70 mt-2 leading-relaxed uppercase tracking-wider">
                Printer, CPU, Monitor, Jaringan Fisik, <br /> Perbaikan Perangkat, dll.
              </p>
            </div>
            <div className="text-[10px] font-black uppercase tracking-widest mt-4 group-hover:translate-x-2 transition-transform">
              Cari Identitas Aset →
            </div>
          </Link>
        </div>

        <div className="mt-12 text-center">
           <p className="text-[9px] font-bold text-slate-300 uppercase tracking-widest">
             © 2026 ICT Department <br />
             <span className="text-red-600">Rumah Sakit Pertamina Jaya</span>
           </p>
        </div>

      </div>
    </main>
  );
}