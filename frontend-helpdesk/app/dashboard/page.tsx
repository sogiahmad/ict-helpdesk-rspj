"use client";
import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { useReactToPrint } from "react-to-print";
// 1. Import Library Excel
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
// --- IMPORT SOCKET HANDLER ---
import SocketHandler from "@/components/SocketHandler";

export default function DashboardKetua() {
  const dashboardRef = useRef<HTMLDivElement>(null);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [authorized, setAuthorized] = useState(false);
  const [stats, setStats] = useState<any>({ 
    totalAset: 0, tiketPending: 0, tiketSelesai: 0, rataRating: 0, teknisi: [], chartTren: [], chartKategori: [] 
  });
  const [loading, setLoading] = useState(true);
  const [filterRange, setFilterRange] = useState("month");
  
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState<any[]>([]);
  const [logs, setLogs] = useState([]);
  
  const router = useRouter();
  const COLORS = ['#2563EB', '#B91C1C', '#059669', '#D97706', '#1E293B'];

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      const user = JSON.parse(savedUser);
      setCurrentUser(user);
      if (user.peran === "Admin" || user.peran === "Teknisi") {
        setAuthorized(true);
        fetchStats("month");
        fetchLogs();
      } else {
        alert("Akses Khusus Pimpinan dan IT!");
        router.push("/"); 
      }
    } else {
      router.push("/login");
    }
  }, [router]);

  const fetchStats = async (range: string) => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/statistik?range=${range}`);
      const data = await res.json();
      
      setStats({
        totalAset: data.totalAset || 0,
        tiketPending: data.tiketPending || 0,
        tiketSelesai: data.tiketSelesai || 0,
        rataRating: data.rataRating || 0,
        teknisi: data.teknisi || [],
        chartTren: data.chartTren || [],
        chartKategori: data.chartKategori || []
      });
      
      setFilterRange(range);
    } catch (error) {
      console.error("Gagal ambil statistik");
    } finally {
      setLoading(false);
    }
  };

  const fetchLogs = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/logs`);
      const data = await res.json();
      setLogs(data);
    } catch (error) {
      console.error("Gagal ambil logs");
    }
  };

  const handleShowDetail = async (status: string) => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/tiket`);
      const allTiket = await res.json();
      const filtered = allTiket.filter((t: any) => 
        status === 'Pending' ? t.status_approval === 'Pending' : t.status_perbaikan === 'Selesai'
      );
      setModalData(filtered);
      setShowModal(true);
    } catch (error) {
      alert("Gagal memuat detail tiket");
    }
  };

  const handleShowKategoriDetail = async (kategoriName: string) => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/tiket`);
      const allTiket = await res.json();
      const filtered = allTiket.filter((t: any) => t.tipe_perangkat === kategoriName);
      setModalData(filtered);
      setShowModal(true);
    } catch (error) {
      alert("Gagal memuat detail kategori");
    }
  };

  const handleDownloadPDF = useReactToPrint({
    contentRef: dashboardRef,
    documentTitle: `LAPORAN_IT_RSPJ_${filterRange.toUpperCase()}_${new Date().toLocaleDateString('id-ID')}`,
  });

  const exportToExcel = async () => {
  try {
    // 1. Ambil data Tiket dan Spareparts (Pakai 's' sesuai backend lu)
    const [resTiket, resSparepart] = await Promise.all([
      fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/tiket`),
      fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/spareparts`) // Sudah ditambah 's' biar pas
    ]);

    const dataTiket = await resTiket.json();
    const dataSparepart = await resSparepart.json();

    if (dataTiket.length === 0) return alert("Data tiket kosong!");

    // 2. Mapping Data Tiket (Sheet 1)
    const sheetTiketData = dataTiket.map((t: any) => ({
      "ID TIKET": t.id_tiket,
      "TANGGAL": new Date(t.tanggal_lapor).toLocaleDateString('id-ID'),
      "PELAPOR": t.nama_pelapor,
      "UNIT KERJA": t.lokasi_unit,
      "KATEGORI": t.kategori_layanan,
      "KELUHAN": t.deskripsi_keluhan,
      "LOG PERBAIKAN": t.komentar_it || "-", 
      "TEKNISI": t.nama_teknisi || "Belum Ditentukan",
      "STATUS": t.status_perbaikan,
      "RATING": t.rating || "0"
    }));

    // 3. Mapping Data Spareparts (Sheet 2) - Sesuaikan kolom backend lu
    const sheetStokData = dataSparepart.map((s: any) => ({
      "ID PART": s.id_part,
      "NAMA BARANG": s.nama_barang,
      "KATEGORI": s.kategori,
      "STOK SAAT INI": s.stok,
      "SATUAN": s.satuan,
      "MIN. STOK": s.min_stok,
      "LOKASI RAK": s.lokasi_rak,
      "STATUS": s.stok <= s.min_stok ? "LOW (PESAN LAGI!)" : "AMAN"
    }));

    // 4. Proses Excel
    const workbook = XLSX.utils.book_new();

    // Sheet 1
    const wsTiket = XLSX.utils.json_to_sheet(sheetTiketData);
    wsTiket['!cols'] = [{wch:10}, {wch:15}, {wch:20}, {wch:15}, {wch:15}, {wch:40}, {wch:40}, {wch:20}, {wch:12}, {wch:8}];
    XLSX.utils.book_append_sheet(workbook, wsTiket, "RIWAYAT TIKET");

    // Sheet 2
    const wsStok = XLSX.utils.json_to_sheet(sheetStokData);
    wsStok['!cols'] = [{wch:10}, {wch:30}, {wch:20}, {wch:15}, {wch:10}, {wch:12}, {wch:15}, {wch:20}];
    XLSX.utils.book_append_sheet(workbook, wsStok, "STOK SPAREPART");

    // 5. Generate & Save
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const fileData = new Blob([excelBuffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8" });
    
    saveAs(fileData, `LAPORAN_ICT_RSPJ_LENGKAP_${new Date().toISOString().split('T')[0]}.xlsx`);

  } catch (error) {
    console.error("Gagal export:", error);
    alert("Gagal ambil data. Pastikan server jalan di https://backend-helpdesk-rspj.vercel.app");
  }
};

  if (!authorized || loading) return <div className="p-20 text-center font-black uppercase text-slate-400 animate-pulse text-xs tracking-[0.3em]">Processing Real-time Data...</div>;

 return (
    <main className="p-5 bg-[#F8FAFC] min-h-screen text-slate-900 font-sans antialiased">
      <SocketHandler />
      <div className="max-w-6xl mx-auto space-y-5">
        
        {/* 1. HEADER SECTION - REFINED VENDOR LOOK */}
<header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl rounded-[28px] p-5 border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col md:flex-row justify-between items-center gap-6 transition-all">
  
  <div className="flex items-center gap-5">
    {/* Animated Icon Container - Solid Style */}
    <div className="w-14 h-14 bg-[#B91C1C] rounded-[20px] flex items-center justify-center shadow-2xl shadow-red-900/20 group transition-transform hover:scale-105">
      <div className="flex items-end gap-[3px]">
        <div className="w-1.5 h-4 bg-white/30 rounded-full animate-pulse"></div>
        <div className="w-1.5 h-7 bg-white rounded-full"></div>
        <div className="w-1.5 h-3 bg-white/60 rounded-full"></div>
        <div className="w-1.5 h-5 bg-white/80 rounded-full"></div>
      </div>
    </div>

    <div>
      <h1 className="text-2xl font-black text-[#001A33] tracking-tighter uppercase leading-none">
        Performa <span className="text-[#B91C1C]">Layanan IT</span>
      </h1>
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] mt-2">
        {filterRange === 'year' ? 'Rekapitulasi Tahunan 2026' : 'Analisis 30 Hari Terakhir'} — {new Date().toLocaleDateString('id-ID')}
      </p>
    </div>
  </div>
  
  <div className="flex items-center gap-3 print:hidden">
    {/* Period Switcher - Clean & Rounded */}
    <div className="flex bg-slate-100/80 p-1.5 rounded-2xl mr-1 border border-slate-200/50">
      <button 
        onClick={() => fetchStats("month")} 
        className={`px-5 py-2.5 text-[10px] font-black uppercase rounded-xl transition-all duration-300 ${filterRange === 'month' ? 'bg-white text-[#001A33] shadow-md shadow-slate-200/50' : 'text-slate-400 hover:text-slate-600'}`}
      >
        Bulanan
      </button>
      <button 
        onClick={() => fetchStats("year")} 
        className={`px-5 py-2.5 text-[10px] font-black uppercase rounded-xl transition-all duration-300 ${filterRange === 'year' ? 'bg-white text-[#001A33] shadow-md shadow-slate-200/50' : 'text-slate-400 hover:text-slate-600'}`}
      >
        Tahunan
      </button>
    </div>

    {/* Action Buttons - High Contrast */}
    <button 
      onClick={exportToExcel} 
      className="px-5 py-3 bg-[#059669] text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-black transition-all shadow-lg shadow-emerald-900/10 active:scale-95"
    >
      Excel
    </button>
    
    <button 
      onClick={() => handleDownloadPDF()} 
      className="px-5 py-3 bg-[#B91C1C] text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-black transition-all shadow-lg shadow-red-900/10 active:scale-95"
    >
      PDF
    </button>

    <Link 
      href="/" 
      className="flex-1 md:flex-none bg-[#001A33] text-white px-5 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg shadow-blue-900/10 active:scale-95 whitespace-nowrap"
    >
      Dashboard Aset
    </Link>
  </div>
</header>

      <div ref={dashboardRef} className="bg-white p-4"> {/* Tambahin bg-white biar PDF bersih */}

{/* --- START: PRINT ONLY SECTION --- */}
<div className="hidden h-0 overflow-hidden print:h-auto print:block print:mb-8 print:p-6 print:border-b-4 print:border-slate-900 print:bg-white">
  {/* Isinya tetep sama kayak sebelumnya */}
  <div className="flex justify-between items-center mb-6">
    <div className="flex items-center gap-4">
      <img src="/logo.png" alt="Logo" className="w-16 h-16 object-contain" />
      <div>
        <h1 className="text-2xl font-black text-slate-900 leading-none">ICT HELPDESK REPORT</h1>
        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">RS Pertamina Jaya - Jakarta Pusat</p>
      </div>
    </div>
    <div className="text-right">
      <p className="text-[10px] font-black uppercase text-slate-400">Periode Laporan</p>
      <p className="text-xs font-black text-slate-900">{filterRange.toUpperCase()} - {new Date().toLocaleDateString('id-ID')}</p>
    </div>
  </div>

  {/* Row Ringkasan */}
  <div className="grid grid-cols-4 gap-4 border-t border-slate-100 pt-6">
    <div className="text-center">
      <p className="text-[8px] font-black text-slate-400 uppercase">Total Ticket</p>
      <p className="text-lg font-black text-slate-900">{stats.tiketPending + stats.tiketSelesai}</p>
    </div>
    <div className="text-center border-x border-slate-100">
      <p className="text-[8px] font-black text-slate-400 uppercase">SLA Selesai</p>
      <p className="text-lg font-black text-emerald-600">
        {Math.round((stats.tiketSelesai / (stats.tiketPending + stats.tiketSelesai || 1)) * 100)}%
      </p>
    </div>
    <div className="text-center border-r border-slate-100">
      <p className="text-[8px] font-black text-slate-400 uppercase">Avg. Rating</p>
      <p className="text-lg font-black text-amber-500">{stats.rataRating ? Number(stats.rataRating).toFixed(1) : "0.0"} / 5.0</p>
    </div>
    <div className="text-center">
      <p className="text-[8px] font-black text-slate-400 uppercase">Hardware Inventory</p>
      <p className="text-lg font-black text-slate-900">{stats.totalAset} Unit</p>
    </div>
  </div>
</div>
{/* --- END: PRINT ONLY SECTION --- */}


          {/* 2. STATS GRID - SOLID VENDOR STYLE */}
<div className="grid grid-cols-2 md:grid-cols-4 gap-6">
  
  {/* Aset Card - Deep Navy */}
  <div className="bg-white p-6 rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-slate-100 relative overflow-hidden group transition-all hover:shadow-xl hover:shadow-slate-200/50">
    <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-full -mr-12 -mt-12 group-hover:bg-[#001A33]/5 transition-colors"></div>
    <p className="text-slate-400 font-black uppercase text-[9px] tracking-[0.2em] mb-2 relative z-10">Infrastruktur Aset</p>
    <h2 className="text-4xl font-black text-[#001A33] tracking-tighter relative z-10">{stats.totalAset}</h2>
    <div className="flex items-center gap-2 mt-2 relative z-10">
      <div className="w-1.5 h-1.5 rounded-full bg-[#001A33]"></div>
      <p className="text-slate-900 text-[9px] font-black uppercase tracking-widest">Unit Terdaftar</p>
    </div>
  </div>

  {/* Pending Card - Amber Alert */}
  <div 
    onClick={() => handleShowDetail('Pending')} 
    className="bg-white p-6 rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-slate-100 relative overflow-hidden group cursor-pointer hover:border-amber-400 hover:shadow-xl hover:shadow-amber-900/5 transition-all active:scale-95"
  >
    <div className="absolute top-0 right-0 w-24 h-24 bg-amber-50 rounded-full -mr-12 -mt-12 group-hover:bg-amber-100 transition-colors"></div>
    <p className="text-amber-600 font-black uppercase text-[9px] tracking-[0.2em] mb-2 relative z-10">Antrean Tiket</p>
    <h2 className="text-4xl font-black text-amber-600 tracking-tighter relative z-10">{stats.tiketPending}</h2>
    <div className="flex items-center gap-2 mt-2 relative z-10">
      <p className="text-amber-700 text-[9px] font-black uppercase tracking-widest underline decoration-2 underline-offset-4">Klik Detail</p>
    </div>
  </div>

  {/* Success Card - Emerald Success */}
  <div 
    onClick={() => handleShowDetail('Selesai')} 
    className="bg-white p-6 rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-slate-100 relative overflow-hidden group cursor-pointer hover:border-emerald-400 hover:shadow-xl hover:shadow-emerald-900/5 transition-all active:scale-95"
  >
    <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-full -mr-12 -mt-12 group-hover:bg-emerald-100 transition-colors"></div>
    <p className="text-emerald-600 font-black uppercase text-[9px] tracking-[0.2em] mb-2 relative z-10">Success Rate</p>
    <h2 className="text-4xl font-black text-emerald-600 tracking-tighter relative z-10">{stats.tiketSelesai}</h2>
    <div className="flex items-center gap-2 mt-2 relative z-10">
      <p className="text-emerald-700 text-[9px] font-black uppercase tracking-widest underline decoration-2 underline-offset-4">Tiket Selesai</p>
    </div>
  </div>

  {/* Rating Card - Amber Stars */}
  <div className="bg-white p-6 rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-slate-100 relative overflow-hidden group transition-all hover:shadow-xl hover:shadow-slate-200/50">
    <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-full -mr-12 -mt-12 group-hover:bg-amber-50 transition-colors"></div>
    <p className="text-slate-400 font-black uppercase text-[9px] tracking-[0.2em] mb-2 relative z-10">User Satisfaction</p>
    <h2 className="text-4xl font-black text-[#001A33] tracking-tighter relative z-10">
      {stats.rataRating ? Number(stats.rataRating).toFixed(1) : "0.0"}
    </h2>
    <div className="flex gap-1 mt-2 relative z-10">
      {[...Array(5)].map((_, i) => (
        <span key={i} className={`text-[12px] ${i < Math.round(stats.rataRating) ? "text-amber-400" : "text-slate-100"}`}>★</span>
      ))}
    </div>
  </div>

</div>

          {/* 3. TREND & LOGS */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* 3. TREND CHART - SOLID ANALYTICS STYLE */}
<div className="lg:col-span-2 bg-white p-8 rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-slate-100 relative overflow-hidden transition-all hover:shadow-xl hover:shadow-slate-200/50">
  
  {/* Header Chart */}
  <div className="flex justify-between items-start mb-8">
    <div>
      <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 leading-none">Intelligence Metrics</h3>
      <p className="text-[12px] font-black text-[#001A33] uppercase tracking-tighter mt-2 flex items-center gap-2">
        <span className="w-2 h-2 bg-[#B91C1C] rounded-full"></span>
        Tren Laporan Masuk
      </p>
    </div>
    <div className="px-3 py-1 bg-slate-50 border border-slate-100 rounded-lg">
      <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Real-time Feed</span>
    </div>
  </div>

  <div className="h-[280px] w-full">
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={stats.chartTren || []}>
        <defs>
          {/* Gradient Red Solid to Transparent */}
          <linearGradient id="colorJumlah" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#B91C1C" stopOpacity={0.15}/>
            <stop offset="95%" stopColor="#B91C1C" stopOpacity={0}/>
          </linearGradient>
        </defs>
        
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
        
        <XAxis 
          dataKey="bulan" 
          axisLine={false} 
          tickLine={false} 
          tick={{fontSize: 9, fontWeight: 900, fill: '#94a3b8', textTransform: 'uppercase'}} 
          dy={15}
        />
        
        {/* YAxis dimunculkan tipis untuk referensi data */}
        <YAxis 
          axisLine={false} 
          tickLine={false} 
          tick={{fontSize: 9, fontWeight: 900, fill: '#94a3b8'}} 
        />
        
        <Tooltip 
          contentStyle={{
            backgroundColor: 'rgba(255, 255, 255, 0.98)',
            borderRadius: '16px',
            border: '1px solid #f1f5f9',
            boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.05)',
            fontSize: '10px',
            fontWeight: '900',
            padding: '12px'
          }} 
          cursor={{ stroke: '#B91C1C', strokeWidth: 1.5, strokeDasharray: '4 4' }}
        />
        
        <Area 
          type="monotone" 
          dataKey="jumlah" 
          stroke="#B91C1C" 
          strokeWidth={3} 
          fillOpacity={1} 
          fill="url(#colorJumlah)" 
          strokeLinecap="round"
          animationDuration={2000}
          dot={{ r: 4, fill: '#fff', strokeWidth: 2, stroke: '#B91C1C' }} 
          activeDot={{ r: 6, fill: '#B91C1C', strokeWidth: 4, stroke: '#fff' }}
        />
      </AreaChart>
    </ResponsiveContainer>
  </div>
</div>

           {/* 3. FEED AKTIVITAS - SOLID VENDOR STYLE */}
<div className="bg-white p-8 rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-slate-100 flex flex-col overflow-hidden relative z-10 transition-all hover:shadow-xl hover:shadow-slate-200/50">
  
  {/* Header Feed */}
  <div className="flex justify-between items-center mb-6">
    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2.5 text-[#001A33]">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
      </span> 
      Feed Aktivitas
    </h3>
    <div className="px-2 py-0.5 bg-slate-50 border border-slate-100 rounded-md">
      <span className="text-[7px] font-black text-slate-400 uppercase tracking-widest">Live Update</span>
    </div>
  </div>

  {/* Scrollable Content */}
  <div className="space-y-3 flex-1 overflow-y-auto pr-2 custom-scrollbar max-h-[320px]">
    {logs.length > 0 ? logs.slice(0, 6).map((log: any) => (
      <div 
        key={log.id_log} 
        onClick={() => handleShowDetail(log.status_perubahan === 'Selesai' ? 'Selesai' : 'Pending')}
        className="group flex items-center gap-4 p-4 bg-slate-50/50 rounded-2xl border border-transparent hover:border-[#001A33] hover:bg-white cursor-pointer transition-all duration-300"
      >
        {/* Status Icon Indicator */}
        <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-sm shadow-sm transition-colors ${
          log.status_perubahan === 'Selesai' 
          ? 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white' 
          : 'bg-blue-50 text-blue-600 group-hover:bg-[#001A33] group-hover:text-white'
        }`}>
          {log.status_perubahan === 'Selesai' ? '✓' : '⚙'}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-center mb-1">
            <p className="text-[10px] font-black text-[#001A33] uppercase tracking-tight">Tiket #{log.id_tiket}</p>
            <span className="text-[7px] font-black text-slate-300 uppercase tracking-widest">Just Now</span>
          </div>
          <p className="text-[9px] font-bold text-slate-500 uppercase truncate leading-none">
            {log.keterangan || "Proses Validasi Infrastruktur"}
          </p>
        </div>
      </div>
    )) : (
      <div className="flex flex-col items-center justify-center py-12 space-y-3 opacity-30">
        <div className="w-8 h-8 border-2 border-slate-200 border-t-slate-400 rounded-full animate-spin"></div>
        <p className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400">Syncing Data...</p>
      </div>
    )}
  </div>

  {/* Footer Action */}
  <button 
    onClick={() => router.push('/logs')} 
    className="w-full mt-6 py-4 bg-[#001A33] rounded-2xl text-[9px] font-black uppercase tracking-[0.2em] text-white hover:bg-black transition-all shadow-lg shadow-blue-900/10 active:scale-95"
  >
    Monitoring Sistem
  </button>
</div>
          </div>

          {/* 4. LEADERBOARD & PIE */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 mb-6">
            {/* LEADERBOARD TEKNISI - CLEAN VENDOR LOOK */}
<div className="lg:col-span-3 bg-white p-6 rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-slate-50 relative overflow-hidden">
  
  {/* Header Decor */}
  <div className="absolute top-0 right-0 p-6 opacity-[0.03] select-none pointer-events-none">
    <h1 className="text-6xl font-black italic tracking-tighter">TOP</h1>
  </div>

  <div className="flex items-center gap-3 mb-8 relative z-10">
    <div className="w-10 h-10 bg-[#001A33] rounded-xl flex items-center justify-center text-lg shadow-lg shadow-blue-900/10">
      <span className="drop-shadow-md">🏆</span>
    </div>
    <div>
      <h3 className="text-sm font-black text-[#001A33] uppercase tracking-tighter leading-none italic">
        Leaderboard <span className="text-rose-500">Teknisi</span>
      </h3>
      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">
        Indeks Performa Tim ICT RSPJ
      </p>
    </div>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {stats.teknisi.map((tk: any, i: number) => {
      {/* Logika Target Achievement */}
      const target = filterRange === 'year' ? 60 : 5;
      const progress = Math.min((tk.total_selesai / target) * 100, 100);
      
      return (
        <div key={i} className="group p-5 bg-white rounded-[24px] border border-slate-100 hover:border-rose-100 hover:shadow-xl hover:shadow-rose-900/5 transition-all duration-500 relative overflow-hidden">
          {/* Soft Highlight Hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-rose-50/0 to-rose-50/30 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center font-black text-[#001A33] text-[10px] group-hover:bg-[#001A33] group-hover:text-white transition-all duration-500">
                  {i + 1}
                </div>
                <div>
                  <p className="text-[11px] font-black text-[#001A33] uppercase tracking-tight leading-none mb-1">
                    {tk.nama_lengkap}
                  </p>
                  <div className="flex items-center gap-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${progress >= 50 ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
                    <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Active Status</p>
                  </div>
                </div>
              </div>
              
              {/* Star Rating Badge */}
              <div className="px-2.5 py-1 bg-amber-50 border border-amber-100 rounded-lg flex items-center gap-1.5">
                <span className="text-[9px]">⭐</span>
                <span className="text-[10px] font-black text-amber-700">{Number(tk.rata_rating || 0).toFixed(1)}</span>
              </div>
            </div>

            {/* DYNAMIC PROGRESS BAR */}
            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Achievement</p>
                <p className={`text-[10px] font-black italic ${
                  progress >= 100 ? 'text-emerald-600' : 
                  progress >= 50 ? 'text-amber-500' : 'text-rose-500'
                }`}>
                  {progress.toFixed(0)}%
                </p>
              </div>

              <div className="w-full bg-slate-50 h-2 rounded-full overflow-hidden p-[px] border border-slate-100 shadow-inner">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 shadow-sm ${
                    progress >= 100 
                    ? 'bg-gradient-to-r from-emerald-400 to-emerald-600 shadow-[0_0_10px_rgba(16,185,129,0.3)]' // HIJAU
                    : progress >= 50 
                    ? 'bg-gradient-to-r from-amber-400 to-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.2)]' // KUNING
                    : 'bg-gradient-to-r from-rose-500 to-rose-600 shadow-[0_0_10px_rgba(225,29,72,0.2)]'   // MERAH LIGHT
                  }`} 
                  style={{ width: `${progress}%` }}
                ></div>
              </div>

              <div className="flex justify-between mt-2 text-[8px] font-black text-slate-400 uppercase tracking-[0.2em]">
                <span>{tk.total_selesai} <span className="text-slate-900 font-medium">/ {target} TICKETS</span></span>
                <span className="text-[#001A33] opacity-90 italic font-bold">System Log</span>
              </div>
            </div>
          </div>
        </div>
      );
    })}
  </div>
