"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

export default function EditAset() {
  const { id } = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    kepemilikan: "",
    nama_user: "",
    tipe_perangkat: "",
    serial_number: "",
    status_kondisi: "",
    lokasi_unit: ""
  });

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/aset/${id}`)
      .then((res) => res.json())
      .then((data) => {
        const result = Array.isArray(data) ? data[0] : data;
        setFormData({
          kepemilikan: result.kepemilikan || "",
          nama_user: result.nama_user || "",
          tipe_perangkat: result.tipe_perangkat || "",
          serial_number: result.serial_number || "",
          status_kondisi: result.status_kondisi || "",
          lokasi_unit: result.lokasi_unit || ""
        });
        setLoading(false);
      })
      .catch((err) => {
        console.error("Gagal load data:", err);
        setLoading(false);
      });
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/aset/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        alert("✅ Database Berhasil Diperbarui!");
        router.push("/");
      }
    } catch (err) {
      alert("❌ Gagal update data!");
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen bg-[#F4F7FA] font-sans p-6 text-[#003366] font-black uppercase text-[10px] tracking-[0.3em] animate-pulse">
      Syncing IHC Database...
    </div>
  );

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#F4F7FA] font-sans p-4">
      <div className="w-full max-w-[500px] bg-white rounded-[32px] shadow-[0_20px_50px_-12px_rgba(0,51,102,0.08)] p-8 border border-white">
        
        {/* HEADER - Dibuat lebih ramping */}
        <div className="flex items-center gap-4 mb-6 pb-5 border-b border-slate-50">
           <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center p-2">
              <img src="/Logo.png" alt="Logo" className="w-full h-auto object-contain" />
           </div>
           <div>
              <h1 className="text-lg font-black text-[#003366] tracking-tighter uppercase leading-none">
                Update <span className="text-[#B91C1C]">Data Aset</span>
              </h1>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">
                System Record <span className="text-[#B91C1C]">#{id}</span>
              </p>
           </div>
        </div>

        <form onSubmit={handleUpdate} className="space-y-4">
          
          <div className="grid grid-cols-2 gap-4">
            {/* KEPEMILIKAN */}
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Kepemilikan</label>
              <select
                name="kepemilikan"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-[11px] font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-100 outline-none transition-all cursor-pointer appearance-none"
                value={formData.kepemilikan}
                onChange={handleChange}
              >
                <option value="Milik RSPJ">Milik RSPJ</option>
                <option value="Pinjaman">Pinjaman / Vendor</option>
              </select>
            </div>

            {/* KONDISI */}
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Kondisi</label>
              <select
                name="status_kondisi"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-[11px] font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-100 outline-none transition-all cursor-pointer appearance-none"
                value={formData.status_kondisi}
                onChange={handleChange}
              >
                <option value="Baik">🟢 BAIK</option>
                <option value="Bermasalah">🟡 BERMASALAH</option>
                <option value="Rusak">🔴 RUSAK</option>
                <option value="Sedang Diservis">🔵 SERVIS</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* USER */}
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">User</label>
              <input
                type="text"
                name="nama_user"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-[11px] font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-100 outline-none"
                value={formData.nama_user}
                onChange={handleChange}
              />
            </div>
            {/* TIPE */}
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Aset</label>
              <input
                type="text"
                name="tipe_perangkat"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-[11px] font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-100 outline-none"
                value={formData.tipe_perangkat}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* SERIAL ID */}
          <div className="space-y-1.5">
            <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Serial Number (SN)</label>
            <input
              type="text"
              name="serial_number"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[11px] font-bold text-[#003366] focus:bg-white focus:ring-2 focus:ring-blue-100 outline-none"
              value={formData.serial_number}
              onChange={handleChange}
            />
          </div>

          {/* LOKASI */}
          <div className="space-y-1.5">
            <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Lokasi Unit</label>
            <input
              type="text"
              name="lokasi_unit"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-[11px] font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-100 outline-none"
              value={formData.lokasi_unit}
              onChange={handleChange}
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-[#003366] hover:bg-[#B91C1C] text-white font-black py-4 rounded-xl text-[10px] uppercase tracking-[0.2em] shadow-lg shadow-blue-900/10 mt-2 transition-all active:scale-95"
          >
            Update Database Aset
          </button>
        </form>

        <div className="mt-6 flex flex-col items-center gap-4">
           <button onClick={() => router.back()} className="text-[#B91C1C] text-[10px] font-black hover:underline uppercase tracking-widest">
               Batal & Kembali
           </button>
           <p className="text-[8px] font-bold text-slate-300 uppercase tracking-[0.3em] text-center leading-relaxed">
            © 2026 ICT RSPJ • SECURITY AUDIT SYSTEM
          </p>
        </div>
      </div>
    </div>
  );
}