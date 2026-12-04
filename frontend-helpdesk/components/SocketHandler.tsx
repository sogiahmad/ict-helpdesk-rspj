"use client";
import { useEffect } from 'react';
import { io } from 'socket.io-client';
import { toast } from 'sonner';

export default function SocketHandler() {
  useEffect(() => {
    // 1. Ambil data user dari localStorage agar server tahu siapa yang login
    const savedUser = localStorage.getItem("user");
    const user = savedUser ? JSON.parse(savedUser) : null;

    const socket = io(`${process.env.NEXT_PUBLIC_API_URL || "https://backend-helpdesk-rspj.vercel.app"}`, {
      transports: ['websocket'],
      withCredentials: true
    });

    socket.on('connect', () => {
      console.log("✅ Terhubung ke Server");
      
      // 2. USER LAPOR DIRI: Masuk ke kamar pribadi berdasarkan ID
      if (user && user.id_pengguna) {
        socket.emit('join_room', user.id_pengguna);
        console.log(`🏠 Masuk ke Kamar User ID: ${user.id_pengguna}`);
      }
    });

    // --- FITUR UNTUK ADMIN: NOTIFIKASI TIKET BARU ---
    socket.on('notif_tiket_baru', (data: any) => {
      // Filter agar notifikasi tiket baru hanya muncul di layar Admin/Teknisi
      if (user?.peran === "Admin" || user?.peran === "Teknisi") {
        toast.error('🎫 Tiket Baru Masuk', {
          description: data.pesan,
          style: { 
            background: '#fef2f2', 
            border: '1px solid #fee2e2', 
            color: '#991b1b' 
          },
          duration: 5000,
        });
      }
    });

    // --- EKSEKUSI FITUR NO 4: NOTIF KHUSUS PELAPOR (UPDATE STATUS) ---
    // User mendengarkan sinyal pribadi untuk pembaruan tiket miliknya
    socket.on('update_tiket_pribadi', (data: any) => {
      toast.success('🚀 UPDATE STATUS TIKET', {
        description: data.pesan || `Tiket #${data.id_tiket} kamu sekarang: ${data.status}`,
        style: { 
          background: '#f0fdf4', 
          border: '1px solid #dcfce7', 
          color: '#166534' 
        },
        duration: 8000,
      });
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return null;
}