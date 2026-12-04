"use client";
import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function DetailAsetDirect() {
  const { id } = useParams();
  const router = useRouter();
  const [item, setItem] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [history, setHistory] = useState<any[]>([]);

  // --- LOGIKA ASLI (TIDAK DIUTAK-ATIK) ---
  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const [resDetail, resHistory] = await Promise.all([
        fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/aset/${id}`),
        fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/aset/history/${id}`)
      ]);

      if (!resDetail.ok) throw new Error("Aset tidak ditemukan");

      const dataDetail = await resDetail.json();
      const dataHistory = await resHistory.json();

      setItem(dataDetail);
      setHistory(Array.isArray(dataHistory) ? dataHistory : []);
    } catch (err: any) {
      setItem(null);
      setHistory([]);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (id) loadData();
  }, [id, loadData]);

  if (loading) return (
    <div className="flex h-screen items-center justify-center bg-[#F8FAFC]">
      <div className="w-12 h-12 border-4 border-slate-200 border-t-[#003366] rounded-full animate-spin"></div>
    </div>
  );

  if (!item) return (
    <div className="p-20 text-center bg-[#F8FAFC] min-h-screen">
      <p className="text-5xl mb-6">🔍</p>
      <p className="font-black text-slate-400 uppercase tracking-[0.3em] text-xs">Asset Missing in Database</p>
      <button onClick={() => router.push('/aset')} className="mt-8 bg-slate-900 text-white px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl active:scale-95 transition-all">Back to Inventory</button>
    </div>
  );

  return (
    <main className="min-h-screen bg-[#F1F5F9] p-2 md:p-4 font-sans selection:bg-[#003366] selection:text-white">
      <div className="max-w-6xl mx-auto space-y-3">
        
        {/* 1. TOP CONTROL BAR */}
        <div className="flex justify-between items-center px-2">
          <button 
            onClick={() => router.push('/')}
            className="group flex items-center gap-2 text-[8px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-slate-900 transition-all"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span> Return to Inventory
          </button>
          <div className="flex items-center gap-2">
             <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
             <p className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-400">Secure Audit Mode</p>
          </div>
        </div>

        {/* 2. DYNAMIC HERO SECTION - PRECISE & CLASSIC */}
<div className="bg-white rounded-[24px] shadow-sm border border-slate-100 overflow-hidden relative">
  {/* Status Header Strip: Solid & Clean */}
  <div className={`h-1.5 w-full ${item.status_kondisi === 'Baik' ? 'bg-[#10B981]' : 'bg-[#B91C1C]'}`}></div>
  
  <div className="p-4 md:p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
    <div className="space-y-2.5">
      <div className="flex items-center gap-2">
        <span className={`px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-widest border ${
          item.kepemilikan === 'Milik RSPJ' 
          ? 'bg-slate-50 text-[#001A33] border-slate-100' 
          : 'bg-amber-50 text-amber-700 border-amber-100'
        }`}>
          {item.kepemilikan}
        </span>
        <span className="font-mono text-[9px] font-black text-slate-300 tracking-widest uppercase">
          / ID: #AS-{item.id_aset}
        </span>
      </div>

      <div className="space-y-0.5">
        <p className="text-[9px] font-black text-[#001A33] uppercase tracking-[0.3em] opacity-30">Registered Asset</p>
        <h1 className="text-xl md:text-2xl font-black text-[#001A33] tracking-tighter leading-tight uppercase">
          {item.tipe_perangkat}
        </h1>
      </div>

      <div className="flex flex-wrap gap-2 pt-1">
        <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
          <span className="text-[10px] grayscale">📍</span>
          <p className="text-[9px] font-black text-slate-500 uppercase tracking-tight">
            {item.lokasi_unit || "Central ICT"}
          </p>
        </div>
        <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
          <span className="text-[10px] grayscale">👤</span>
          <p className="text-[9px] font-black text-slate-500 uppercase tracking-tight">
            {item.nama_user || "Unassigned"}
          </p>
        </div>
      </div>
    </div>

    {/* Right Side Actions - Ultra Compact */}
    <div className="flex flex-col gap-2 w-full md:w-auto">
      <button 
        onClick={() => router.push(`/lapor?id=${item.id_aset}&nama=${encodeURIComponent(item.tipe_perangkat)}`)}
        className="bg-[#B91C1C] hover:bg-black text-white px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-[0.15em] transition-all shadow-lg shadow-red-900/10 active:scale-95 flex items-center justify-center gap-2"
      >
         Report Issue
      </button>
      <button 
        onClick={() => window.print()} 
        className="bg-white border border-slate-200 text-slate-400 px-8 py-2.5 rounded-xl font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
      >
         Export PDF
      </button>
    </div>
  </div>
</div>

        {/* 3. TECHNICAL & ADMIN INTELLIGENCE - COMPACT & HIGH CONTRAST */}
<div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
  <div className="lg:col-span-2 space-y-5">
    <div className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 h-full relative overflow-hidden group transition-all hover:shadow-md">
      <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-full -mr-12 -mt-12 transition-transform duration-700"></div>
      
      <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 mb-8 flex items-center gap-3">
        Physical Specifications <span className="flex-1 h-px bg-slate-50"></span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 relative z-10">
       {/* SERIAL NUMBER - CLASSIC & CLEAN VERSION */}
<div className="space-y-2">
  <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] block ml-1">
    Serial Number Identifier
  </label>
  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden group">
    {/* Aksen Garis Samping - Konsisten dengan tema vendor */}
    <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#001A33]"></div>
    
    <div className="flex items-center justify-between">
      <code className="block font-mono font-black text-[#001A33] text-lg md:text-xl uppercase tracking-[0.2em] truncate pl-2">
        {item.serial_number || "NO-DATA-X"}
      </code>
      
      {/* Badge Indikator Kecil */}
      <div className="hidden md:flex items-center gap-1.5 px-2 py-1 bg-white border border-slate-100 rounded-md">
        
      </div>
    </div>
  </div>
