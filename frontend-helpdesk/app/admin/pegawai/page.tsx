"use client";
import { useEffect, useState } from "react";

export default function ManajemenPegawai() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRole, setFilterRole] = useState("All");

  const fetchUsers = () => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/users`)
      .then(res => res.json())
      .then(data => {
        setUsers(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => { fetchUsers(); }, []);

  const filteredUsers = users.filter(u => {
    const matchesSearch = u.nama_lengkap.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          u.nip.includes(searchQuery);
    const matchesRole = filterRole === "All" || u.peran === filterRole;
    return matchesSearch && matchesRole;
  });

  const handleReset = async (nip: string) => {
    if (!confirm(`Security Protocol: Reset credentials for NIP ${nip}?`)) return;
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}/api/admin/reset-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nip_target: nip }),
    });
    if (res.ok) alert("Security Update: Credentials reverted to default system state.");
  };

  return (
    <div className="py-1 px-3 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <div className="max-w-7xl mx-auto space-y-8">
        
      {/* HEADER SECTION - SOLID ENTERPRISE STYLE */}
<div className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-2 mb-6">
  <div>
    <div className="flex items-center gap-3 mb-2.5">
      {/* Badge Admin Console - Maroon */}
      <span className="px-3 py-1 bg-[#B91C1C] text-white text-[9px] font-black uppercase tracking-[0.2em] rounded-md shadow-sm shadow-red-900/10">
        Admin Console
      </span>
      <span className="w-1.5 h-1.5 rounded-full bg-slate-200"></span>
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Identity Security</p>
    </div>
    
    <div className="flex items-center gap-4">
      {/* Aksentuasi Bar Horizontal */}
      <div className="hidden md:block w-1.5 h-10 bg-[#B91C1C] rounded-full"></div>
      <h1 className="text-3xl md:text-4xl font-black text-[#001A33] tracking-tighter uppercase leading-none">
        User <span className="text-[#B91C1C]">Management</span>
      </h1>
    </div>
  </div>
  
  {/* ACTIVE ACCOUNTS CARD - COMPACT */}
  <div className="bg-white px-5 py-3 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-slate-100 flex items-center gap-4 group hover:border-[#B91C1C] transition-all">
    <div className="text-right">
      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">Active Accounts</span>
      <div className="flex items-center justify-end gap-2 leading-none">
        <span className="text-2xl font-black text-[#001A33] leading-none">
          {users.length}
        </span>
        <span className="text-[8px] font-black text-slate-300 uppercase">Pegawai</span>
      </div>
    </div>
  </div>
</div>

        {/* SEARCH & FILTER AREA - CLEAN MINIMALIST */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white/50 backdrop-blur-sm p-2 rounded-[24px] border border-white/80 shadow-sm">
          <div className="relative w-full md:w-96 group">
            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-red-600 transition-colors">🔍</span>
            <input 
              type="text" 
              placeholder="Search by name or employee ID..."
              className="w-full pl-12 pr-6 py-4 bg-white border-none rounded-[20px] text-[12px] font-bold outline-none ring-1 ring-slate-100 focus:ring-2 focus:ring-red-600/20 transition-all shadow-inner"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex gap-2 p-1 bg-slate-100 rounded-[18px]">
            {['All', 'Admin', 'Teknisi', 'Staf'].map((role) => (
              <button
                key={role}
                onClick={() => setFilterRole(role)}
                className={`px-6 py-2.5 rounded-[14px] text-[10px] font-black uppercase tracking-widest transition-all ${
                  filterRole === role 
                  ? 'bg-white text-[#001A33] shadow-sm' 
                  : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        {/* TABLE SECTION - SOLID ENTERPRISE DATA GRID */}
<div className="bg-white rounded-[28px] shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-slate-100 overflow-hidden transition-all">
  <table className="w-full text-left border-collapse">
    <thead>
      <tr className="bg-slate-50/50 border-b border-slate-100">
        <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-[0.25em]">Profil Pegawai</th>
        <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-[0.25em]">Level Akses</th>
        <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-[0.25em] text-right">Prosedur Keamanan</th>
      </tr>
    </thead>
    <tbody className="divide-y divide-slate-50">
      {loading ? (
        <tr>
          <td colSpan={3} className="p-20 text-center text-[10px] font-black text-slate-300 uppercase tracking-[0.4em] animate-pulse">
            Sinkronisasi Database Pegawai...
          </td>
        </tr>
      ) : filteredUsers.length === 0 ? (
        <tr>
          <td colSpan={3} className="p-20 text-center">
            <div className="text-4xl mb-3 grayscale opacity-10">📂</div>
            <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Data Tidak Ditemukan</p>
          </td>
        </tr>
      ) : (
        filteredUsers.map((u) => (
          <tr key={u.nip} className="group hover:bg-slate-50/50 transition-all duration-200">
            <td className="px-6 py-3.5">
              <div className="flex items-center gap-4">
                {/* Avatar - Solid Style */}
                <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center font-black text-slate-400 group-hover:bg-[#001A33] group-hover:text-white transition-all duration-300">
                  {u.nama_lengkap.charAt(0)}
                </div>
                <div>
                  <p className="text-[12px] font-black text-[#001A33] uppercase tracking-tight leading-none mb-1 group-hover:text-[#B91C1C] transition-colors">
                    {u.nama_lengkap}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">ID:</span>
                    <p className="text-[10px] font-black text-slate-400 tracking-tight">{u.nip}</p>
                  </div>
                </div>
              </div>
            </td>
            <td className="px-6 py-3.5">
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all ${
                u.peran === 'Admin' ? 'bg-red-50 text-[#B91C1C] border-red-100 shadow-sm shadow-red-900/5' : 
                u.peran === 'Teknisi' ? 'bg-blue-50 text-blue-700 border-blue-100' : 
                'bg-emerald-50 text-emerald-700 border-emerald-100'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${
                  u.peran === 'Admin' ? 'bg-[#B91C1C]' : u.peran === 'Teknisi' ? 'bg-blue-500' : 'bg-[#10B981]'
                }`} />
                <span className="text-[8px] font-black uppercase tracking-widest">{u.peran}</span>
              </div>
            </td>
            <td className="px-6 py-3.5 text-right">
              <button 
                onClick={() => handleReset(u.nip)} 
                className="opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 bg-[#001A33] text-white px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-[#B91C1C] transition-all shadow-md shadow-blue-900/10 active:scale-95"
              >
                Reset Password
              </button>
            </td>
          </tr>
        ))
      )}
    </tbody>
  </table>
</div>

        {/* SECURITY PROTOCOL FOOTER - SOLID AUDIT STYLE */}
<div className="relative overflow-hidden bg-slate-50 border border-slate-100 rounded-[28px] p-5 shadow-sm">
  {/* Watermark Background - No Italic */}
  <div className="absolute right-[-10px] top-[-10px] text-7xl opacity-[0.03] select-none uppercase font-black tracking-tighter">
    Security
  </div>
  
  <div className="flex flex-col gap-3 relative z-10">
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-100 text-lg">
        🛡️
      </div>
      <div className="space-y-0.5">
        <p className="text-[11px] font-black text-[#001A33] uppercase tracking-tighter">
          System Protocol:
        </p>
        <p className="text-[10px] font-black text-slate-500 leading-relaxed uppercase">
          Operational reset will revert user credentials to encrypted default state:
          <code className="mx-2 bg-white px-2 py-0.5 rounded-md border border-slate-200 font-black text-[#B91C1C] shadow-sm tracking-widest">
            RSPJ123
          </code>
        </p>
      </div>
    </div>
    
    <div className="ml-14 border-l-2 border-slate-200 pl-4 py-1">
      <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2 leading-tight">
        <span className="w-1.5 h-1.5 rounded-full bg-[#B91C1C]" />
        Mandatory action: Instruct user to finalize profile security via "Account Settings" immediately after recovery.
      </p>
    </div>
  </div>
</div>

      </div>
    </div>
  );
}