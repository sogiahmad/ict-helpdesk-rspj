import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
// Sidebar sekarang adalah Navbar yang kita ubah posisinya ke kiri
import Navbar from "@/components/Navbar"; 
import { Toaster } from 'sonner';
import SocketHandler from "@/components/SocketHandler";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IT Helpdesk RSPJ",
  description: "Sistem Manajemen IT RS Pertamina Jaya",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      {/* Ganti bg-[#080A0F] menjadi bg-[#F1F5F9] agar latar belakang 
        seluruh web menjadi abu-abu terang yang bersih.
      */}
      <body className="min-h-screen flex bg-[#F1F5F9] text-slate-900 font-sans">
        {/* --- LOGIKA SOCKET STANDBY --- */}
        <SocketHandler />

        {/* --- SIDEBAR TETAP DI KIRI (W-64) --- */}
        <Navbar /> 

        {/* AREA KONTEN UTAMA:
          - ml-64: Memberi ruang untuk sidebar agar konten tidak tertutup.
          - bg-transparent: Agar mengikuti warna body (Light Grey).
        */}
        <main className="flex-1 ml-64 min-h-screen p-1 md:p-4 transition-all">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>

        {/* --- WADAH NOTIFIKASI --- */}
        <Toaster 
          position="top-right" 
          richColors 
          closeButton 
        />
      </body>
    </html>
  );
}