</div>

            {/* CHART KATEGORI KENDALA - PREMIUM VENDOR LOOK */}
<div className="bg-white p-6 rounded-[32px] border border-slate-50 shadow-[0_20px_50px_rgba(0,0,0,0.03)] flex flex-col items-center relative overflow-hidden group">
  
  {/* Header Section */}
  <div className="w-full flex justify-between items-center mb-6">
    <div>
      <h3 className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-300 leading-none">Diagnostic Center</h3>
      <p className="text-[11px] font-black text-[#001A33] uppercase italic tracking-tighter mt-1">
        Kategori <span className="text-rose-500">Kendala</span>
      </p>
    </div>
    <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center text-xs border border-slate-100 shadow-sm">📊</div>
  </div>

  {/* Chart Container */}
  <div className="h-[220px] w-full relative">
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Tooltip 
          contentStyle={{ 
            borderRadius: '20px', 
            border: '1px solid #f1f5f9', 
            fontSize: '10px', 
            fontWeight: '900',
            boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
            textTransform: 'uppercase',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            padding: '12px'
          }} 
        />
        
        <Pie 
          data={stats.chartKategori || []} 
          innerRadius={65} 
          outerRadius={85} 
          paddingAngle={6} 
          dataKey="value" 
          nameKey="name" 
          cursor="pointer"
          stroke="none"
          animationDuration={1500}
          animationEasing="ease-out"
        >
          {stats.chartKategori?.map((e: any, i: number) => (
            <Cell 
              key={i} 
              fill={['#001A33', '#E11D48', '#10B981', '#F59E0B', '#6366F1'][i % 5]} 
              onClick={() => handleShowKategoriDetail(e.name)} 
              className="hover:opacity-80 transition-all duration-300 outline-none" 
            />
          ))}
        </Pie>

        {/* DATA CENTER TEXT - PERBAIKAN: Mengambil totalTiket atau kalkulasi manual dari chartKategori */}
        <text x="50%" y="48%" textAnchor="middle" dominantBaseline="middle" className="fill-[#001A33] font-black text-[18px] tracking-tighter">
          {stats.totalTiket || (stats.chartKategori?.reduce((acc: number, curr: any) => acc + curr.value, 0)) || 0}
        </text>
        <text x="50%" y="58%" textAnchor="middle" dominantBaseline="middle" className="fill-slate-300 font-black text-[7px] uppercase tracking-[0.3em]">
          Total Kasus
        </text>
      </PieChart>
    </ResponsiveContainer>
  </div>

  {/* LEGEND SECTION */}
  <div className="mt-4 w-full grid grid-cols-1 gap-1">
    <p className="text-[7px] font-black text-slate-300 uppercase tracking-widest mb-2 ml-1">Distribution Details</p>
    
    {/* Preview 5 Kategori Teratas */}
    {stats.chartKategori?.slice(0, 5).map((cat: any, i: number) => (
      <div 
        key={i} 
        className="group flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all cursor-pointer" 
        onClick={() => handleShowKategoriDetail(cat.name)}
      >
        <div className="flex items-center gap-3">
          <div 
            className="w-1.5 h-3 rounded-full" 
            style={{backgroundColor: ['#001A33', '#E11D48', '#10B981', '#F59E0B', '#6366F1'][i % 5]}}
          ></div>
          <span className="text-[9px] font-black uppercase text-slate-500 group-hover:text-[#001A33] transition-colors">{cat.name}</span>
        </div>
        <div className="flex items-center gap-2">
           <span className="text-[10px] font-black text-[#001A33]">{cat.value}</span>
           <span className="text-[7px] font-bold text-slate-300 italic">Tiket</span>
        </div>
      </div>
    ))}
  </div>

  {/* Footer Info - PERBAIKAN: Diarahkan untuk menampilkan SEMUA kategori kendala via Modal */}
  <div className="w-full mt-4 pt-4 border-t border-slate-50 flex justify-center">
    <button 
      onClick={async () => {
        try {
          const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/tiket`);
          const allTiket = await res.json();
          setModalData(allTiket); // Menampilkan semua tanpa filter status 'Selesai'
          setShowModal(true);
        } catch (error) {
          alert("Gagal memuat log audit");
        }
      }}
      className="text-[8px] font-black text-slate-300 hover:text-rose-500 uppercase tracking-widest transition-colors flex items-center gap-2 group"
    >
      Lihat Semua Log Kendala <span className="group-hover:translate-x-1 transition-transform">→</span>
    </button>
  </div>
</div>
          </div>
        </div>

        {/* MODAL SYSTEM */}
        {showModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[99] flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-2xl max-h-[85vh] rounded-[40px] shadow-2xl overflow-hidden flex flex-col border border-slate-100 transition-all">
              <div className="p-8 border-b flex justify-between items-center bg-slate-50">
                <div>
                  <p className="text-[9px] font-black text-red-600 uppercase tracking-[0.2em] mb-1">Audit Log Data</p>
                  <h3 className="text-xl font-black text-[#001A33] tracking-tighter">
                    {modalData.length > 0 && (modalData[0] as any).tipe_perangkat ? `Kendala: ${(modalData[0] as any).tipe_perangkat}` : "Detail Monitoring Tiket"}
                  </h3>
                </div>
                <button onClick={() => setShowModal(false)} className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-900 font-black shadow-sm active:scale-90 transition-all">✕</button>
              </div>
              <div className="p-8 overflow-y-auto space-y-3 bg-white">
                {modalData.map((t: any) => (
                  <div key={t.id_tiket} className="p-5 border border-slate-100 rounded-[25px] flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-all group">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[8px] font-black px-2 py-0.5 bg-[#001A33] text-white rounded-md tracking-wider">#{t.id_tiket}</span>
                      </div>
                      <h4 className="text-sm font-black text-slate-900 truncate tracking-tight">{t.deskripsi_keluhan}</h4>
                    </div>
                    <button onClick={() => router.push(`/tiket/${t.id_tiket}`)} className="bg-[#001A33] text-white px-5 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest shadow-md hover:bg-[#800000] transition-all active:scale-95">Open Ticket</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}