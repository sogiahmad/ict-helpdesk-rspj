"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SearchAsetPage() {
  const router = useRouter();
  
  const [search, setSearch] = useState("");
  const [filterLokasi, setFilterLokasi] = useState(""); 
  const [filterUser, setFilterUser] = useState("");
  const [kepemilikan, setKepemilikan] = useState(""); // Pilihan user untuk validasi
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAssets = async () => {
    if (search.trim().length < 3 && filterLokasi.trim().length < 3 && filterUser.trim().length < 3) {
      setAssets([]);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/aset?search=${search || filterUser || filterLokasi}`);
      const data = await res.json();
      
      const filtered = data.filter((a: any) => {
        const namaPerangkat = (a.tipe_perangkat || a.nama_aset || "").toLowerCase();
        const lokasi = (a.lokasi_unit || "").toLowerCase();
        const userDB = (a.nama_user || "").toLowerCase();
        const id = a.id_aset ? a.id_aset.toString() : "";
        
        const qSearch = search.toLowerCase();
        const qLokasi = filterLokasi.toLowerCase();
        const qUser = filterUser.toLowerCase();

        const matchSearch = qSearch === "" || namaPerangkat.includes(qSearch) || id.includes(qSearch);
        const matchLokasi = qLokasi === "" || lokasi.includes(qLokasi);
        const matchUser = qUser === "" || userDB.includes(qUser);

        return matchSearch && matchLokasi && matchUser;
      });
      
      setAssets(filtered);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => { fetchAssets(); }, 500);
    return () => clearTimeout(delayDebounce);
  }, [search, filterLokasi, filterUser]);

  return (
    <main className="min-h-screen bg-[#F4F7FA] p- md:p- font-sans">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* HEADER */}
        <div className="bg-white p-6 rounded-[24px] shadow-sm border border-slate-100 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-black text-[#001A33] uppercase tracking-tighter">
              Verifikasi <span className="text-red-600">Aset Hardware</span>
            </h1>
            <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">Status Kepemilikan Wajib Sesuai Data Database untuk Membuka Tiket</p>
          </div>
        </div>

        {/* INPUT FILTERS */}
        <div className="bg-white p-7 rounded-[32px] shadow-xl shadow-slate-200/50 border border-white space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Nama Aset (A)</label>
              <input type="text" placeholder="Laptop..." className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-[11px] font-bold outline-none" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Ruangan (A)</label>
              <input type="text" placeholder="Nurse Station..." className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-[11px] font-bold outline-none" value={filterLokasi} onChange={(e) => setFilterLokasi(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-blue-600 uppercase tracking-widest ml-1">Nama User (B)</label>
              <input type="text" placeholder="veronica..." className="w-full p-4 bg-blue-50/30 border border-blue-100 rounded-2xl text-[11px] font-bold outline-none" value={filterUser} onChange={(e) => setFilterUser(e.target.value)} />
            </div>
          </div>

          <div className="border-t pt-5">
            <div className="space-y-1.5 max-w-sm">
              <label className="text-[9px] font-black text-red-600 uppercase tracking-widest ml-1 italic">Kunci: Pilih Status Sesuai Aset</label>
              <select 
                className="w-full p-4 bg-red-50/50 border border-red-200 rounded-2xl text-[11px] font-bold outline-none focus:border-red-600"
                value={kepemilikan}
                onChange={(e) => setKepemilikan(e.target.value)}
              >
                <option value="">-- Pilih Status Kepemilikan --</option>
                <option value="Milik RSPJ">Milik RSPJ (Internal)</option>
                <option value="Pinjaman">Pinjaman / Vendor (External)</option>
              </select>
            </div>
          </div>
        </div>

        {/* RESULTS SECTION */}
        <div className="space-y-4">
          {assets.map((asset: any) => {
            // VALIDASI UTAMA: Pilihan User HARUS SAMA dengan Database
            const isMatch = kepemilikan === asset.kepemilikan;
            
            return (
              <div 
                key={asset.id_aset} 
                className={`p-6 rounded-[32px] border transition-all flex flex-col md:flex-row justify-between items-center gap-6 ${isMatch ? 'bg-white border-slate-100 shadow-xl' : 'bg-slate-50 border-dashed opacity-60 grayscale'}`}
              >
                <div className="flex items-center gap-6 w-full">
                  {/* ID ASET - DIGEDEKAN */}
                  <div className="bg-[#001A33] text-white w-20 h-20 rounded-3xl flex flex-col items-center justify-center shrink-0 shadow-2xl">
                    <span className="text-[8px] font-black opacity-50 uppercase tracking-widest">ID</span>
                    <span className="text-xl font-black">{asset.id_aset}</span>
                  </div>
                  
                  <div className="space-y-2 w-full">
                    {/* NAMA ASET - BOLD & GEDE */}
                    <h2 className="text-xl font-black text-[#001A33] uppercase tracking-tighter leading-none">
                      {asset.tipe_perangkat || asset.nama_aset}
                    </h2>
                    
                    <div className="flex flex-wrap gap-3">
                      {/* RUANGAN - BOLD & MERAH */}
                      <span className="text-[10px] bg-red-100 text-red-700 px-3 py-1 rounded-full font-black uppercase tracking-wider border border-red-200">
                        📍 {asset.lokasi_unit || "UNIT KERJA"}
                      </span>
                      {/* USER - BLUE */}
                      <span className="text-[10px] bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-black uppercase tracking-wider border border-blue-200">
                        👤 {asset.nama_user || "PUBLIC USER"}
                      </span>
                      {/* STATUS DB - YELLOW/ORANGE */}
                      <span className={`text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-wider border ${asset.kepemilikan === 'Milik RSPJ' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-orange-100 text-orange-700 border-orange-200'}`}>
                        🏷️ {asset.kepemilikan}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-2 w-full md:w-auto">
                   <button
                    disabled={!isMatch}
                    onClick={() => router.push(`/lapor?id=${asset.id_aset}&nama=${asset.tipe_perangkat || asset.nama_aset}&kategori=Hardware&pemilik=${asset.nama_user}&status=${asset.kepemilikan}`)}
                    className={`w-full md:w-auto px-10 py-4 rounded-2xl text-[12px] font-black uppercase tracking-[0.2em] transition-all ${isMatch ? "bg-red-600 text-white hover:bg-black shadow-lg hover:-translate-y-1" : "bg-slate-300 text-slate-500 cursor-not-allowed"}`}
                  >
                    {isMatch ? "BUKA TIKET" : "STATUS SALAH"}
                  </button>
                  {!isMatch && kepemilikan !== "" && (
                    <p className="text-[8px] font-black text-red-500 uppercase tracking-widest text-center animate-pulse">Pilihan status tidak sesuai data aset!</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}