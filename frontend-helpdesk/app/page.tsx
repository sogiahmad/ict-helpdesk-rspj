"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DaftarAset() {
  const [aset, setAset] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState<string | null>(null);
  const router = useRouter();
  const [filterKategori, setFilterKategori] = useState("Semua");

  useEffect(() => {
  const savedUser = localStorage.getItem("user");
  if (savedUser) {
    try {
      const user = JSON.parse(savedUser);
      
     
      
      setUserRole(user.peran);
    } catch (e) {
      console.error("Gagal parse data user");
    }
  } else {
    // Jika tidak ada user di localStorage, tendang ke login[cite: 7]
    router.push("/login");
    return;
  }

  // 2. FETCH DATA: Hanya dijalankan jika user adalah Admin atau Teknisi[cite: 6]
  fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/aset`)
    .then((res) => res.json())
    .then((data) => {
      setAset(Array.isArray(data) ? data : []);
      setLoading(false);
    })
    .catch((err) => {
      console.error("Gagal ambil data:", err);
      setLoading(false);
    });
}, [router]); // Tambahkan router ke dependency array[cite: 6]

  const asetDifilter = aset.filter((item) => {
  const searchLower = searchTerm.toLowerCase();
  
  // Filter Kategori (Internal/External)
  const matchesCategory = 
    filterKategori === "Semua" || 
    (filterKategori === "Internal" && item.kepemilikan === "Milik RSPJ") ||
    (filterKategori === "External" && item.kepemilikan === "Pinjaman");

  // Filter Search
  const matchesSearch = 
    item.serial_number?.toLowerCase().includes(searchLower) ||
    item.nama_user?.toLowerCase().includes(searchLower) ||
    item.tipe_perangkat?.toLowerCase().includes(searchLower) ||
    item.lokasi_unit?.toLowerCase().includes(searchLower);

  return matchesCategory && matchesSearch;
});

  return (
    <main className="p- md:p- bg-[#F4F7FA] min-h-screen font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
       {/* --- HEADER SECTION: IHC CORPORATE STYLE (REFINED) --- */}
<div className="bg-white/90 backdrop-blur-xl p-7 rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/50 flex flex-col md:flex-row justify-between items-center gap-6 transition-all">
  <div className="flex items-center gap-6">
    {/* Slot Logo RSPJ - Clean & Bordered */}
    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center p-2 border border-slate-100 shadow-sm">
       <img src="/Logo.png" alt="Logo RSPJ" className="w-full h-auto object-contain" />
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

  {/* SEARCH BOX: CLEAN & MINIMALIST */}
  <div className="relative w-full md:w-96 group">
    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#B91C1C] transition-colors">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    </div>
    <input 
      type="text" 
      placeholder="CARI SERIAL NUMBER / NAMA USER..." 
      className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-[11px] font-black text-slate-700 uppercase tracking-widest focus:ring-8 focus:ring-[#001A33]/5 focus:border-[#001A33] focus:bg-white outline-none transition-all placeholder:text-slate-300 placeholder:font-bold"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  </div>
</div>

      {/* CONTAINER STRATEGIS: SEJAJAR HORIZONTAL */}
<div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
  
  {/* SISI KIRI: FILTER TABS - SOLID VENDOR STYLE */}
  <div className="flex bg-white/80 backdrop-blur-md p-1.5 rounded-[22px] w-fit border border-slate-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
    {[
      { id: "Semua", label: "Semua Aset" },
      { id: "Internal", label: "Milik RSPJ" },
      { id: "External", label: "Pinjaman" },
    ].map((tab) => (
      <button
        key={tab.id}
        onClick={() => setFilterKategori(tab.id)}
        className={`flex items-center gap-2 px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.15em] transition-all duration-500 ${
          filterKategori === tab.id
            ? "bg-[#001A33] text-white shadow-xl shadow-blue-900/20 scale-[1.02]"
            : "text-slate-400 hover:text-[#001A33] hover:bg-slate-50"
        }`}
      >
        {tab.label}
      </button>
    ))}
  </div>

   {/* SISI KANAN: TOMBOL REQUEST SOFTWARE */}
  <button 
   onClick={() => router.push('/lapor?kategori=Software&nama=Request%20Software%20/%20Data')} 
  className="flex items-center gap-3 bg-blue-600 hover:bg-[#001A33] text-white px-8 py-4 rounded-2xl shadow-lg shadow-red-900/20 transition-all active:scale-95 group"
>
   
    <div className="text-left">
      <p className="text-[10px] font-black uppercase tracking-widest leading-none">Request Software</p>
      <p className="text-[8px] font-medium opacity-120 uppercase mt-1">Buka Tiket Helpdesk</p>
    </div>
  </button>

</div>

{/* GRID KARTU ASET - 5 COLUMN COMPACT */}
<div className="w-full">
  {asetDifilter.length > 0 ? (
    /* Grid dikunci ke 5 kolom untuk layar besar (lg) */
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
      {asetDifilter.map((item) => (
        <div 
          key={item.id_aset} 
          onClick={() => router.push(`/${item.id_aset}`)}
          /* Padding padat p-3.5 dengan border-slate-100 agar clean */
          className="bg-white p-3.5 rounded-[22px] border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all group flex flex-col justify-between h-full relative overflow-hidden cursor-pointer"
        >
          {/* Status Bar Tipis - Maroon/Emerald */}
          <div className={`absolute top-0 left-0 w-full h-1 ${item.status_kondisi === 'Baik' ? 'bg-[#10B981]' : 'bg-[#B91C1C]'}`}></div>
          
          <div>
            <div className="flex justify-between items-center mb-2.5">
              <span className={`text-[7px] font-black px-1.5 py-0.5 rounded-md border uppercase tracking-widest ${
                item.kepemilikan === 'Milik RSPJ' 
                ? 'bg-slate-50 text-[#001A33] border-slate-100' 
                : 'bg-amber-50 text-amber-700 border-amber-100'
              }`}>
                {item.kepemilikan === 'Milik RSPJ' ? 'Internal' : 'External'}
              </span>
              <div className={`w-2 h-2 rounded-full ${item.status_kondisi === 'Baik' ? 'bg-[#10B981]' : 'bg-[#B91C1C]'}`}></div>
            </div>

            <h3 className="text-[10px] font-black text-[#001A33] leading-tight group-hover:text-[#B91C1C] transition-colors line-clamp-2 mb-2.5 uppercase tracking-tighter">
              {item.tipe_perangkat}
            </h3>
            
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-[9px] grayscale opacity-50">📍</span>
                <p className="text-[8px] font-black text-slate-400 uppercase truncate tracking-tighter">
                  {item.lokasi_unit || 'UNIT NOT SET'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[9px] grayscale opacity-50">👤</span>
                <p className="text-[8px] font-black text-slate-400 uppercase truncate tracking-tighter">
                  {item.nama_user || 'PUBLIC'}
                </p>
              </div>
            </div>
          </div>

          {/* Action Footer Rapi */}
          <div className="mt-4 pt-3 border-t border-slate-50 flex gap-1.5">
            <button 
              onClick={(e) => {
                e.stopPropagation(); 
                router.push(`/lapor?id=${item.id_aset}&nama=${item.tipe_perangkat}`);
              }}
              className="flex-1 bg-[#001A33] hover:bg-[#B91C1C] text-white text-[7px] py-2.5 rounded-lg font-black uppercase tracking-[0.2em] transition-all shadow-sm active:scale-95"
            >
              Tiket
            </button>
            
            {(userRole === "Admin" || userRole === "Teknisi") && (
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  router.push(`/edit/${item.id_aset}`);
                }}
                className="px-2.5 bg-slate-50 hover:bg-[#001A33] text-slate-300 hover:text-white rounded-lg border border-slate-100 transition-all flex items-center justify-center"
              >
                <span className="text-[10px]">✏️</span>
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  ) : (
    /* Empty State */
    <div className="w-full py-24 flex flex-col items-center justify-center bg-white rounded-[32px] border border-slate-100 shadow-sm">
      <p className="text-[11px] font-black text-[#001A33] uppercase tracking-[0.4em]">Intelligence Not Found</p>
    </div>
  )}
</div>

        {/* --- FOOTER: OFFICIAL SYSTEM STATUS --- */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 px-4 py-6 border-t border-slate-200">
          <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">
            Database: <span className="text-[#003366] font-black">{asetDifilter.length} Unit Intelligence</span>
          </p>
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest">IHC Network Secure</p>
             </div>
             <p className="text-[8px] font-bold text-slate-300 uppercase tracking-widest">© 2026 RS Pertamina Jaya</p>
          </div>
        </div>
      </div>
    </main>
  );
}