</div>
        
        <div className="space-y-2.5">
          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block ml-1">Hardware Health Status</label>
          <div className={`p-4 rounded-xl border flex items-center  gap-3 ${item.status_kondisi === 'Baik' ? 'bg-emerald-50 border-emerald-100' : 'bg-red-50 border-red-100'}`}>
            <div className={`w-2 h-2 rounded-full ${item.status_kondisi === 'Baik' ? 'bg-[#10B981] animate-pulse' : 'bg-[#B91C1C]'}`}></div>
            <p className={`font-black text-xl uppercase tracking-tighter ${item.status_kondisi === 'Baik' ? 'text-emerald-700' : 'text-red-700'}`}>
              {item.status_kondisi}
            </p>
          </div>
        </div>

        <div className="sm:col-span-2 space-y-2.5">
          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block ml-1">Final Technical Conclusion</label>
          <div className="bg-slate-50/80 p-6 rounded-2xl border border-slate-100 text-[11px] font-black text-slate-600 leading-relaxed uppercase tracking-tight relative">
            <span className="text-slate-200 text-2xl absolute top-2 left-3">“</span>
            {item.kesimpulan || "Unit hasn't been audited for technical notes yet."}
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-slate-50 grid grid-cols-2 gap-6">
        <div>
          <p className="text-[8px] font-black text-slate-300 uppercase tracking-widest mb-1">Purchase Order / SPPB</p>
          <p className="font-black text-[#001A33] text-[11px] uppercase tracking-wider">{item.sppb || "---"}</p>
        </div>
        <div>
          <p className="text-[8px] font-black text-slate-300 uppercase tracking-widest mb-1">Technical In-Charge</p>
          <p className="font-black text-slate-700 text-[11px] uppercase tracking-wider">{item.nama_teknisi || "ICT Team RSPJ"}</p>
        </div>
      </div>
    </div>
  </div>

  <div className="space-y-5">
     {/* ADMIN VERIFICATION - LIGHT & CLEAN VERSION */}
<div className="bg-white rounded-[32px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-slate-100 relative overflow-hidden group transition-all hover:shadow-md">
  {/* Aksesori Dekoratif Lembut */}
  <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-full -mr-16 -mt-16 transition-transform duration-700 group-hover:scale-110"></div>
  
  <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-300 mb-8 text-center relative z-10">
    Admin Verification
  </h2>
  
  <div className="space-y-6 relative z-10">
     {/* Ownership Section */}
     <div className="pb-5 border-b border-slate-50">
        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-2">Internal Ownership</p>
        <p className="text-xl font-black tracking-tighter uppercase text-[#001A33]">{item.kepemilikan}</p>
        <div className="h-1 w-10 bg-[#10B981] mt-2 rounded-full"></div>
     </div>

     {/* Compliance Section */}
     <div className="py-2">
        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-3">User Compliance Status</p>
        <div className={`flex items-center gap-3 px-4 py-3 rounded-xl font-black text-[9px] tracking-widest border transition-all ${
          item.user_actual_sesuai === 'Ya' 
          ? 'bg-emerald-50 text-emerald-700 border-emerald-100 shadow-sm shadow-emerald-900/5' 
          : 'bg-red-50 text-[#B91C1C] border-red-100 shadow-sm shadow-red-900/5'
        }`}>
          <span className="text-xs">{item.user_actual_sesuai === 'Ya' ? '✓' : '⚠'}</span>
          {item.user_actual_sesuai === 'Ya' ? 'DATA SYNCED' : 'AUDIT NEEDED'}
        </div>
     </div>

     {/* Function Section */}
     <div className="pt-5 border-t border-slate-50">
        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-2">Device Function</p>
        <p className="text-[11px] font-black text-slate-600 uppercase tracking-tight bg-slate-50 px-3 py-2 rounded-lg border border-slate-100 inline-block">
          {item.fungsi || "N/A"}
        </p>
     </div>
  </div>
