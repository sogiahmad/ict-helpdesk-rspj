"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LogsPage() {
  const [logs, setLogs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const router = useRouter();

  // Fetch semua log dari backend
  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/logs`);
        const data = await res.json();
        setLogs(data);
      } catch (error) {
        console.error("Gagal mengambil logs:", error);
      }
    };
    fetchLogs();
  }, []);

  const filteredLogs = logs.filter(log => 
    log.id_tiket.toString().includes(searchTerm) || 
    log.keterangan?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="p-1 bg-[#F4F7FA] min-h-screen text-slate-900 font-sans">
      <div className="max-w-5xl mx-auto">
        
       {/* HEADER SECTION - CYBER AUDIT STYLE */}
<div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
  <div className="flex items-center gap-5">
    {/* Action: Back Button dengan style Neumorphism tipis */}
    <button 
      onClick={() => router.back()} 
      className="w-12 h-12 bg-white border border-slate-100 rounded-2xl flex items-center justify-center hover:bg-slate-50 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-slate-900/5 group"
    >
      <span className="text-slate-400 group-hover:text-[#001A33] font-bold">←</span>
    </button>

    <div>
      <div className="flex items-center gap-2 mb-1">
        <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
        <span className="text-[8px] font-black text-red-600 uppercase tracking-[0.4em]">Secure Audit Mode</span>
      </div>
      <h1 className="text-2xl md:text-3xl font-black text-[#001A33] tracking-tighter uppercase leading-none italic">
        System <span className="text-red-600">Audit Trail</span>
      </h1>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-2">
        Log Aktivitas & Riwayat Perubahan Real-time • RSPJ
      </p>
    </div>
  </div>

  {/* Search & Filter Section */}
  <div className="relative w-full md:w-80 group">
    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none opacity-30 group-focus-within:opacity-100 transition-opacity">
      <span className="text-sm">🔍</span>
    </div>
    <input 
      type="text" 
      placeholder="Search Ticket ID / User Activity..."
      className="w-full pl-12 pr-5 py-4 bg-white border border-slate-100 rounded-[24px] text-[11px] font-bold text-[#001A33] placeholder:text-slate-300 focus:ring-4 focus:ring-blue-50 focus:border-[#001A33] outline-none transition-all shadow-xl shadow-slate-900/5"
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  </div>
</div>

        {/* LOGS TIMELINE */}
        <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-8 border-b border-slate-50 bg-slate-50/30 flex justify-between items-center">
             <h2 className="text-[10px] font-black text-[#001A33] uppercase tracking-widest">Chronological Activity</h2>
             <span className="text-[9px] font-black px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full uppercase">Live Update</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50">
                  <th className="px-8 py-5">Waktu</th>
                  <th className="px-8 py-5">ID Tiket</th>
                  <th className="px-8 py-5">Status</th>
                  <th className="px-8 py-5">Keterangan Aktivitas</th>
                  <th className="px-8 py-5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="text-[11px] font-bold">
                {filteredLogs.length > 0 ? filteredLogs.map((log: any, i: number) => (
                  <tr key={i} className="group hover:bg-slate-50/80 transition-all border-b border-slate-50 last:border-0">
                    <td className="px-8 py-5 text-slate-400">
                      {new Date(log.tanggal_perubahan).toLocaleDateString('id-ID')}
                      <span className="block text-[9px] opacity-60 font-black">{new Date(log.tanggal_perubahan).toLocaleTimeString('id-ID')}</span>
                    </td>
                    <td className="px-8 py-5 font-black text-[#001A33]">
                      <span className="bg-slate-100 px-2 py-1 rounded-md">#{log.id_tiket}</span>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${
                        log.status_perubahan === 'Selesai' ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600'
                      }`}>
                        {log.status_perubahan}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-slate-600 max-w-xs truncate">{log.keterangan || "—"}</td>
                    <td className="px-8 py-5 text-right">
                      <button 
                        onClick={() => router.push(`/tiket/${log.id_tiket}`)}
                        className="text-[9px] font-black uppercase text-blue-600 hover:text-[#001A33] underline decoration-2 underline-offset-4"
                      >
                        Lihat Tiket
                      </button>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={5} className="py-20 text-center">
                      <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Tidak ada aktivitas ditemukan</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <p className="text-[9px] font-black text-slate-300 uppercase tracking-[0.4em]">Audit Trail v1.0 • RS Pertamina Jaya</p>
        </div>
      </div>
    </main>
  );
}