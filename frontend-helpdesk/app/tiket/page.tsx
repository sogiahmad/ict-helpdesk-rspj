"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function MonitorTiket() {
  const [tiket, setTiket] = useState<any[]>([]);
  const [tabAktif, setTabAktif] = useState("Masuk");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // --- LOGIKA TEKNIS ASLI (TIDAK DIUBAH) ---
  const fetchTiket = () => {
    setLoading(true);
    fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/tiket`)
      .then((res) => res.json())
      .then((data) => {
        setTiket(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Gagal ambil data:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchTiket();
  }, []);

  const dataTampil = tiket.filter((t) => {
    const searchLower = searchTerm.toLowerCase();
    const matchSearch = 
      t.deskripsi_keluhan?.toLowerCase().includes(searchLower) ||
      t.id_tiket?.toString().includes(searchLower) ||
      t.nama_pelapor?.toLowerCase().includes(searchLower) ||
      t.kategori_layanan?.toLowerCase().includes(searchLower);

    if (tabAktif === "Masuk") return t.status_approval === "Pending" && matchSearch;
    if (tabAktif === "Proses") return t.status_approval === "Disetujui" && t.status_perbaikan !== "Selesai" && matchSearch;
    if (tabAktif === "Selesai") return t.status_perbaikan === "Selesai" && matchSearch;
    return matchSearch;
  });

  return (
    <main className="p-2 md:p-4 bg-[#F4F7FA] min-h-screen text-slate-900 font-sans antialiased selection:bg-[#003366] selection:text-white">
      <div className="max-w-5xl mx-auto space-y-4">
        
        {/* 1. MODERN GLASS HEADER */}
        <div className="bg-white/80 backdrop-blur-md rounded-[24px] p-4 md:p-6 shadow-xl shadow-slate-200/50 border border-white flex flex-col md:flex-row justify-between items-center gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-tr from-[#003366] to-[#0055aa] rounded-2xl flex items-center justify-center shadow-lg shadow-blue-900/20">
              <span className="text-xl">📊</span>
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-black text-[#003366] tracking-tighter leading-none">
                Monitoring <span className="text-red-600">Center</span>
              </h1>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">Audit Record System • RSPJ</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="hidden md:block text-right mr-2">
              <p className="text-[10px] font-black text-slate-400 uppercase">Live Database</p>
              <p className="text-[10px] font-black text-emerald-500 uppercase flex items-center justify-end gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span> Synchronized
              </p>
            </div>
            <Link href="/" 
            className="flex-1 md:flex-none bg-slate-100 text-slate-600 px-4 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-blue-75 hover:text-blue-700 transition-all active:scale-95 whitespace-nowrap border border-slate-200">
              <span className="group-hover:-translate-x-1 transition-transform"></span> Dashboard Aset
            </Link>
          </div>
        </div>

        {/* 2. SEARCH & TABS CONSOLE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* SEARCH BAR */}
          <div className="lg:col-span-5 relative group">
            <input
              type="text"
              placeholder="Search Ticket, Category, or Reporter..."
              className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-[20px] focus:ring-4 focus:ring-blue-900/5 focus:border-[#003366] outline-none transition-all text-xs font-bold text-slate-700 placeholder:text-slate-300 shadow-sm group-hover:shadow-md"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-lg opacity-20 group-focus-within:opacity-100 transition-opacity">🔍</span>
          </div>

          {/* TAB SYSTEM */}
          <div className="lg:col-span-7 flex gap-2 bg-slate-200/40 p-1.5 rounded-[22px] border border-slate-200/50 backdrop-blur-sm">
            {["Masuk", "Proses", "Selesai"].map((tab) => {
              const count = 
                tab === "Masuk" ? tiket.filter(x => x.status_approval === 'Pending').length :
                tab === "Proses" ? tiket.filter(x => x.status_approval === 'Disetujui' && x.status_perbaikan !== 'Selesai').length :
                tiket.filter(x => x.status_perbaikan === 'Selesai').length;

              const isAktif = tabAktif === tab;

              return (
                <button
                  key={tab}
                  onClick={() => setTabAktif(tab)}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-[18px] font-black text-[10px] uppercase tracking-widest transition-all duration-500 ${
                    isAktif 
                      ? (tab === "Masuk" ? "bg-[#E11D48] text-white shadow-lg shadow-red-900/30 scale-[1.02]" : 
                         tab === "Proses" ? "bg-[#003366] text-white shadow-lg shadow-blue-900/30 scale-[1.02]" : 
                         "bg-[#059669] text-white shadow-lg shadow-emerald-900/30 scale-[1.02]")
                      : "text-slate-400 hover:bg-white hover:text-slate-600"
                  }`}
                >
                  {tab === "Masuk" ? " " : tab === "Proses" ? " " : ""}{tab}
                  <span className={`px-2 py-0.5 rounded-full text-[9px] ${isAktif ? 'bg-white/20 text-white' : 'bg-slate-300/50 text-slate-500'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. TICKET FEED */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[32px] border border-slate-100 shadow-sm">
             <div className="w-10 h-10 border-[5px] border-slate-100 border-t-[#003366] rounded-full animate-spin mb-4"></div>
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] animate-pulse">Syncing Encrypted Data...</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {dataTampil.length > 0 ? dataTampil.map((t) => {
              const isSoft = t.kategori_layanan === 'Software/Data';
              const isNet = t.kategori_layanan === 'Jaringan';
              
              return (
                <div 
                  key={t.id_tiket} 
                  onClick={() => router.push(`/tiket/${t.id_tiket}`)}
                  className="group bg-white p-1 rounded-[28px] shadow-sm hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500 cursor-pointer relative overflow-hidden border border-slate-100"
                >
                  <div className="bg-white rounded-[26px] p-4 md:p-5 flex flex-col md:flex-row items-stretch gap-5">
                    
                    {/* ACCENT LINE BINARY */}
                    <div className={`w-1.5 rounded-full ${isSoft ? 'bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.5)]' : isNet ? 'bg-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.5)]' : 'bg-red-600 shadow-[0_0_15px_rgba(220,38,38,0.5)]'}`}></div>

                    <div className="flex-1 space-y-4">
                      {/* TOP INFO ROW */}
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`text-[8px] font-black px-3 py-1 rounded-lg text-white uppercase tracking-widest shadow-sm ${
                          isSoft ? 'bg-blue-600' : isNet ? 'bg-orange-500' : 'bg-red-600'
                        }`}>
                          {isSoft ? '📊 SOFTWARE' : isNet ? '🌐 NETWORK' : '🛠️ HARDWARE'}
                        </span>
                        
                        {t.sifat_data && t.sifat_data !== '-' && (
                          <span className={`text-[8px] font-black px-2.5 py-1 border-2 rounded-lg uppercase tracking-widest ${
                            t.sifat_data === 'Rahasia' ? 'border-red-100 bg-red-50 text-red-600' : 'border-blue-100 bg-blue-50 text-[#003366]'
                          }`}>
                            {t.sifat_data}
                          </span>
                        )}
                        
                        <div className="h-4 w-px bg-slate-100 mx-1"></div>
                        <span className="text-[10px] font-black text-slate-300 uppercase tracking-tighter">#TK-{t.id_tiket}</span>
                        
                        <p className="text-[9px] text-slate-400 font-bold uppercase ml-auto bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                          📅 {new Date(t.tanggal_lapor).toLocaleDateString('id-ID', { day: '2-digit', month: 'short' })} • {new Date(t.tanggal_lapor).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                      
                      {/* COMPLAINT CONTENT */}
                      <div>
                        <h3 className="text-lg font-black text-slate-800 group-hover:text-[#003366] transition-colors leading-tight tracking-tight mb-2">
                          "{t.deskripsi_keluhan}"
                        </h3>
                        
                        <div className="flex flex-wrap gap-2">
                          <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100 text-[10px] font-bold text-slate-500 uppercase">
                            <span className="opacity-50 text-xs">🖥️</span> {t.tipe_perangkat}
                          </div>
                          <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100 text-[10px] font-bold text-slate-500 uppercase">
                            <span className="opacity-50 text-xs">📍</span> {t.lokasi_unit}
                          </div>
                        </div>
                      </div>

                      {/* TECHNICIAN SECTION (PROSES TAB) */}
                      {tabAktif === "Proses" && (
                        <div className="bg-[#003366]/5 rounded-2xl p-3 border border-[#003366]/10 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-white rounded-xl shadow-sm flex items-center justify-center border border-blue-100">👨‍🔧</div>
                            <div>
                              <p className="text-[8px] font-black text-slate-400 uppercase">Handled By</p>
                              <p className="text-[11px] font-black text-[#003366] uppercase">{t.nama_teknisi || "Pending Assignment"}</p>
                            </div>
                          </div>
                          {/* TIKET PAGE - HUBUNGI TEKNISI */}
{t.no_telp_teknisi && (
  <button 
    onClick={(e) => {
      e.stopPropagation();
      const cleanNumber = t.no_telp_teknisi.replace(/^0/, '62').replace(/[^\d]/g, '');
      
      // Template pesan otomatis yang profesional
      const message = `Halo IT RSPJ, saya ingin menanyakan progres perbaikan Tiket #${t.id_tiket} dengan kendala [${t.kategori_layanan}]. Terima kasih.`;
      
      window.open(`https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`, '_blank');
    }} 
    className="bg-emerald-500 hover:bg-emerald-600 text-white text-[9px] px-5 py-2 rounded-xl font-black shadow-lg shadow-emerald-500/20 transition-all active:scale-95 uppercase tracking-widest"
  >
    WhatsApp
  </button>
)}
                        </div>
                      )}

                      {/* REPORTER FOOTER */}
                      <div className="pt-3 border-t border-slate-50 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 bg-gradient-to-tr from-[#003366] to-slate-700 rounded-xl flex items-center justify-center text-[10px] font-black text-white shadow-md">
                            {t.nama_pelapor?.charAt(0).toUpperCase()}
                          </div>
                          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-tight">Pemohon : <span className="text-slate-900 font-black">{t.nama_pelapor}</span></p>
                        </div>
                        <div className="flex items-center gap-1 text-[#003366] font-black text-[10px] uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                          Inspect <span className="text-lg leading-none">→</span>
                        </div>
                      </div>
                    </div>

                    {/* STATUS COLUMN */}
                    <div className="flex md:flex-col items-center md:items-end justify-between md:justify-center gap-4 min-w-[140px] border-t md:border-t-0 md:border-l border-slate-50 pt-4 md:pt-0 md:pl-6 bg-slate-50/30 md:bg-transparent -mx-4 md:mx-0 px-4 md:px-0">
                      <span className={`px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-[0.2em] border-2 shadow-sm ${
                        t.tingkat_prioritas === 'Mendesak' 
                        ? 'bg-red-50 text-red-600 border-red-100 animate-pulse' 
                        : t.tingkat_prioritas === 'Sedang'
                        ? 'bg-amber-50 text-amber-600 border-amber-100'
                        : 'bg-blue-50 text-blue-600 border-blue-100'
                      }`}>
                        {t.tingkat_prioritas}
                      </span>
                      
                      <div className="text-right">
                        <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-1">System Status</p>
                        <p className={`text-xs font-black uppercase tracking-tighter ${
                          t.status_perbaikan === 'Selesai' ? 'text-emerald-600' : 
                          (t.status_perbaikan === 'Sedang Dikerjakan' || t.status_perbaikan === 'Sedang Development') ? 'text-blue-600' : 
                          'text-[#003366]'
                        }`}>
                          {t.status_perbaikan || "Waiting IT..."}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }) : (
              <div className="text-center py-24 bg-white rounded-[40px] border-2 border-dashed border-slate-100 shadow-inner">
                <div className="text-5xl mb-4 opacity-10">📁</div>
                <p className="text-[11px] font-black text-slate-300 uppercase tracking-[0.5em]">No Records Found In This Queue</p>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}