</div>
     
     <div className="bg-white p-5 rounded-[28px] border border-slate-100 flex flex-col items-center justify-center text-center space-y-3 shadow-sm">
        <p className="text-[8px] font-black text-slate-300 uppercase tracking-widest">Master System Integrity</p>
        <div className="w-10 h-0.5 bg-slate-100 rounded-full"></div>
        <p className="text-[8px] font-black text-slate-400 leading-tight uppercase tracking-tighter">Confidential property of IHC Management. Admin privilege required for modifications.</p>
     </div>
  </div>
</div>

        {/* 4. MAINTENANCE TIMELINE - COMPACT & SOLID */}
<div className="bg-white rounded-[32px] p-6 md:p-8 shadow-sm border border-slate-100 relative overflow-hidden">
  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
    <div className="space-y-1">
      <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 flex items-center gap-3">
        Maintenance Timeline
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B91C1C] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B91C1C]"></span>
        </span>
      </h2>
      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">History of all technical interventions</p>
    </div>
    <div className="bg-slate-50 px-5 py-2 rounded-xl border border-slate-100 shadow-sm">
       <span className="text-[9px] font-black text-[#001A33] uppercase tracking-widest">{history.length} Log Entries</span>
    </div>
  </div>

  {history.length > 0 ? (
    <div className="relative">
      {/* Slim Vertical Line */}
      <div className="absolute left-[19px] top-0 bottom-0 w-px bg-slate-100"></div>
      
      <div className="space-y-6">
        {history.map((h: any) => (
          <div key={h.id_tiket} className="relative pl-12 group">
            {/* Minimalist Status Indicator */}
            <div className={`absolute left-0 top-1.5 w-10 h-10 rounded-xl border-4 border-white shadow-md z-10 transition-all group-hover:scale-110 flex items-center justify-center text-[10px] ${
              h.status_perbaikan === 'Selesai' ? 'bg-[#10B981] text-white' : 'bg-amber-400 text-white'
            }`}>
              {h.status_perbaikan === 'Selesai' ? '✓' : '🛠️'}
            </div>
            
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 p-5 bg-slate-50/50 rounded-[24px] border border-transparent hover:border-slate-100 hover:bg-white hover:shadow-lg transition-all duration-300">
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-[9px] font-black text-[#001A33] bg-white border border-slate-100 px-2.5 py-1 rounded-md shadow-sm">#TK-{h.id_tiket}</span>
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                    {new Date(h.tanggal_lapor).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </span>
                </div>
                <h4 className="text-[14px] font-black text-slate-800 uppercase leading-snug tracking-tight">"{h.deskripsi_keluhan}"</h4>
                <div className="flex items-center gap-2">
                   <div className="w-4 h-4 bg-slate-200 rounded flex items-center justify-center text-[8px] opacity-60">👤</div>
                   <p className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">Reported by <span className="text-slate-900">{h.pelapor}</span></p>
                </div>
              </div>

              <div className="flex flex-col items-end gap-3 min-w-[140px]">
                <span className={`text-[8px] font-black px-4 py-2 rounded-lg border uppercase tracking-[0.15em] w-full text-center ${
                  h.status_perbaikan === 'Selesai' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-600 border-amber-100'
                }`}>
                  {h.status_perbaikan}
                </span>
                <Link href={`/tiket/${h.id_tiket}`} className="text-[9px] font-black text-slate-300 hover:text-[#B91C1C] uppercase transition-colors tracking-widest flex items-center gap-1 group/link">
                  Audit Details <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  ) : (
    <div className="py-16 text-center border border-dashed border-slate-100 rounded-[32px] bg-slate-50/50">
      <p className="text-[9px] font-black text-slate-300 uppercase tracking-[0.4em]">No Maintenance Logs Detected</p>
    </div>
  )}
</div>
      </div>
    </main>
  );
}