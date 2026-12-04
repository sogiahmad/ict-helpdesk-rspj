"use client";
import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";

export default function InventarisSparepart() {
  const [parts, setParts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const router = useRouter();

  // --- 1. STATE UNTUK MODAL REGISTRASI (DIPINDAH KE ATAS) ---
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    nama_barang: "", 
    kategori: "Peripheral", 
    stok: 0, 
    satuan: "Pcs", 
    min_stok: 5, 
    lokasi_rak: "Gudang ICT"
  });

  // --- 2. REFRESH DATA FUNCTION ---
  const fetchParts = useCallback(() => {
    setLoading(true);
    fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/spareparts`)
      .then(res => res.json())
      .then(data => {
        setParts(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // --- 3. FUNGSI SIMPAN BARANG BARU ---
  const handleSaveNewItem = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/spareparts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        alert("✅ Barang Berhasil Terdaftar!");
        setShowModal(false);
        setFormData({ nama_barang: "", kategori: "Peripheral", stok: 0, satuan: "Pcs", min_stok: 5, lokasi_rak: "Gudang ICT" });
        fetchParts(); 
      }
    } catch (err) { alert("Gagal simpan data"); }
  };

  // --- 4. QUICK UPDATE STOCK LOGIC ---
  const updateStok = async (id: number, currentStok: number, delta: number) => {
    const newStok = currentStok + delta;
    if (newStok < 0) return; 

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/spareparts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stok: newStok }),
      });
      if (res.ok) fetchParts(); 
    } catch (err) { alert("Koneksi ke server gagal"); }
  };

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (user.peran !== "Admin" && user.peran !== "Teknisi") {
      alert("Akses Ditolak!");
      router.push("/");
      return;
    }
    fetchParts();
  }, [router, fetchParts]);

  const filteredParts = parts.filter(p => 
    p.nama_barang.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.kategori.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id: number, nama: string) => {
  // Konfirmasi keamanan standar industri
  if (confirm(`⚠️ Hapus permanently: "${nama}"? Data tidak bisa dikembalikan.`)) {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/spareparts/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        alert("🗑️ Barang telah dihapus.");
        fetchParts(); // Refresh list otomatis
      }
    } catch (err) {
      alert("Gagal menghapus barang.");
    }
  }
};

  

  return (
    <main className="p-2 md:p-3 bg-[#F1F5F9] min-h-screen font-sans selection:bg-emerald-600 selection:text-white">
      <div className="max-w-[1600px] mx-auto space-y-2.5">
        
{/* 1. CYBER HEADER - SOLID LOGISTICS STYLE */}
<div className="bg-white text-[#001A33] rounded-[24px] p-4 md:p-5 flex flex-col md:flex-row justify-between items-center gap-6 shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-slate-100 border-b-4 border-emerald-500">
  
  {/* LEFT SIDE: LOGO & TITLE */}
  <div className="flex items-center gap-4">
    <div className="w-14 h-14 bg-emerald-500 rounded-[20px] flex items-center justify-center shadow-lg shadow-emerald-500/20">
      <span className="text-2xl">📦</span>
    </div>
    <div className="space-y-1">
      <div className="flex items-center gap-2">
        <span className="w-6 h-1 bg-[#001A33] rounded-full"></span>
        <span className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400">
          Warehouse Management
        </span>
      </div>
      <h1 className="text-2xl font-black uppercase text-[#001A33] tracking-tighter leading-none">
        Sparepart <span className="text-emerald-500">Inventory</span>
      </h1>
      <p className="text-[8px] font-black opacity-30 uppercase tracking-[0.4em]">Real-time Logistics Monitoring • RSPJ</p>
    </div>
  </div>

  {/* RIGHT SIDE: CONTROLS */}
  <div className="flex flex-col md:flex-row items-center gap-3 w-full md:w-auto">
    {/* SEARCH INPUT: Compact & High Contrast */}
    <div className="relative w-full md:w-72 group">
      <input 
        type="text" 
        placeholder="Cari part atau kategori..."
        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-[10px] font-black uppercase tracking-tight text-slate-700 placeholder:text-slate-300 outline-none focus:bg-white focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500 transition-all shadow-inner"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 opacity-30 text-xs">🔍</span>
    </div>

    {/* ACTION BUTTONS */}
    <div className="flex items-center gap-2 w-full md:w-auto">
      <button 
        onClick={() => setShowModal(true)} 
        className="flex-1 md:flex-none bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all shadow-lg shadow-emerald-500/20 active:scale-95"
      >
        ➕ Add New Item
      </button>
      
      <button 
        onClick={() => router.push("/")} 
        className="flex-1 md:flex-none bg-white text-[#001A33] px-5 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95 whitespace-nowrap border border-slate-200 shadow-sm"
      >
        Dashboard Aset
      </button>
    </div>
  </div>
</div>

        {/* 2. LOGISTICS MATRIX GRID */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="grid grid-cols-12 gap-2 p-2.5 bg-slate-50 border-b border-slate-200 text-[7px] font-black text-slate-400 uppercase tracking-widest">
            <div className="col-span-4 px-2">Description & Reference</div>
            <div className="col-span-2">Classification</div>
            <div className="col-span-3 text-center">Stock Control</div>
            <div className="col-span-1 text-center">Unit</div>
            <div className="col-span-2 text-right px-4">Warehouse Zone</div>
          </div>

          <div className="divide-y divide-slate-100">
            {loading ? (
              <div className="p-10 text-center animate-pulse text-[9px] font-black text-slate-300 uppercase tracking-[0.5em]">Syncing Logistics Database...</div>
            ) : filteredParts.map((p) => (
              <div key={p.id_part} className="grid grid-cols-12 gap-2 p-2 items-center hover:bg-emerald-50/30 transition-all group border-l-4 border-transparent hover:border-emerald-500">
                
                {/* ITEM INFO */}
                <div className="col-span-4 px-2">
                  <p className="text-[11px] font-black text-slate-900 uppercase truncate leading-none mb-1">{p.nama_barang}</p>
                  <p className="font-mono text-[8px] font-bold text-slate-400">REF: #SP-{p.id_part}</p>
                </div>

                {/* CATEGORY */}
                <div className="col-span-2">
                  <span className="text-[8px] font-black text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md uppercase tracking-tighter">
                    {p.kategori}
                  </span>
                </div>

                {/* STOCK CONTROL - INTERAKTIF */}
                <div className="col-span-3 flex justify-center items-center gap-3">
                  <button 
                    onClick={() => updateStok(p.id_part, p.stok, -1)}
                    className="w-6 h-6 flex items-center justify-center bg-white border border-slate-200 rounded-md text-slate-400 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all font-black"
                  >
                    -
                  </button>
                  <div className={`min-w-[50px] text-center py-1 rounded-lg border-2 font-black text-[10px] ${
                    p.stok <= p.min_stok 
                    ? 'bg-red-50 text-red-600 border-red-200 animate-pulse' 
                    : 'bg-white text-slate-900 border-slate-100'
                  }`}>
                    {p.stok}
                  </div>
                  <button 
                    onClick={() => updateStok(p.id_part, p.stok, 1)}
                    className="w-6 h-6 flex items-center justify-center bg-white border border-slate-200 rounded-md text-slate-400 hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-200 transition-all font-black"
                  >
                    +
                  </button>
                </div>

                {/* UNIT */}
                <div className="col-span-1 text-center">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{p.satuan}</p>
                </div>

                {/* STORAGE LOC */}
                <div className="col-span-2 text-right px-4">
                  <p className="text-[9px] font-black text-slate-700 uppercase leading-none">{p.lokasi_rak}</p>
                  <p className="text-[7px] font-bold text-slate-300 uppercase mt-1">Updated {new Date(p.tanggal_update).toLocaleDateString('id-ID')}</p>
                </div>

                {/* Tombol Delete yang muncul pas di-hover */}
        <button 
          onClick={() => handleDelete(p.id_part, p.nama_barang)}
          className="w-7 h-7 flex items-center justify-center rounded-lg bg-slate-50 text-slate-400 hover:bg-red-600 hover:text-white transition-all opacity-0 group-hover:opacity-100 shadow-sm border border-slate-100"
          title="Delete Item"
        >
          <span className="text-[10px]">🗑️</span>
        </button>

              </div>
            ))}
          </div>
        </div>

       {/* 3. REFINED STATUS BAR - LIGHT TECH STYLE */}
<div className="bg-white/80 backdrop-blur-md text-slate-900 p-3 px-6 rounded-2xl flex justify-between items-center shadow-xl shadow-emerald-900/5 border border-slate-100">
   <div className="flex gap-6">
     <div className="flex flex-col">
       <span className="text-[7px] font-black text-slate-400 uppercase tracking-[0.2em]">SKU Capacity</span>
       <span className="text-[10px] font-black text-slate-700">{parts.length} Items</span>
     </div>
     <div className="flex flex-col border-l border-slate-100 pl-6">
       <span className="text-[7px] font-black text-slate-400 uppercase tracking-[0.2em]">Stock Alert</span>
       <span className="text-[10px] font-black text-red-500">
         {parts.filter(x => x.stok <= x.min_stok).length} Low
       </span>
     </div>
   </div>
   
   <div className="flex items-center gap-3 bg-emerald-50 px-4 py-1.5 rounded-full border border-emerald-100">
     <span className="relative flex h-2 w-2">
       <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
       <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
     </span>
     <p className="text-[8px] font-black text-emerald-700 uppercase tracking-widest">
       Warehouse Sync Active
     </p>
   </div>
</div>

        {/* MODAL POP-UP UNTUK REGISTRASI BARANG - REFINED EMERALD STYLE */}
{showModal && (
  <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-50 flex items-center justify-center p-4">
    <div className="bg-white rounded-[32px] shadow-2xl w-full max-w-sm overflow-hidden border border-white animate-in fade-in zoom-in duration-200">
      
      {/* HEADER MODAL: Menggunakan skema Emerald */}
      <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 p-6 text-white flex justify-between items-center">
        <div>
          <h2 className="text-sm font-black uppercase tracking-tighter italic">Register <span className="text-emerald-100">New Item</span></h2>
          <p className="text-[7px] font-bold opacity-70 uppercase tracking-widest mt-0.5">Warehouse Entry System • RSPJ</p>
        </div>
        <button 
          onClick={() => setShowModal(false)} 
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/20 transition-all font-bold text-lg"
        >
          ×
        </button>
      </div>

      <form onSubmit={handleSaveNewItem} className="p-6 space-y-4">
        {/* Item Description */}
        <div className="space-y-1.5">
          <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Item Description</label>
          <input 
            required 
            className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl text-[11px] font-bold outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all" 
            placeholder="e.g. Keyboard HP Probook"
            value={formData.nama_barang} 
            onChange={e => setFormData({...formData, nama_barang: e.target.value})} 
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Category */}
          <div className="space-y-1.5">
            <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Category</label>
            <select 
              className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl text-[10px] font-bold outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all appearance-none cursor-pointer" 
              value={formData.kategori} 
              onChange={e => setFormData({...formData, kategori: e.target.value})}
            >
              <option value="Peripheral">Peripheral</option>
              <option value="Storage">Storage</option>
              <option value="Network">Network</option>
              <option value="Internal Device">Internal Device</option>
            </select>
          </div>

          {/* Initial Stock */}
          <div className="space-y-1.5">
            <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Initial Stock</label>
            <input 
              type="number" 
              className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl text-[11px] font-bold outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all" 
              value={formData.stok} 
              onChange={e => setFormData({...formData, stok: parseInt(e.target.value) || 0})} 
            />
          </div>
        </div>

        {/* Warehouse Zone */}
        <div className="space-y-1.5">
          <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Warehouse Zone</label>
          <input 
            className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl text-[11px] font-bold outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all" 
            placeholder="e.g. RAK-A3"
            value={formData.lokasi_rak} 
            onChange={e => setFormData({...formData, lokasi_rak: e.target.value})} 
          />
        </div>
        
        {/* Submit Button: Dari Navy ke Emerald */}
        <button 
          type="submit" 
          className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-emerald-500/20 active:scale-95 mt-4 transition-all"
        >
          Confirm Entry
        </button>
      </form>
    </div>
  </div>
)}

      </div>
    </main>
  );
}