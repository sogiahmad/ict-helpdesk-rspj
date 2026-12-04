"use client";
import { useEffect, useState } from "react";

export default function MyTickets() {
  const [tickets, setTickets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mengambil data user dari localStorage untuk filter pelapor
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/tickets?pelapor=${user.nama_lengkap}`)
      .then(res => res.json())
      .then(data => {
        setTickets(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
  <div className="py-8 px-6 animate-in fade-in duration-1000">
    <div className="max-w-6xl mx-auto space-y-8">
      
      {/* HEADER - SOLID ENTERPRISE STYLE */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-2">
        <div className="flex items-center gap-5">
          {/* Icon Container - Compact */}
          <div className="w-16 h-16 bg-white rounded-[22px] flex items-center justify-center text-2xl shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-slate-100 transition-transform hover:scale-105">
            📋
          </div>
          
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="w-8 h-1 bg-[#B91C1C] rounded-full"></span>
              <span className="text-[9px] font-black uppercase tracking-[0.25em] text-slate-400">
                Monitoring Center
              </span>
            </div>
            
            <h1 className="text-3xl font-black uppercase text-[#001A33] tracking-tighter leading-none">
              Riwayat <span className="text-[#B91C1C]">Laporan</span>
            </h1>
            
            <p className="text-slate-400 text-[9px] font-black uppercase tracking-[0.15em]">
              Log Kendala Infrastruktur Teknologi RSPJ
            </p>
          </div>
        </div>

        {/* STATS MINI CARD - COMPACT */}
        <div className="bg-white px-5 py-3 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 group hover:border-[#001A33] transition-all">
          <div className="text-right">
            <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Laporan</p>
            <div className="flex items-center justify-end gap-2 leading-none">
              <span className="text-xl font-black text-[#001A33] leading-none">{tickets.length}</span>
              <span className="text-[7px] font-black text-slate-300 uppercase tracking-tighter">Unit</span>
            </div>
          </div>
  
        </div>
      </div>

     

        {/* DATA LISTING - SOLID AUDIT TABLE */}
<div className="bg-white rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-slate-100 overflow-hidden">
  {/* TABLE HEADER - COMPACT */}
  <div className="p-4 border-b border-slate-50 bg-slate-50/50">
    <div className="grid grid-cols-12 gap-4 text-[9px] font-black text-slate-400 uppercase tracking-[0.25em] px-4">
      <div className="col-span-2">ID & Tanggal</div>
      <div className="col-span-7">Informasi Kendala Teknis</div>
      <div className="col-span-3 text-right">Status Progres</div>
    </div>
  </div>

  {/* TABLE BODY */}
  <div className="divide-y divide-slate-50">
    {loading ? (
      <div className="p-16 text-center">
        <div className="inline-block w-6 h-6 border-2 border-slate-200 border-t-[#B91C1C] rounded-full animate-spin"></div>
        <p className="mt-4 text-[9px] font-black text-slate-400 uppercase tracking-widest animate-pulse">Sinkronisasi Basis Data...</p>
      </div>
    ) : tickets.length === 0 ? (
      <div className="p-16 text-center space-y-3">
        <span className="text-3xl block opacity-10">📂</span>
        <p className="text-[9px] font-black text-slate-300 uppercase tracking-[0.3em]">Direktori Laporan Kosong</p>
      </div>
    ) : (
      tickets.map((t, idx) => (
        <div key={idx} className="grid grid-cols-12 gap-4 p-5 items-center hover:bg-slate-50/50 transition-all group relative">
          {/* ID & TANGGAL */}
          <div className="col-span-2 space-y-1">
            <div className="flex items-center gap-2">
              <span className={`w-1.5 h-1.5 rounded-full ${t.status_perbaikan === 'Selesai' ? 'bg-[#10B981]' : 'bg-[#B91C1C]'}`}></span>
              <p className="text-[11px] font-black text-[#001A33] tracking-tighter">
                #TK-{t.id_tiket || idx + 1}
              </p>
            </div>
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-tight ml-3.5">
              {new Date(t.tanggal_lapor || Date.now()).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })}
            </p>
          </div>

          {/* DETAIL KENDALA */}
          <div className="col-span-7 space-y-1">
            <p className="text-[10px] font-black text-[#B91C1C] uppercase tracking-wider">
              {t.kategori_layanan || "Layanan Umum"}
            </p>
            <p className="text-[11px] font-black text-slate-600 leading-tight uppercase tracking-tighter">
              "{t.deskripsi_keluhan || "Deskripsi tidak tersedia"}"
            </p>
          </div>

          {/* STATUS BADGE */}
          <div className="col-span-3 flex justify-end">
            <div className={`px-4 py-2 rounded-lg text-[8px] font-black uppercase tracking-[0.15em] border transition-all ${
              t.status_perbaikan === 'Selesai' 
                ? 'bg-emerald-50 text-[#10B981] border-emerald-100' 
                : t.status_perbaikan === 'Proses' 
                ? 'bg-amber-50 text-amber-600 border-amber-100' 
                : 'bg-slate-50 text-slate-400 border-slate-100'
            }`}>
              {t.status_perbaikan || "Terjadwal"}
            </div>
          </div>
        </div>
      ))
    )}
  </div>
</div>
        {/* COMPLIANCE FOOTER - SOLID AUDIT FOOTER */}
<div className="flex flex-col md:flex-row justify-between items-center px-6 pt-6 pb-4 gap-4 opacity-40 border-t border-slate-50 mt-6">
  <div className="flex items-center gap-3">
    <div className="w-1.5 h-1.5 bg-[#001A33] rounded-full"></div>
    <p className="text-[8px] font-black uppercase tracking-[0.3em] text-[#001A33]">
      Sistem Monitoring Terpusat
    </p>
  </div>
  
  <div className="hidden md:block h-[1px] flex-1 mx-8 bg-slate-200/50"></div>
  
  <div className="flex items-center gap-3">
    <p className="text-[8px] font-black uppercase tracking-[0.3em] text-[#001A33]">
      Informasi bersifat rahasia • RSPJ
    </p>
    <div className="w-1.5 h-1.5 bg-[#B91C1C] rounded-full"></div>
  </div>
</div>
      </div>
    </div>
  );
}