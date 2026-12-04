-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Waktu pembuatan: 27 Apr 2026 pada 10.03
-- Versi server: 10.4.32-MariaDB
-- Versi PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `db_helpdesk_rspj`
--

-- --------------------------------------------------------

--
-- Struktur dari tabel `aset`
--

CREATE TABLE `aset` (
  `id_aset` int(11) NOT NULL,
  `no_urut` int(11) DEFAULT NULL,
  `nama_user` varchar(100) DEFAULT NULL,
  `sppb` varchar(50) DEFAULT NULL,
  `fungsi` varchar(100) DEFAULT NULL,
  `tipe_perangkat` varchar(100) DEFAULT NULL,
  `serial_number` varchar(100) DEFAULT NULL,
  `tanggal_pm` varchar(50) DEFAULT NULL,
  `nama_teknisi` varchar(100) DEFAULT NULL,
  `user_actual_sesuai` varchar(20) DEFAULT NULL,
  `user_actual_tidak` varchar(20) DEFAULT NULL,
  `update_nama_pengguna` varchar(100) DEFAULT NULL,
  `lokasi_unit` varchar(100) DEFAULT NULL,
  `kepemilikan` enum('Milik RSPJ','Pinjaman') DEFAULT 'Milik RSPJ',
  `status_kondisi` enum('Baik','Rusak','Bermasalah','Sedang Diservis') DEFAULT 'Baik',
  `kesimpulan` text DEFAULT NULL,
  `tgl_pinjam` date DEFAULT NULL,
  `tgl_kembali` date DEFAULT NULL,
  `vendor` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `aset`
--

INSERT INTO `aset` (`id_aset`, `no_urut`, `nama_user`, `sppb`, `fungsi`, `tipe_perangkat`, `serial_number`, `tanggal_pm`, `nama_teknisi`, `user_actual_sesuai`, `user_actual_tidak`, `update_nama_pengguna`, `lokasi_unit`, `kepemilikan`, `status_kondisi`, `kesimpulan`, `tgl_pinjam`, `tgl_kembali`, `vendor`) VALUES
(1, NULL, 'Sistem Informasi RS', NULL, NULL, 'Request Data Software', 'Aset / Sistem', NULL, NULL, NULL, NULL, NULL, 'Unit Kerja', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(2, NULL, NULL, NULL, NULL, 'Server', 'X3650-M4', NULL, NULL, NULL, NULL, NULL, '', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(3, NULL, NULL, NULL, NULL, 'Server', 'X3650-M4', NULL, NULL, NULL, NULL, NULL, 'Ruang Informasi dan teknologi (IT)', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(4, NULL, NULL, NULL, NULL, 'Server', 'X3650-M5', NULL, NULL, NULL, NULL, NULL, 'Ruang Informasi dan teknologi (IT)', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(5, NULL, NULL, NULL, NULL, 'Server', 'DL20', NULL, NULL, NULL, NULL, NULL, 'Ruang Informasi dan teknologi (IT)', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(6, NULL, NULL, NULL, NULL, 'Server', 'X3650-M3', NULL, NULL, NULL, NULL, NULL, 'Ruang Informasi dan teknologi (IT)', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(7, NULL, NULL, NULL, NULL, 'Server', 'X3650-M5', NULL, NULL, NULL, NULL, NULL, 'Ruang Informasi dan teknologi (IT)', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(8, NULL, NULL, NULL, NULL, 'Server', 'X3650-M5', NULL, NULL, NULL, NULL, NULL, 'Ruang Informasi dan teknologi (IT)', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(9, NULL, NULL, NULL, NULL, 'Server', 'Intel Xeon', NULL, NULL, NULL, NULL, NULL, 'Ruang Informasi dan teknologi (IT)', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(10, NULL, NULL, NULL, NULL, 'Server', 'Intel Xeon', NULL, NULL, NULL, NULL, NULL, 'Ruang Informasi dan teknologi (IT)', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(11, NULL, NULL, NULL, NULL, 'Server', 'X3500', NULL, NULL, NULL, NULL, NULL, 'Ruang Informasi dan teknologi (IT)', 'Milik RSPJ', '', NULL, NULL, NULL, NULL),
(12, NULL, NULL, NULL, NULL, 'Proyektor', 'EB-X51', NULL, NULL, NULL, NULL, NULL, 'Ruang Informasi dan teknologi (IT)', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(13, NULL, NULL, NULL, NULL, 'Proyektor', 'EB-W04', NULL, NULL, NULL, NULL, NULL, 'Ruang Rapat', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(14, NULL, NULL, NULL, NULL, 'Proyektor', 'VPL-DX210', NULL, NULL, NULL, NULL, NULL, 'Ruang Informasi dan teknologi (IT)', 'Milik RSPJ', '', NULL, NULL, NULL, NULL),
(15, NULL, NULL, NULL, NULL, 'Laptop', '5420', NULL, NULL, NULL, NULL, NULL, 'M07 Ruang Manbis, Humas dan OHIH', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(16, NULL, NULL, NULL, NULL, 'Laptop', '5420', NULL, NULL, NULL, NULL, NULL, 'M07 Ruang Manbis, Humas dan OHIH', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(17, NULL, NULL, NULL, NULL, 'Laptop', '5420', NULL, NULL, NULL, NULL, NULL, 'Ruang Supervisor', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(18, NULL, NULL, NULL, NULL, 'Laptop', '5420', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 226', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(19, NULL, NULL, NULL, NULL, 'Webcam', 'P009', NULL, NULL, NULL, NULL, NULL, 'Ruang Informasi dan teknologi (IT)', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(20, NULL, NULL, NULL, NULL, 'Webcam', 'P009', NULL, NULL, NULL, NULL, NULL, 'Ruang Sekertaris', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(21, NULL, NULL, NULL, NULL, 'Sound System', 'Party15', NULL, NULL, NULL, NULL, NULL, 'Ruang Rapat', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(22, NULL, NULL, NULL, NULL, 'Layar Proyektor', '', NULL, NULL, NULL, NULL, NULL, 'Ruang Rapat', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(23, NULL, NULL, NULL, NULL, 'Windows 7', 'Profesional', NULL, NULL, NULL, NULL, NULL, 'Ruang Informasi dan teknologi (IT)', 'Milik RSPJ', '', NULL, NULL, NULL, NULL),
(24, NULL, NULL, NULL, NULL, 'Kamera Digital', 'Eos M50 Mark II', NULL, NULL, NULL, NULL, NULL, 'M07 Ruang Manbis, Humas dan OHIH', 'Milik RSPJ', '', NULL, NULL, NULL, NULL),
(25, NULL, NULL, NULL, NULL, 'Kamera Digital', 'EOS 1200D', NULL, NULL, NULL, NULL, NULL, 'M07 Ruang Manbis, Humas dan OHIH', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(26, NULL, NULL, NULL, NULL, 'Pointer', 'R800', NULL, NULL, NULL, NULL, NULL, 'Ruang Sekertaris', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(27, NULL, NULL, NULL, NULL, 'Finger Print', 'U Are 4500', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(28, NULL, NULL, NULL, NULL, 'Finger Print', 'U Are 4500', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(29, NULL, NULL, NULL, NULL, 'Finger Print', 'U Are 4500', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(30, NULL, NULL, NULL, NULL, 'Finger Print', 'U Are 4500', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(31, NULL, NULL, NULL, NULL, 'Printer', 'L310', NULL, NULL, NULL, NULL, NULL, 'Ruang Security', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(32, NULL, NULL, NULL, NULL, 'Printer', 'L120', NULL, NULL, NULL, NULL, NULL, 'M16 Ruang Gudang Barang Umum', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(33, NULL, NULL, NULL, NULL, 'Printer', 'LX-300+', NULL, NULL, NULL, NULL, NULL, 'M16 Ruang Gudang Barang Umum', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(34, NULL, NULL, NULL, NULL, 'Printer', 'L120', NULL, NULL, NULL, NULL, NULL, 'Ruang Case Mix', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(35, NULL, NULL, NULL, NULL, 'Printer', 'L350', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Rusak', NULL, NULL, NULL, NULL),
(36, NULL, NULL, NULL, NULL, 'Printer', 'PLQ-30', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(37, NULL, NULL, NULL, NULL, 'Printer', 'BG00053', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(38, NULL, NULL, NULL, NULL, 'Printer', 'L3210', NULL, NULL, NULL, NULL, NULL, 'Ruang Treadmill', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(39, NULL, NULL, NULL, NULL, 'Printer', 'L3210', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(40, NULL, NULL, NULL, NULL, 'Telepon', 'VSP805', NULL, NULL, NULL, NULL, NULL, 'Ruang Security', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(41, NULL, NULL, NULL, NULL, 'Telepon', 'ES205-N', NULL, NULL, NULL, NULL, NULL, 'Ruang Security', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(42, NULL, NULL, NULL, NULL, 'Printer', 'L3210', NULL, NULL, NULL, NULL, NULL, 'Ruang Tunggu Mcu', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(43, NULL, NULL, NULL, NULL, 'Printer', 'L3110', NULL, NULL, NULL, NULL, NULL, 'Rang Administrasi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(44, NULL, NULL, NULL, NULL, 'Printer', 'L3210', NULL, NULL, NULL, NULL, NULL, 'Rang Administrasi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(45, NULL, NULL, NULL, NULL, 'Printer', 'L360', NULL, NULL, NULL, NULL, NULL, 'Rang Administrasi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(46, NULL, NULL, NULL, NULL, 'Printer', 'L3110', NULL, NULL, NULL, NULL, NULL, 'Kasir', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(47, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G6 24', NULL, NULL, NULL, NULL, NULL, 'Ruang Supervisor', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(48, NULL, NULL, NULL, NULL, 'Printer', 'LQ-310', NULL, NULL, NULL, NULL, NULL, 'Kasir', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(49, NULL, NULL, NULL, NULL, 'Telepon', 'VSP805', NULL, NULL, NULL, NULL, NULL, 'Ruang Supervisor', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(50, NULL, NULL, NULL, NULL, 'TV  32 inch', 'SHARP', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(51, NULL, NULL, NULL, NULL, 'Laptop', 'Ideapad 3 14ADA05', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(52, NULL, NULL, NULL, NULL, 'Laptop', 'Ideapad 3 14ADA05', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(53, NULL, NULL, NULL, NULL, 'Printer', 'L3210', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(54, NULL, NULL, NULL, NULL, 'Sentral Nursecall', 'BCRC-40AE', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(55, NULL, NULL, NULL, NULL, 'Printer', 'Laserjet 107A', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(56, NULL, NULL, NULL, NULL, 'Telepon', 'ES205', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(57, NULL, NULL, NULL, NULL, 'Printer', 'L121', NULL, NULL, NULL, NULL, NULL, 'Ruang Farmasi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(58, NULL, NULL, NULL, NULL, 'Printer', 'L3210', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(59, NULL, NULL, NULL, NULL, 'Printer ', 'l3110', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(60, NULL, NULL, NULL, NULL, 'Scanner', 'DS-580w', NULL, NULL, NULL, NULL, NULL, 'M09 Ruang Verifikasi Administrasi Medis', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(61, NULL, NULL, NULL, NULL, 'TV 24 Inch', 'UA24H4003AR', NULL, NULL, NULL, NULL, NULL, 'M09 Ruang Verifikasi Administrasi Medis', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(62, NULL, NULL, NULL, NULL, 'Printer Laserjet ', 'HP Laser 107W', NULL, NULL, NULL, NULL, NULL, 'M09 Ruang Verifikasi Administrasi Medis', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(63, NULL, NULL, NULL, NULL, 'Hub ', '', NULL, NULL, NULL, NULL, NULL, 'M09 Ruang Verifikasi Administrasi Medis', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(64, NULL, NULL, NULL, NULL, 'Tablet', 'Galaxy Tab A 2019', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(65, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'UA32N4001A', NULL, NULL, NULL, NULL, NULL, 'Ruang Supervisor', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(66, NULL, NULL, NULL, NULL, 'Monitor ', 'S20D300HY', NULL, NULL, NULL, NULL, NULL, 'M09 Ruang Verifikasi Administrasi Medis', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(67, NULL, NULL, NULL, NULL, 'Laptop ', 'HP ProBook 430 G5', NULL, NULL, NULL, NULL, NULL, 'M09 Ruang Verifikasi Administrasi Medis', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(68, NULL, NULL, NULL, NULL, 'Printer AIO', 'L3110', NULL, NULL, NULL, NULL, NULL, 'M11 Ruang Distribusi Farmasi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(69, NULL, NULL, NULL, NULL, 'Printer AIO', 'L3210', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(70, NULL, NULL, NULL, NULL, 'Printer AIO', 'L3110', NULL, NULL, NULL, NULL, NULL, 'M02 Ruang Piutang', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(71, NULL, NULL, NULL, NULL, 'Printer AIO', 'L3110', NULL, NULL, NULL, NULL, NULL, 'Farmasi Rawat Inap', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(72, NULL, NULL, NULL, NULL, 'Printer AIO', 'L3110', NULL, NULL, NULL, NULL, NULL, 'M05 Ruang Akuntansi, Controller dan Treasury', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(73, NULL, NULL, NULL, NULL, 'Printer AIO', 'L3110', NULL, NULL, NULL, NULL, NULL, 'M05 Ruang Akuntansi, Controller dan Treasury', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(74, NULL, NULL, NULL, NULL, 'Laptop ', 'IdeaPad 3 14ADA05', NULL, NULL, NULL, NULL, NULL, 'M06 Ruang Administrasi Farmasi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(75, NULL, NULL, NULL, NULL, 'TV 32 Inch', '32L3965/0607', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(76, NULL, NULL, NULL, NULL, 'Printer AIO', 'L350', NULL, NULL, NULL, NULL, NULL, 'M05 Ruang Akuntansi, Controller dan Treasury', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(77, NULL, NULL, NULL, NULL, 'Printer AIO', 'L360', NULL, NULL, NULL, NULL, NULL, 'M03 Ruang SDM/HC', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(78, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G5 24', NULL, NULL, NULL, NULL, NULL, 'Ruang Komite Medik', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(79, NULL, NULL, NULL, NULL, 'TV 32 inch', '32L3965/0607', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(80, NULL, NULL, NULL, NULL, 'Laptop ', 'HP ProBook 430 G5', NULL, NULL, NULL, NULL, NULL, 'M07 Ruang Manbis, Humas dan OHIH', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(81, NULL, NULL, NULL, NULL, 'TV 32 inch', 'AQUOS', NULL, NULL, NULL, NULL, NULL, 'Ruang Tunggu Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(82, NULL, NULL, NULL, NULL, 'Scanner ', 'DS-530', NULL, NULL, NULL, NULL, NULL, 'M02 Ruang Piutang', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(83, NULL, NULL, NULL, NULL, 'Scanner', 'DS-530II', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(84, NULL, NULL, NULL, NULL, 'Telepon', 'ES205', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(85, NULL, NULL, NULL, NULL, 'Telepon', 'ES205', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(86, NULL, NULL, NULL, NULL, 'TV 32 inch', 'Toshiba', NULL, NULL, NULL, NULL, NULL, 'Ruang Tunggu Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(87, NULL, NULL, NULL, NULL, 'Printer AIO', 'L3210', NULL, NULL, NULL, NULL, NULL, 'M03 Ruang SDM/HC', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(88, NULL, NULL, NULL, NULL, 'Printer AIO', 'L3250', NULL, NULL, NULL, NULL, NULL, 'Ruang Sekertaris', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(89, NULL, NULL, NULL, NULL, 'Telepon', 'ES205', NULL, NULL, NULL, NULL, NULL, 'M02 Ruang Piutang', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(90, NULL, NULL, NULL, NULL, 'Printer AIO', 'L360', NULL, NULL, NULL, NULL, NULL, 'Ruang Sekertaris', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(91, NULL, NULL, NULL, NULL, 'Printer AIO', 'L360', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(92, NULL, NULL, NULL, NULL, 'Printer AIO', 'L3110', NULL, NULL, NULL, NULL, NULL, 'Ruang Case Mix', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(93, NULL, NULL, NULL, NULL, 'PC AIO ', 'Pro One 400 G5', NULL, NULL, NULL, NULL, NULL, 'M05 Ruang Akuntansi, Controller dan Treasury', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(94, NULL, NULL, NULL, NULL, 'Laptop', 'Ideapad 3 14ADA05', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(95, NULL, NULL, NULL, NULL, 'Telepon', 'VSP805', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(96, NULL, NULL, NULL, NULL, 'Sentral Nursecall', 'BCRC-30AE', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(97, NULL, NULL, NULL, NULL, 'NVR', 'NVR304-32S', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(98, NULL, NULL, NULL, NULL, 'Tablet', 'Galaxy Tab A 2019', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(99, NULL, NULL, NULL, NULL, 'Telepon', 'ES205', NULL, NULL, NULL, NULL, NULL, 'Farmasi Rawat Inap', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(100, NULL, NULL, NULL, NULL, 'Telepon', 'Flyingvoice', NULL, NULL, NULL, NULL, NULL, 'Farmasi Rawat Inap', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(101, NULL, NULL, NULL, NULL, 'Printer AIO', 'Laser Jet Pro MFP M130 FN', NULL, NULL, NULL, NULL, NULL, 'Ruang Case Mix', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(102, NULL, NULL, NULL, NULL, 'Scanner ', 'DS-580w', NULL, NULL, NULL, NULL, NULL, 'M05 Ruang Akuntansi, Controller dan Treasury', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(103, NULL, NULL, NULL, NULL, 'Printer AIO ', 'L360', NULL, NULL, NULL, NULL, NULL, 'Ruang Logistik', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(104, NULL, NULL, NULL, NULL, 'Printer AIO ', 'L3210', NULL, NULL, NULL, NULL, NULL, 'M09 Ruang Verifikasi Administrasi Medis', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(105, NULL, NULL, NULL, NULL, 'Printer AIO ', 'L3210', NULL, NULL, NULL, NULL, NULL, 'M08 Ruang Manajemen Mutu dan HSE', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(106, NULL, NULL, NULL, NULL, 'Printer AIO ', 'L3110', NULL, NULL, NULL, NULL, NULL, 'M08 Ruang Manajemen Mutu dan HSE', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(107, NULL, NULL, NULL, NULL, 'Printer AIO ', 'L360', NULL, NULL, NULL, NULL, NULL, 'M08 Ruang Manajemen Mutu dan HSE', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(108, NULL, NULL, NULL, NULL, 'Scanner ', 'DS-410', NULL, NULL, NULL, NULL, NULL, 'M03 Ruang SDM/HC', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(109, NULL, NULL, NULL, NULL, 'Telepon', 'ES205', NULL, NULL, NULL, NULL, NULL, 'Nurse Station Satelit', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(110, NULL, NULL, NULL, NULL, 'Laptop', 'Ideapad 3 14ADA05', NULL, NULL, NULL, NULL, NULL, 'Nurse Station Satelit', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(111, NULL, NULL, NULL, NULL, 'Sentral Nursecall', 'NIM-40B', NULL, NULL, NULL, NULL, NULL, 'Nurse Station Satelit', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(112, NULL, NULL, NULL, NULL, 'Scanner ', 'DS-530', NULL, NULL, NULL, NULL, NULL, 'Ruang Sekertaris', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(113, NULL, NULL, NULL, NULL, 'Printer AIO ', 'L350', NULL, NULL, NULL, NULL, NULL, 'M06 Ruang Administrasi Farmasi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(114, NULL, NULL, NULL, NULL, 'Printer AIO ', 'L3250', NULL, NULL, NULL, NULL, NULL, 'M06 Ruang Administrasi Farmasi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(115, NULL, NULL, NULL, NULL, 'Proyektor', 'EB-X51', NULL, NULL, NULL, NULL, NULL, 'Ruang Rapat', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(116, NULL, NULL, NULL, NULL, 'MIC ', 'EM -450G3', NULL, NULL, NULL, NULL, NULL, 'Ruang Rapat', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(117, NULL, NULL, NULL, NULL, 'Printer Laserjet ', 'HP Laser 108w', NULL, NULL, NULL, NULL, NULL, 'Ruang Case Mix', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(118, NULL, NULL, NULL, NULL, 'TV 32 inch', '', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(119, NULL, NULL, NULL, NULL, 'Telepon', 'ES205', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(120, NULL, NULL, NULL, NULL, 'Sentral Nursecall', 'BCRC-40AE', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(121, NULL, NULL, NULL, NULL, 'Laptop', 'Ideapad 3 14ADA05', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(122, NULL, NULL, NULL, NULL, 'Tablet', 'Galaxy Tab A 2019', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(123, NULL, NULL, NULL, NULL, 'Telepon', 'ES205', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(124, NULL, NULL, NULL, NULL, 'Printer AIO ', 'L3210', NULL, NULL, NULL, NULL, NULL, 'M07 Ruang Manbis, Humas dan OHIH', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(125, NULL, NULL, NULL, NULL, 'Printer Laserjet ', 'HP Laser 107W', NULL, NULL, NULL, NULL, NULL, 'Ruang Case Mix', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(126, NULL, NULL, NULL, NULL, 'NVR', 'NVR304-32S', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(127, NULL, NULL, NULL, NULL, 'Telepon', 'ES205', NULL, NULL, NULL, NULL, NULL, 'Administrasi Medis', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(128, NULL, NULL, NULL, NULL, 'Printer AIO ', 'L3110', NULL, NULL, NULL, NULL, NULL, 'M07 Ruang Manbis, Humas dan OHIH', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(129, NULL, NULL, NULL, NULL, 'Printer AIO ', 'L3110', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(130, NULL, NULL, NULL, NULL, 'Telepon', 'SIP T31P', NULL, NULL, NULL, NULL, NULL, 'Ruang Case Mix', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(131, NULL, NULL, NULL, NULL, 'Printer AIO ', 'L360', NULL, NULL, NULL, NULL, NULL, 'M02 Ruang Piutang', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(132, NULL, NULL, NULL, NULL, 'Printer AIO ', 'L350', NULL, NULL, NULL, NULL, NULL, 'M04 Ruang Teknik dan Fasum', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(133, NULL, NULL, NULL, NULL, 'Scanner ', 'DS-410', NULL, NULL, NULL, NULL, NULL, 'Ruang Case Mix', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(134, NULL, NULL, NULL, NULL, 'Scanner ', 'DS-530II', NULL, NULL, NULL, NULL, NULL, 'Ruang Case Mix', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(135, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G5', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(136, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G5', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(137, NULL, NULL, NULL, NULL, 'Printer AIO ', 'L360', NULL, NULL, NULL, NULL, NULL, 'M04 Ruang Teknik dan Fasum', 'Milik RSPJ', 'Rusak', NULL, NULL, NULL, NULL),
(138, NULL, NULL, NULL, NULL, 'Printer AIO ', 'L360', NULL, NULL, NULL, NULL, NULL, 'Administrasi Medis', 'Milik RSPJ', 'Rusak', NULL, NULL, NULL, NULL),
(139, NULL, NULL, NULL, NULL, 'Printer Barcode', 'CP-2040', NULL, NULL, NULL, NULL, NULL, 'Ruang Informasi dan teknologi (IT)', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(140, NULL, NULL, NULL, NULL, 'Scanner', 'DS-410', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(141, NULL, NULL, NULL, NULL, 'Telepon', 'VSP80', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(142, NULL, NULL, NULL, NULL, 'Telepon', 'VSP80', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(143, NULL, NULL, NULL, NULL, 'Telepon', 'ES205', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(144, NULL, NULL, NULL, NULL, 'Tablet', 'Galaxy Tab A7 Lite', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(145, NULL, NULL, NULL, NULL, 'Tablet', 'Galaxy Tab A7 Lite', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(146, NULL, NULL, NULL, NULL, 'Printer Barcode', 'CP-2040', NULL, NULL, NULL, NULL, NULL, 'Ruang Informasi dan teknologi (IT)', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(147, NULL, NULL, NULL, NULL, 'Laptop', 'HP ProBook 430 G5', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(148, NULL, NULL, NULL, NULL, 'Webcam', '', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(149, NULL, NULL, NULL, NULL, 'Printer Barcode', 'CP-2040', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(150, NULL, NULL, NULL, NULL, 'TV 32 Inch ', 'LG32SA42001', NULL, NULL, NULL, NULL, NULL, 'M07 Ruang Manbis, Humas dan OHIH', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(151, NULL, NULL, NULL, NULL, 'Printer Barcode', 'CP-2040', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(152, NULL, NULL, NULL, NULL, 'TV 42 Inch', '43PFT6509/70', NULL, NULL, NULL, NULL, NULL, 'Ruang Sekertaris', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(153, NULL, NULL, NULL, NULL, 'TV 42 Inch', '', NULL, NULL, NULL, NULL, NULL, 'Ruang Tunggu Mcu', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(154, NULL, NULL, NULL, NULL, 'Webcam', 'Logi C310', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(155, NULL, NULL, NULL, NULL, 'Webcam', 'Logi C310', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(156, NULL, NULL, NULL, NULL, 'Scanner', 'DS-410', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(157, NULL, NULL, NULL, NULL, 'Printer Barcode', 'CP-2040', NULL, NULL, NULL, NULL, NULL, 'M09 Ruang Verifikasi Administrasi Medis', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(158, NULL, NULL, NULL, NULL, 'Telepon', 'VSP805', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(159, NULL, NULL, NULL, NULL, 'PC Rakitan', 'Rakitan', NULL, NULL, NULL, NULL, NULL, 'Ruang Tunggu Mcu', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(160, NULL, NULL, NULL, NULL, 'Printer Barcode', 'CP-2040', NULL, NULL, NULL, NULL, NULL, 'M09 Ruang Verifikasi Administrasi Medis', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(161, NULL, NULL, NULL, NULL, 'Mesin Antrian', '', NULL, NULL, NULL, NULL, NULL, 'Ruang Tunggu Mcu', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(162, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G5', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(163, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G5', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(164, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G5', NULL, NULL, NULL, NULL, NULL, 'Rang Administrasi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(165, NULL, NULL, NULL, NULL, 'Printer Dotmatrix', 'LQ310', NULL, NULL, NULL, NULL, NULL, 'Ruang Logistik', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(166, NULL, NULL, NULL, NULL, 'Printer Dotmatrix', 'LQ310', NULL, NULL, NULL, NULL, NULL, 'Ruang Logistik', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(167, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G5', NULL, NULL, NULL, NULL, NULL, 'Rang Administrasi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(168, NULL, NULL, NULL, NULL, 'Printer Dotmatrix', 'LQ310', NULL, NULL, NULL, NULL, NULL, 'M11 Ruang Distribusi Farmasi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(169, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G5', NULL, NULL, NULL, NULL, NULL, 'Rang Administrasi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(170, NULL, NULL, NULL, NULL, 'Telepon', 'ES205', NULL, NULL, NULL, NULL, NULL, 'Loket Pelayanaan', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(171, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G5', NULL, NULL, NULL, NULL, NULL, 'Loket Pelayanaan', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(172, NULL, NULL, NULL, NULL, 'Telepon', 'ES205', NULL, NULL, NULL, NULL, NULL, 'Ruang Operator 01', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(173, NULL, NULL, NULL, NULL, 'Telepon', 'ES205', NULL, NULL, NULL, NULL, NULL, 'Kasir', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(174, NULL, NULL, NULL, NULL, 'Printer Dotmatrix', 'LQ310', NULL, NULL, NULL, NULL, NULL, 'M11 Ruang Distribusi Farmasi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(175, NULL, NULL, NULL, NULL, 'Tablet', 'Galaxy Tab A7 Lite', NULL, NULL, NULL, NULL, NULL, 'Kasir', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(176, NULL, NULL, NULL, NULL, 'Printer Dotmatrix', 'LQ310', NULL, NULL, NULL, NULL, NULL, 'Kasir', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(177, NULL, NULL, NULL, NULL, 'Mesin Antrian BPJS', '', NULL, NULL, NULL, NULL, NULL, 'Ruang Tunggu Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(178, NULL, NULL, NULL, NULL, 'Mesin Antrian APM', '', NULL, NULL, NULL, NULL, NULL, 'Ruang Tunggu Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(179, NULL, NULL, NULL, NULL, 'Mesin Antrian', '', NULL, NULL, NULL, NULL, NULL, 'Ruang Tunggu Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(180, NULL, NULL, NULL, NULL, 'TV 42 Inch', '', NULL, NULL, NULL, NULL, NULL, 'Ruang Makan', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(181, NULL, NULL, NULL, NULL, 'TV 42 Inch', 'LG', NULL, NULL, NULL, NULL, NULL, 'Ruang Tunggu Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(182, NULL, NULL, NULL, NULL, 'Media Informasi', '', NULL, NULL, NULL, NULL, NULL, 'Ruang Tunggu Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(183, NULL, NULL, NULL, NULL, 'TV 43 Inch', '43LF590T', NULL, NULL, NULL, NULL, NULL, 'Ruang Komite Medik', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(184, NULL, NULL, NULL, NULL, 'Telepon', 'ES205', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(185, NULL, NULL, NULL, NULL, 'TV 43 Inch', 'UA43RU7100K', NULL, NULL, NULL, NULL, NULL, 'M07 Ruang Manbis, Humas dan OHIH', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(186, NULL, NULL, NULL, NULL, 'Printer Dotmatrix', 'LX300+', NULL, NULL, NULL, NULL, NULL, 'M16 Ruang Gudang Barang Umum', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(187, NULL, NULL, NULL, NULL, 'Printer Dotmatrix', 'LX300+', NULL, NULL, NULL, NULL, NULL, 'M03 Ruang SDM/HC', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(188, NULL, NULL, NULL, NULL, 'Tablet', 'Galaxy Tab A 2019', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(189, NULL, NULL, NULL, NULL, 'Printer Dotmatrix', 'LQ-2180', NULL, NULL, NULL, NULL, NULL, 'M16 Ruang Gudang Barang Umum', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(190, NULL, NULL, NULL, NULL, 'Tablet', 'Galaxy Tab A 2019', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(191, NULL, NULL, NULL, NULL, 'Tablet', 'Galaxy Tab A 2019', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(192, NULL, NULL, NULL, NULL, 'Telepon', 'ES205', NULL, NULL, NULL, NULL, NULL, 'Ruang Farmasi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(193, NULL, NULL, NULL, NULL, 'Tablet', 'Galaxy Tab A7 Lite', NULL, NULL, NULL, NULL, NULL, 'Ruang Farmasi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(194, NULL, NULL, NULL, NULL, 'Tablet', 'Galaxy Tab A7 Lite', NULL, NULL, NULL, NULL, NULL, 'Ruang Operator 01', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(195, NULL, NULL, NULL, NULL, 'Tablet', 'Galaxy Tab A 2019', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(196, NULL, NULL, NULL, NULL, 'Tablet', 'Galaxy Tab A7 Lite', NULL, NULL, NULL, NULL, NULL, 'Rang Administrasi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(197, NULL, NULL, NULL, NULL, 'Printer Dotmatrix', 'LQ-310', NULL, NULL, NULL, NULL, NULL, 'M11 Ruang Distribusi Farmasi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(198, NULL, NULL, NULL, NULL, 'Telepon', 'VSP805', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(199, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G5', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(200, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G5', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(201, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G5', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(202, NULL, NULL, NULL, NULL, 'Webcam', 'C270', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(203, NULL, NULL, NULL, NULL, 'Webcam', 'C270', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(204, NULL, NULL, NULL, NULL, 'Printer Dotmatrix', 'LQ-310', NULL, NULL, NULL, NULL, NULL, 'Ruang Logistik', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(205, NULL, NULL, NULL, NULL, 'Printer Dotmatrix', 'LQ-310', NULL, NULL, NULL, NULL, NULL, 'Ruang Logistik', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(206, NULL, NULL, NULL, NULL, 'Printer Dotmatrix', 'LQ-310', NULL, NULL, NULL, NULL, NULL, 'M06 Ruang Administrasi Farmasi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(207, NULL, NULL, NULL, NULL, 'Printer AIO ', 'L3110', NULL, NULL, NULL, NULL, NULL, 'Fisioterapi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(208, NULL, NULL, NULL, NULL, 'Telepon', 'VSP805', NULL, NULL, NULL, NULL, NULL, 'Fisioterapi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(209, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G5', NULL, NULL, NULL, NULL, NULL, 'Fisioterapi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(210, NULL, NULL, NULL, NULL, 'Printer AIO ', 'L3250', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(211, NULL, NULL, NULL, NULL, 'Printer AIO ', 'L3110', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(212, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G5', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(213, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G5', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(214, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G5', NULL, NULL, NULL, NULL, NULL, 'Poliklinik Paru', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(215, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G5', NULL, NULL, NULL, NULL, NULL, 'Poliklinik Internis', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(216, NULL, NULL, NULL, NULL, 'Telepon', 'VSP805', NULL, NULL, NULL, NULL, NULL, 'Poliklinik Internis', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(217, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G5', NULL, NULL, NULL, NULL, NULL, 'Poliklinik Gigi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(218, NULL, NULL, NULL, NULL, 'Printer AIO ', 'L3110', NULL, NULL, NULL, NULL, NULL, 'Ruang Administrasi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(219, NULL, NULL, NULL, NULL, 'Telepon', 'ES205', NULL, NULL, NULL, NULL, NULL, 'Ruang Administrasi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(220, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G5', NULL, NULL, NULL, NULL, NULL, 'Poliklinik Obgyn', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(221, NULL, NULL, NULL, NULL, 'Telepon', 'VSP805', NULL, NULL, NULL, NULL, NULL, 'Poliklinik Obgyn', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(222, NULL, NULL, NULL, NULL, 'Printer AIO ', 'L3110', NULL, NULL, NULL, NULL, NULL, 'Poliklinik Obgyn', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(223, NULL, NULL, NULL, NULL, 'Telepon', 'VSP805', NULL, NULL, NULL, NULL, NULL, 'Ruang Verlos Khamer ( VK )', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(224, NULL, NULL, NULL, NULL, 'Printer AIO ', 'L3110', NULL, NULL, NULL, NULL, NULL, 'Ruang Verlos Khamer ( VK )', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(225, NULL, NULL, NULL, NULL, 'TV 32 inch', 'UA32FA4000', NULL, NULL, NULL, NULL, NULL, 'Ruang Verlos Khamer ( VK )', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(226, NULL, NULL, NULL, NULL, 'TV 32 inch', '', NULL, NULL, NULL, NULL, NULL, 'Ruang Verlos Khamer ( VK )', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(227, NULL, NULL, NULL, NULL, 'Printer AIO ', 'L3110', NULL, NULL, NULL, NULL, NULL, 'Ruang Ahli Gizi dan Administrasi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(228, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G5', NULL, NULL, NULL, NULL, NULL, 'Ruang Ahli Gizi dan Administrasi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(229, NULL, NULL, NULL, NULL, 'Telepon', 'ES205', NULL, NULL, NULL, NULL, NULL, 'Ruang Ahli Gizi dan Administrasi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(230, NULL, NULL, NULL, NULL, 'Telepon', 'ES205', NULL, NULL, NULL, NULL, NULL, 'Laboratorium Utama', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(231, NULL, NULL, NULL, NULL, 'Printer AIO ', 'L3110', NULL, NULL, NULL, NULL, NULL, 'Laboratorium Utama', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(232, NULL, NULL, NULL, NULL, 'Telepon', 'ES205', NULL, NULL, NULL, NULL, NULL, 'Laboratorium Utama', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(233, NULL, NULL, NULL, NULL, 'Printer AIO ', 'L3150', NULL, NULL, NULL, NULL, NULL, 'Ruang Informasi dan teknologi (IT)', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(234, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G5', NULL, NULL, NULL, NULL, NULL, 'Ruang Informasi dan teknologi (IT)', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(235, NULL, NULL, NULL, NULL, 'TV 32 inch', 'Aquos', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(236, NULL, NULL, NULL, NULL, 'Laptop', 'Latitude 4500', NULL, NULL, NULL, NULL, NULL, 'Pendaftaran', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(237, NULL, NULL, NULL, NULL, 'Telepon', 'VSP805', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(238, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G5', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(239, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G5', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(240, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G5', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(241, NULL, NULL, NULL, NULL, 'Printer', 'L3110', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(242, NULL, NULL, NULL, NULL, 'Printer', 'L3110', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(243, NULL, NULL, NULL, NULL, 'TV 24 Inch', 'PowerTV', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(244, NULL, NULL, NULL, NULL, 'TV 24 Inch', 'PowerTV', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(245, NULL, NULL, NULL, NULL, 'TV 24 Inch', 'PowerTV', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(246, NULL, NULL, NULL, NULL, 'Telepon', 'VSP805', NULL, NULL, NULL, NULL, NULL, 'Poliklinik Mata', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(247, NULL, NULL, NULL, NULL, 'Telepon', 'VSP805', NULL, NULL, NULL, NULL, NULL, 'Poliklinik THT', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(248, NULL, NULL, NULL, NULL, 'Telepon', 'VSP805', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(249, NULL, NULL, NULL, NULL, 'TV 32 inch', 'Aquos', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(250, NULL, NULL, NULL, NULL, 'TV 42 inch', '', NULL, NULL, NULL, NULL, NULL, 'Farmasi Rawat Jalan', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(251, NULL, NULL, NULL, NULL, 'Printer', 'EPT58KC-AC', NULL, NULL, NULL, NULL, NULL, 'Farmasi Rawat Jalan', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(252, NULL, NULL, NULL, NULL, 'Amplifier', 'TI70058', NULL, NULL, NULL, NULL, NULL, 'Farmasi Rawat Jalan', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(253, NULL, NULL, NULL, NULL, 'Telepon', 'ES205', NULL, NULL, NULL, NULL, NULL, 'Farmasi Rawat Jalan', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(254, NULL, NULL, NULL, NULL, 'Telepon', 'FIP16PLUS', NULL, NULL, NULL, NULL, NULL, 'Farmasi Rawat Jalan', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(255, NULL, NULL, NULL, NULL, 'Printer', 'L121', NULL, NULL, NULL, NULL, NULL, 'Farmasi Rawat Jalan', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(256, NULL, NULL, NULL, NULL, 'Printer', 'L3110', NULL, NULL, NULL, NULL, NULL, 'Farmasi Rawat Jalan', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(257, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G5', NULL, NULL, NULL, NULL, NULL, 'Farmasi Rawat Jalan', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(258, NULL, NULL, NULL, NULL, 'Speaker', 'BE15CX', NULL, NULL, NULL, NULL, NULL, 'Nurse Station', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(259, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G5', NULL, NULL, NULL, NULL, NULL, 'Poliklinik Penyakit Dalam', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(260, NULL, NULL, NULL, NULL, 'Telepon', 'VSP805', NULL, NULL, NULL, NULL, NULL, 'Poliklinik Penyakit Dalam', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(261, NULL, NULL, NULL, NULL, 'PC AIO', 'Pro One 400 G5', NULL, NULL, NULL, NULL, NULL, 'Poliklinik Anak', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(262, NULL, NULL, NULL, NULL, 'Telepon', 'VSP805', NULL, NULL, NULL, NULL, NULL, 'Ruang Orthopedi', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(263, NULL, NULL, NULL, NULL, 'Sentral Amplifier', '', NULL, NULL, NULL, NULL, NULL, 'Ruang Security', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(264, NULL, NULL, NULL, NULL, 'PBX', 'UC501', NULL, NULL, NULL, NULL, NULL, 'Ruang Security', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(265, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 201', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(266, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 202', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(267, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 203', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(268, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 204', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(269, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 205', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(270, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 206', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(271, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 207', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(272, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 208', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(273, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 209', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(274, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 210', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(275, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 211', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(276, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 212', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(277, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 213', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(278, NULL, NULL, NULL, NULL, 'TV 43 Inch', '', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 214', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(279, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 215', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(280, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 216', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(281, NULL, NULL, NULL, NULL, 'TV 24 Inch', '', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 217', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(282, NULL, NULL, NULL, NULL, 'TV 24 Inch', '', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 218', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(283, NULL, NULL, NULL, NULL, 'TV 24 Inch', '', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 219', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(284, NULL, NULL, NULL, NULL, 'TV 24 Inch', '', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 220', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(285, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 221', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(286, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 222', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(287, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 223', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(288, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 224', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(289, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 225', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(290, NULL, NULL, NULL, NULL, 'TV 32 Inch', '', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 226', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(291, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 227', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(292, NULL, NULL, NULL, NULL, 'TV 43 Inch', '', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 228', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(293, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 232', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(294, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 233', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(295, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 234', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(296, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 235', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(297, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 238', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(298, NULL, NULL, NULL, NULL, 'TV 32 Inch', '', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 239', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(299, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 240', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(300, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 241', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(301, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 242', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(302, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 243', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(303, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 244', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(304, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 245', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(305, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 246', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(306, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LC-32LE347I', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 301', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(307, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 303', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(308, NULL, NULL, NULL, NULL, 'TV 32 Inch', '', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 305', 'Milik RSPJ', '', NULL, NULL, NULL, NULL),
(309, NULL, NULL, NULL, NULL, 'TV 32 Inch', '32LJ500D', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 307', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(310, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 308', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(311, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LC-32LE295I', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 309', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(312, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 310', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(313, NULL, NULL, NULL, NULL, 'TV 32 Inch', '', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 311', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(314, NULL, NULL, NULL, NULL, 'TV 32 Inch', '', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 312', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(315, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 313', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(316, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Rawat Rawat Inap 314', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(317, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 315', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(318, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 316', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(319, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 317', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(320, NULL, NULL, NULL, NULL, 'TV 32 Inch', 'LE32AQT9600G', NULL, NULL, NULL, NULL, NULL, 'Ruang Rawat Inap 319', 'Milik RSPJ', 'Baik', NULL, NULL, NULL, NULL),
(329, 1, 'A Veronica', 'SPPB 11', 'Penagihan - Keuangan', 'Dell Latitude 5330', 'J7MVKX3', '2-Dec-25', '', 'TRUE', '', 'A Veronica', 'Modular - Piutang', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(330, 2, 'Adm Operasi', 'SPPB 11', 'Admin', 'Dell Optiplex 5400 AIO', '2041QY3', '2-Dec-25', '', 'TRUE', '', 'Adm Operasi', 'RSPJ - Kamar Bedah', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(331, 3, 'Agung Tri Nugroho', 'SPPB 11', '', 'Dell Latitude 5330', 'J6LVKX3', '2-Dec-25', '', 'TRUE', '', 'Agung Tri Nugroho', 'Modular - M08 HSSE', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL);
INSERT INTO `aset` (`id_aset`, `no_urut`, `nama_user`, `sppb`, `fungsi`, `tipe_perangkat`, `serial_number`, `tanggal_pm`, `nama_teknisi`, `user_actual_sesuai`, `user_actual_tidak`, `update_nama_pengguna`, `lokasi_unit`, `kepemilikan`, `status_kondisi`, `kesimpulan`, `tgl_pinjam`, `tgl_kembali`, `vendor`) VALUES
(332, 4, 'Gussa Azizah', 'SPPB 11', 'Medical Record Installation', 'Dell Latitude 5330', 'HBLVKX3', '2-Dec-25', '', 'TRUE', '', 'Andi Nugroho', 'Modular - Adm Medis', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(333, 5, 'Andry Setiabudi', 'SPPB 11', 'Keuangan', 'Dell Latitude 5330', '1ZLVKX3', '2-Dec-25', '', 'TRUE', '', 'Andry Setiabudi', 'Modular - Keuangan ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(334, 6, 'Apriliantiningsih', 'SPPB 11', 'HD', 'Dell Optiplex 5400 AIO', '9TWNPY3', '2-Dec-25', '', 'TRUE', '', 'Apriliantiningsih', 'RSPJ - HD', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(335, 7, 'Wilda Siahaan', 'SPPB 11', '', 'Dell Optiplex 5400 AIO', '5JWNPY3', '2-Dec-25', '', '', 'TRUE', 'Back Office Rawat Belakang ', 'RSPJ - Rawat Belakang ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(336, 8, 'Tri Apriyanti', 'SPPB 11', '', 'Dell Optiplex 5400 AIO', '9041QY3', '2-Dec-25', '', '', 'TRUE', 'Citra Yana', 'RSPJ - Rawat Inap Depan', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(337, 9, 'Nancy', 'SPPB 11', 'SPV', 'Dell Optiplex 5400 AIO', '9X31QY3', '2-Dec-25', '', '', 'TRUE', 'COD ', 'RSPJ - Rawat Inap Depan', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(338, 10, 'Dian Andriyanti', 'SPPB 11', '', 'Dell Optiplex 5400 AIO', 'JZ31QY3', '2-Dec-25', '', 'TRUE', '', 'Dian Andriyanti', 'RSPJ - IGD', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(339, 11, 'Dian Andriyanti', 'SPPB 11', 'Keperawatan', 'Dell Optiplex 5400 AIO', '5Y31QY3', '2-Dec-25', '', 'TRUE', '', 'Dian Andriyanti', 'RSPJ - IGD', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(340, 12, 'Dian Andriyanti', 'SPPB 11', 'SV IGD', 'Dell Optiplex 5400 AIO', '7PWNPY3', '2-Dec-25', '', 'TRUE', '', 'Dian Andriyanti', 'RSPJ - IGD', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(341, 13, 'Dian Andriyanti', 'SPPB 11', '', 'Dell Optiplex 5400 AIO', 'FPWNPY3', '2-Dec-25', '', 'TRUE', '', 'Dian Andriyanti', 'RSPJ - IGD', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(342, 14, 'M. Saputra', 'SPPB 11', 'IT', 'Dell Latitude 5330', '7SMVKX3', '2-Dec-25', '', '', 'TRUE', 'Diana Casemix', 'Modular - Casemix', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(343, 15, 'Dokter Operasi', 'SPPB 11', '', 'Dell Optiplex 5400 AIO', '9RWNPY3', '2-Dec-25', '', 'TRUE', '', 'Dokter Operasi', 'RSPJ - Kamar Bedah', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(344, 16, 'Dokter THT', 'SPPB 11', '', 'Dell Optiplex 5400 AIO', '9241QY3', '4-Dec-25', '', 'TRUE', '', 'Dokter THT', 'RSPJ - POLI THT', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(345, 17, 'Stock IT (M.Saputra)', 'SPPB 11', 'IT', 'Dell Latitude 5330', 'FYLVKX3', '2-Dec-25', '', '', 'TRUE', 'dr Diana', 'RSPJ - MCU ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(346, 18, 'Dr. Dedy', 'SPPB 11', 'Direktur', 'Dell Latitude 5330', '3NMVKX3', '2-Dec-25', '', 'TRUE', '', 'Dr. Dedy', 'Modular - Management', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(347, 19, 'Dwi Arifiyanto', 'SPPB 11', 'Engineer & Service', 'Dell Latitude 5330', '3SLVKX3', '2-Dec-25', '', 'TRUE', '', 'Dwi Arifiyanto', 'Modular - Teknik', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(348, 20, 'Dwi Farjanti Sari', 'SPPB 11', 'Keuangan', 'Dell Latitude 5330', '4QMVKX3', '2-Dec-25', '', 'TRUE', '', 'Dwi Farjanti Sari', 'Modular - Keuangan ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(349, 21, 'Eko Bayu Aji', 'SPPB 11', 'Keuangan', 'Dell Latitude 5330', '8LLVKX3', '2-Dec-25', '', 'TRUE', '', 'Eko Bayu Aji', 'Modular - Keuangan ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(350, 22, 'Evy Nurlailah', 'SPPB 11', 'Fisioterapi', 'Dell Optiplex 5400 AIO', 'DZ31QY3', '2-Dec-25', '', 'TRUE', '', 'Evy Nurlailah', 'RSPJ - Visio', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(351, 23, 'Hanan', 'SPPB 11', 'Farmasi', 'Dell Optiplex 5400 AIO', 'BGXNPY3', '2-Dec-25', '', '', 'TRUE', 'Farmasi Rawat Inap ', 'RSPJ  - Farmasi Ranap', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(352, 24, 'Hanan', 'SPPB 11', 'Farmasi Rawat Inap', 'Dell Optiplex 5400 AIO', '1X31QY3', '2-Dec-25', '', '', 'TRUE', 'Farmasi Rawat Inap ', 'RSPJ  - Farmasi Ranap', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(353, 25, 'Hanan', 'SPPB 11', 'Farmasi Rawat Inap', 'Dell Optiplex 5400 AIO', '7JWNPY3', '2-Dec-25', '', '', 'TRUE', 'Farmasi Rawat Inap ', 'RSPJ  - Farmasi Ranap', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(354, 26, 'Febi Lestari', 'SPPB 11', 'Admin Medis', 'Dell Optiplex 5400 AIO', 'BZ31QY3', '2-Dec-25', '', 'TRUE', '', 'Febi Lestari', 'Modular - M09 Adm', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(355, 27, 'Fitria Sari', 'SPPB 11', 'Kepala Internal Audit ', 'Dell Latitude 5330', '8PMVKX3', '2-Dec-25', '', 'TRUE', '', 'Fitria Sari', 'Modular - ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(356, 28, 'Gaga Prakoso', 'SPPB 11', 'Korespondensi Medis', 'Dell Optiplex 5400 AIO', '9Z31QY3', '2-Dec-25', '', 'TRUE', 'TRUE', 'Gaga Prakoso', 'Modular - Kosrepondensi', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(357, 29, 'Andi Nugroho', 'SPPB 11', 'Medical Record Installation', 'Dell Latitude 5330', 'B2MVKX3', '2-Dec-25', '', 'TRUE', '', 'Gussa Azizah', 'Modular - Adm Medis', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(358, 30, 'Gusti Wangi Permana', 'SPPB 11', 'Farmasi', 'Dell Latitude 5330', '3ZLVKX3', '2-Dec-25', '', 'TRUE', '', 'Gusti Wangi Permana', 'Modular - Farmasi', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(359, 31, 'Citra Dewi Yana', 'SPPB 11', 'ICU', 'Dell Optiplex 5400 AIO', '2NWNPY3', '2-Dec-25', '', '', 'TRUE', 'ICU', 'RSPJ - ICU', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(360, 32, 'Citra Dewi Yana', 'SPPB 11', 'ICU', 'Dell Optiplex 5400 AIO', 'DNWNPY3', '2-Dec-25', '', '', 'TRUE', 'ICU', 'RSPJ - ICU', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(361, 33, 'Citra Dewi Yana', 'SPPB 11', 'ICU', 'Dell Optiplex 5400 AIO', '8SWNPY3', '2-Dec-25', '', '', 'TRUE', 'ICU', 'RSPJ - ICU', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(362, 34, 'Isa Muslimin', 'SPPB 11', 'HSE', 'Dell Latitude 5330', 'J9MVKX3', '5-Dec-25', '', 'TRUE', '', 'Isa Muslimin', 'Modular - M08 HSSE', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(363, 35, 'Joko Sutanto', 'SPPB 11', 'Info Rekam Medis', 'Dell Optiplex 5400 AIO', 'JX31QY3', '5-Dec-25', '', 'TRUE', '', 'Joko Sutanto', 'Modular - M09 Adm', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(364, 36, 'Juniarti', 'SPPB 11', 'Rawat', 'Dell Optiplex 5400 AIO', '4QWNPY3', '2-Dec-25', '', 'TRUE', '', 'Juniarti', 'RSPJ - Back Office', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(365, 37, 'HSE', 'SPPB 11', 'HSE', 'Dell Optiplex 5400 AIO', 'HY31QY3', '2-Dec-25', '', '', 'TRUE', 'Kirana', 'Modular - M08 HSSE', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(366, 38, 'M. Saputra', 'SPPB 11', 'IT', 'Dell Latitude 5330', '72MVKX3', '2-Dec-25', '', 'TRUE', '', 'Lilik ', 'Modular - Logistik', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(367, 39, 'Lina Dwi', 'SPPB 11', 'Sekretaris', 'Dell Latitude 5330', '4TLVKX3', '2-Dec-25', '', 'TRUE', '', 'Lina Dwi', 'Modular - Sekertaris', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(368, 40, 'M. Senna Eko Utama', 'SPPB 11', 'Adm Medis', 'Dell Optiplex 5400 AIO', 'DY31QY3', '5-Dec-25', '', 'TRUE', '', 'M. Senna Eko Utama', 'Modular - M09 Adm', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(369, 41, 'Muh Naim', 'SPPB 11', 'Legal', 'Dell Optiplex 5400 AIO', '4X31QY3', '2-Dec-25', '', 'TRUE', '', 'Muh Naim', 'Modular - M08 Legal', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(370, 42, 'Muhammad Budi Rizal', 'SPPB 11', 'Adm Medis', 'Dell Optiplex 5400 AIO', 'GTWNPY3', '2-Dec-25', '', 'TRUE', '', 'Muhammad Budi Rizal', 'Modular - M09 Adm', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(371, 43, 'Muhammad Latif', 'SPPB 11', 'Admin Medis', 'Dell Latitude 5330', '51MVKX3', '2-Dec-25', '', 'TRUE', '', 'Muhammad Latif', 'Modular - ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(372, 44, 'Stock IT (M.Saputra)', 'SPPB 11', 'IT', 'Dell Latitude 5330', '6YLVKX3', '2-Dec-25', '', 'TRUE', '', 'Muhammad Saputra', 'RSPJ - ICT', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(373, 45, 'Heri Susanto', 'SPPB 11', 'ICT', 'Dell Optiplex 5400 AIO', 'BX31QY3', '2-Dec-25', '', '', 'TRUE', 'Muhammad Yasser Arafat', 'RSPJ - ICT', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(374, 46, 'Fariz Hidayat', 'SPPB 11', 'Farmasi', 'Dell Optiplex 5400 AIO', 'FNWNPY3', '2-Dec-25', '', '', 'TRUE', 'Nindi', 'Modular - Farmasi', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(375, 47, 'North Wing', 'SPPB 11', '', 'Dell Optiplex 5400 AIO', 'HTWNPY3', '2-Dec-25', '', 'TRUE', '', 'North Wing', 'RSPJ - North wing ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(376, 48, 'Rodiah', 'SPPB 11', 'Perawat', 'Dell Optiplex 5400 AIO', 'HGXNPY3', '2-Dec-25', '', '', 'TRUE', 'NS Rawat Inap Belakang ', '', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(377, 49, 'Ririn Sri', 'SPPB 11', 'Rawat Inap', 'Dell Optiplex 5400 AIO', 'GZ31QY3', '2-Dec-25', '', '', 'TRUE', 'NS Rawat Inap Lt 3 ', '', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(378, 50, 'Operasi Admin 2', 'SPPB 11', '', 'Dell Optiplex 5400 AIO', '6X31QY3', '2-Dec-25', '', 'TRUE', '', 'Operasi Admin 2', '', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(379, 51, 'M. Saputra', 'SPPB 11', 'IT', 'Dell Latitude 5330', 'C7MVKX3', '2-Dec-25', '', '', 'TRUE', 'Pak Tyo', 'Modular - ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(380, 52, 'Ortopedi', 'SPPB 11', '', 'Dell Optiplex 5400 AIO', 'JTWNPY3', '2-Dec-25', '', '', 'TRUE', 'Poli Orthopedi', '', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(381, 53, 'Abdurrahman', 'SPPB 11', 'Public Relation', 'Dell Latitude 5330', '41MVKX3', '2-Dec-25', '', '', 'TRUE', 'Rahmat', 'Modular - ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(382, 54, 'Ranu Zahra Anjani', 'SPPB 11', 'Keuangan', 'Dell Optiplex 5400 AIO', 'FX31QY3', '2-Dec-25', '', 'TRUE', '', 'Ranu Zahra Anjani', 'Modular - ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(383, 55, 'Rawat Inap Belakang 1', 'SPPB 11', '', 'Dell Optiplex 5400 AIO', '4SWNPY3', '2-Dec-25', '', 'TRUE', '', 'Rawat Inap Belakang 1', 'RSPJ - NS Ranap Belakang', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(384, 56, 'Rawat Inap Belakang 2', 'SPPB 11', '', 'Dell Optiplex 5400 AIO', '9Y31QY3', '2-Dec-25', '', 'TRUE', '', 'Rawat Inap Belakang 2', 'RSPJ - NS Ranap Belakang', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(385, 57, 'Rawat Inap Depan 1', 'SPPB 11', '', 'Dell Optiplex 5400 AIO', '8X31QY3', '2-Dec-25', '', 'TRUE', '', 'Rawat Inap Depan 1', 'RSPJ - NS Ranap Depan', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(386, 58, 'Rawat Inap Depan 3', 'SPPB 11', '', 'Dell Optiplex 5400 AIO', '7RWNPY3', '2-Dec-25', '', 'TRUE', '', 'Rawat Inap Depan 3', 'RSPJ - NS Ranap Depan', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(387, 59, 'Rawat Inap Depan 4', 'SPPB 11', '', 'Dell Optiplex 5400 AIO', '5X31QY3', '4-Dec-25', '', 'TRUE', '', 'Rawat Inap Depan 4', 'RSPJ - NS Ranap Depan', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(388, 60, 'Rawat Jalan', 'SPPB 11', '', 'Dell Optiplex 5400 AIO', '1Y31QY3', '4-Dec-25', '', 'TRUE', '', 'Rawat Jalan', 'RSPJ - Ns Poli Selatan ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(389, 61, 'Rizky A', 'SPPB 11', 'Piutang', 'Dell Optiplex 5400 AIO', 'DXWNPY3', '2-Dec-25', '', 'TRUE', '', 'Rizky A', 'Modular - Piutang', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(390, 62, 'Ruang Lotus', 'SPPB 11', '', 'Dell Optiplex 5400 AIO', '4HXNPY3', '4-Dec-25', '', 'TRUE', '', 'Ruang Lotus', 'RSPJ - Ns Poli Selatan ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(391, 63, 'Ruang Rawat Inap Depan 2', 'SPPB 11', '', 'Dell Optiplex 5400 AIO', '7241QY3', '2-Dec-25', '', 'TRUE', '', 'Ruang Rawat Inap Depan 2', 'RSPJ - NS Ranap Depan', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(392, 64, 'Rudi Santoso', 'SPPB 11', 'Adm Medis', 'Dell Optiplex 5400 AIO', '6QWNPY3', '2-Dec-25', '', 'TRUE', '', 'Rudi Santoso', 'Modular - M09 Adm', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(393, 65, 'Rwat Inap Belakang 4', 'SPPB 11', '', 'Dell Optiplex 5400 AIO', 'DX31QY3', '2-Dec-25', '', 'TRUE', '', 'Rwat Inap Belakang 4', 'RSPJ - NS Ranap Belakang', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(394, 66, 'Sartinawati', 'SPPB 11', 'Farmasi', 'Dell Optiplex 5400 AIO', '7Y31QY3', '2-Dec-25', '', 'TRUE', '', 'Sartinawati', 'Modular - Farmasi', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(395, 67, 'Siti Aminah', 'SPPB 11', 'Gizi', 'Dell Optiplex 5400 AIO', '2QWNPY3', '2-Dec-25', '', 'TRUE', '', 'Siti Aminah', 'RSPJ - Dapur', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(396, 68, 'Sri Maryono', 'SPPB 11', 'Rawat Jalan', 'Dell Latitude 5330', 'GWLVKX3', '2-Dec-25', '', 'TRUE', '', 'Sri Maryono', 'RSPJ - Lt 3 COD', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(397, 69, 'Heri Susanto', 'SPPB 11', 'IT', 'Dell Latitude 5330', 'FJMVKX3', '2-Dec-25', '', '', 'TRUE', 'Stock IT', 'RSPJ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(398, 70, 'M. Saputra', 'SPPB 11', 'IT', 'Dell Latitude 5330', 'C2MVKX3', '2-Dec-25', '', '', 'TRUE', 'Stock IT', 'RSPJ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(399, 71, 'Sumantri', 'SPPB 11', 'SDM', 'Dell Latitude 5330', '19MVKX3', '2-Dec-25', '', 'TRUE', '', 'Sumantri', 'Modular - SDM', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(400, 72, 'Harianto', 'SPPB 11', 'Keuangan', 'Dell Optiplex 5400 AIO', '5HXNPY3', '2-Dec-25', '', '', 'TRUE', 'Windu', 'Modular - Keuangan ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(401, 73, 'Wiwik Trihastuti', 'SPPB 11', 'Human Capital', 'Dell Latitude 5330', '9MMVKX3', '2-Dec-25', '', 'TRUE', '', 'Wiwik Trihastuti', 'Modular - SDM', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(402, 74, 'Yakub Maulana', 'SPPB 11', 'General Affair', 'Dell Latitude 5330', 'D7MVKX3', '2-Dec-25', '', 'TRUE', '', 'Yakub Maulana', 'Modular - Fasum', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(403, 75, 'Yuslam Wahyudian', 'SPPB 11', 'Fisioterapi', 'Dell Optiplex 5400 AIO', 'FTWNPY3', '2-Dec-25', '', 'TRUE', '', 'Yuslam Wahyudian', 'RSPJ - Visio', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(404, 76, 'Maman Sukarman', 'SPPB 11', 'VD Finance', 'Dell Latitude 5330', '57MVKX3', '2-Dec-25', '', '', '', '', '', 'Pinjaman', '', 'HILANG', NULL, NULL, NULL),
(405, 77, 'Achmad Turmudi', 'SPPB 11', 'Keuangan', 'Dell Latitude 5330', 'D2MVKX3', '2-Dec-25', '', '', '', '', '', 'Pinjaman', '', 'HILANG', NULL, NULL, NULL),
(406, 78, 'Rizky Adrianto', 'SPPB 11', 'Keuangan', 'Dell Latitude 5330', 'H2MVKX3', '2-Dec-25', '', '', '', '', '', 'Pinjaman', 'Baik', 'Mutasi ( Pindah Ke Coporate )', NULL, NULL, NULL),
(407, 79, 'Sabar', 'SPPB 11', 'VD Nursing', 'Dell Latitude 5330', 'HTKVKX3', '2-Dec-25', '', '', '', '', '', 'Pinjaman', 'Baik', 'Mutasi ( Pindah Ke RSPP )', NULL, NULL, NULL),
(408, 80, 'Ruang USG', 'SPPB 11', '', 'Dell Optiplex 5400 AIO', '6141QY3', '2-Dec-25', '', 'TRUE', '', 'Ruang USG', '.', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(409, 81, 'Cahyono Hendro', 'SPPB 12', 'HD', 'Dell Latitude 5330', '9DKVKX3', '2-Dec-25', '', '', 'TRUE', 'Cahyono Hendro', 'RSPJ - HD', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(410, 82, 'Daddi Julisworo', 'SPPB 12', 'Piutang', 'Dell Latitude 5330', 'D8MVKX3', '2-Dec-25', '', 'TRUE', '', 'Daddi Julisworo', 'Modular - Piutang', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(411, 83, 'M. Saputra', 'SPPB 12', 'IT', 'Dell Latitude 5330', 'GJMVKX3', '2-Dec-25', '', '', 'TRUE', 'dr Hayya ', 'Modular - Manbis', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(412, 84, 'Stock IT (M.Saputra)', 'SPPB 12', 'IT', 'Dell Latitude 5330', '18MVKX3', '2-Dec-25', '', '', 'TRUE', 'dr. Deasy Purnamasari K', 'Modular - Casemix', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(413, 85, 'Stock IT (M.Saputra)', 'SPPB 12', 'IT', 'Dell Latitude 5330', '37MVKX3', '2-Dec-25', '', '', 'TRUE', 'Lenny ', 'Modular - Manbis', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(414, 86, 'Teguh Pujiarto', 'SPPB 12', 'ICT', 'Dell Latitude 5330', '17MVKX3', '2-Dec-25', '', 'TRUE', '', 'Teguh Pujiarto', 'RSPJ - ICT', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(415, 87, 'Siti Marwati Daeng', 'SPPB 12', 'Poli Kebidanan', 'Dell Latitude 5330', 'G7MVKX3', '2-Dec-25', '', '', 'TRUE', 'Tri Apriyanti ', 'RSPJ - Lt 3 COD', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(416, 88, 'Tsabit Albani', 'SPPB 12', 'IT', 'Dell Latitude 5330', '76LVKX3', '4-Dec-25', '', 'TRUE', '', 'Tsabit Albani', 'RSPJ - ICT', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(417, 89, 'Wahyu Wiarso', 'SPPB 12', 'Teknik', 'Dell Latitude 5330', '5DKVKX3', '2-Dec-25', '', 'TRUE', '', 'Wahyu Wiarso', 'Modular - Teknik', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(418, 90, 'Harianto', 'SPPB 12', 'Keuangan/Treasury', 'Dell Latitude 5330', '87MVKX3', '2-Dec-25', '', '', '', '', '', 'Pinjaman', 'Baik', 'Mutasi (PIndah ke Dumai', NULL, NULL, NULL),
(419, 91, 'Achmad Fauzi K', 'SPPB 13', 'Teknik', 'OptiPlex All-in-One 7410 ', '5RQK334', '2-Dec-25', '', 'TRUE', '', 'Achmad Fauzi K', 'Modular - Teknik', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(420, 92, 'Pendaftaran 1', 'SPPB 13', '', 'OptiPlex All-in-One 7410 ', '8L5F434', '2-Dec-25', '', '', 'TRUE', 'Adm Rajal Utara', 'RSPJ - NS Poli Utara', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(421, 93, 'Adm Rawat Jalan 1', 'SPPB 13', 'Rawat Jalan', 'OptiPlex All-in-One 7410 ', 'HN5F434', '4-Dec-25', '', 'TRUE', '', 'Adm Rawat Jalan 1', 'RSPJ - NS Poli Selatan', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(422, 94, 'Eko', 'SPPB 13', 'Corespendensi', 'OptiPlex All-in-One 7410 ', 'CQQK334', '2-Dec-25', '', '', 'TRUE', 'Afifa Fais', 'Modular - Casemix', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(423, 95, 'Ahmad Hamdani', 'SPPB 13', 'MCU', 'OptiPlex All-in-One 7410 ', 'DDLK334', '2-Dec-25', '', 'TRUE', '', 'Ahmad Hamdani', 'RSPJ - MCU', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(424, 96, 'Ahmad Hamdani', 'SPPB 13', 'MCU', 'OptiPlex All-in-One 7410 ', '4DLK334', '2-Dec-25', '', 'TRUE', '', 'Ahmad Hamdani', 'RSPJ - MCU', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(425, 97, 'Stock IT (M.Saputra)', 'SPPB 13', 'IT', 'OptiPlex All-in-One 7410 ', 'FHQK334', '2-Dec-25', '', '', 'TRUE', 'Andry ', 'Modular - Keuangan ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(426, 98, 'Asep Wawan', 'SPPB 13', 'KPPD', 'OptiPlex All-in-One 7410 ', 'JPQK334', '2-Dec-25', '', 'TRUE', '', 'Asep Wawan', 'RSPJ - Pendaftaran ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(427, 99, 'Djaelani', 'SPPB 13', 'Fasum', 'OptiPlex All-in-One 7410 ', '1NQK334', '2-Dec-25', '', '', 'TRUE', 'Cut ', 'Modular - Gudang Umum', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(428, 100, 'Dzulfiqar Harjuna N', 'SPPB 13', 'Farmasi', 'OptiPlex All-in-One 7410 ', '1P5F434', '2-Dec-25', '', '', 'TRUE', 'Dea Febria S', 'RSPJ - Farmasi Sentral ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(429, 101, 'Dea Febria S', 'SPPB 13', 'Farmasi', 'OptiPlex All-in-One 7410 ', '5GQK334', '2-Dec-25', '', 'TRUE', '', 'Dea Febria S', 'RSPJ - Farmasi Sentral ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(430, 102, 'Dea Febria S', 'SPPB 13', 'Farmasi', 'OptiPlex All-in-One 7410 ', '2JQK334', '2-Dec-25', '', 'TRUE', '', 'Dea Febria S', 'RSPJ - Farmasi Sentral ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(431, 103, 'Dea Febria S', 'SPPB 13', 'Farmasi', 'OptiPlex All-in-One 7410 ', '9PQK334', '2-Dec-25', '', 'TRUE', '', 'Dea Febria S', 'RSPJ - Farmasi Sentral ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(432, 104, 'Dea Febria S', 'SPPB 13', 'Farmasi Rawat Jalan', 'OptiPlex All-in-One 7410 ', 'HPQK334', '2-Dec-25', '', 'TRUE', '', 'Dea Febria S', 'RSPJ - Farmasi Sentral ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(433, 105, 'Dea Febria S', 'SPPB 13', 'Farmasi Rawat Jalan', 'OptiPlex All-in-One 7410 ', '5HQK334', '4-Dec-25', '', 'TRUE', '', 'Dea Febria S', 'RSPJ - Farmasi Sentral ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(434, 106, 'Dianita Desti Kartika Sari', 'SPPB 13', 'Adm Medis', 'OptiPlex All-in-One 7410 ', '9LQK334', '2-Dec-25', '', 'TRUE', '', 'Dianita Desti Kartika Sari', 'Modular - Casemix', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(435, 107, 'Agung Tri Nugroho', 'SPPB 13', '', 'OptiPlex All-in-One 7410 ', 'BGQK334', '2-Dec-25', '', '', 'TRUE', 'dr algi', 'Modular - Casemix', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(436, 108, 'Elya Fitri', 'SPPB 13', 'HSE', 'OptiPlex All-in-One 7410 ', 'CJQK334', '5-Dec-25', '', 'TRUE', '', 'Elya Fitri', 'Modular - M08 HSSE', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(437, 109, 'Eny Kusrini', 'SPPB 13', 'Inforekam Medis', 'OptiPlex All-in-One 7410 ', 'CRQK334', '2-Dec-25', '', 'TRUE', '', 'Eny Kusrini', 'Modular - Kosrepondensi', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(438, 110, 'Ernawaty', 'SPPB 13', 'SDM', 'OptiPlex All-in-One 7410 ', '8M5F434', '2-Dec-25', '', 'TRUE', '', 'Ernawaty', 'Modular - SDM', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(439, 111, 'Erni Astuti', 'SPPB 13', 'General Affair', 'OptiPlex All-in-One 7410 ', 'JM5F434', '2-Dec-25', '', 'TRUE', '', 'Erni Astuti', 'Modular - Fasum', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(440, 112, 'Dio F', 'SPPB 13', 'Logistik', 'OptiPlex All-in-One 7410 ', 'JGQK334', '2-Dec-25', '', 'TRUE', '', 'Fariz', 'Modular - Logistik', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(441, 113, 'Taufik Aziz', 'SPPB 13', 'Asisten Apoteker', 'OptiPlex All-in-One 7410 ', '8SQK334', '2-Dec-25', '', '', 'TRUE', 'Farmasi IGD', 'RSPJ - Farmasi IGD', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(442, 114, 'Lenny Sinaga', 'SPPB 13', '', 'OptiPlex All-in-One 7410 ', 'JFQK334', '2-Dec-25', '', '', 'TRUE', 'Febriar', 'Modular - Manbis', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(443, 115, 'Febriyanto Firdaus', 'SPPB 13', 'Logistik', 'OptiPlex All-in-One 7410 ', '5P5F434', '2-Dec-25', '', 'TRUE', '', 'Febriyanto Firdaus', 'Modular - Logistik', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(444, 116, 'Gesti Prajaningtyas', 'SPPB 13', 'SDM', 'OptiPlex All-in-One 7410 ', '3N5F434', '2-Dec-25', '', 'TRUE', '', 'Gesti Prajaningtyas', 'Modular - SDM', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(445, 117, 'Tri Sasongko', 'SPPB 13', 'Radiologi CT Scan', 'OptiPlex All-in-One 7410 ', 'DMQK334', '2-Dec-25', '', '', 'TRUE', 'Gomatea', 'RSPJ - Radiologi ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(446, 118, 'Herangga Dzulhijar', 'SPPB 13', 'Adm Medis', 'OptiPlex All-in-One 7410 ', 'CN5F434', '2-Dec-25', '', 'TRUE', '', 'Herangga Dzulhijar', 'Modular - Kosrepondensi', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(447, 119, 'Stock IT (M.Saputra)', 'SPPB 13', 'IT', 'OptiPlex All-in-One 7410 ', 'GDQK334', '2-Dec-25', '', '', 'TRUE', 'Hoiron', 'Modular - Keuangan ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(448, 120, 'Ida Hayati', 'SPPB 13', 'Gudang farmasi', 'OptiPlex All-in-One 7410 ', 'HM5F434', '2-Dec-25', '', 'TRUE', '', 'Ida Hayati', 'Modular - Farmasi ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(449, 121, 'Gustiana Ardila', 'SPPB 13', 'Casmix', 'OptiPlex All-in-One 7410 ', 'BFQK334', '2-Dec-25', '', '', 'TRUE', 'Indra', 'Modular - Casemix', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(450, 122, 'Kasir 1', 'SPPB 13', 'Kasir', 'OptiPlex All-in-One 7410 ', '9N5F434', '2-Dec-25', '', 'TRUE', '', 'Kasir', 'RSPJ - Kasir', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(451, 123, 'Kasir 2', 'SPPB 13', 'Kasir', 'OptiPlex All-in-One 7410 ', 'GHQK334', '2-Dec-25', '', 'TRUE', '', 'Kasir', 'RSPJ - Kasir', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(452, 124, 'KHABIB FATKHANENSIA', 'SPPB 13', 'SDM', 'OptiPlex All-in-One 7410 ', '6L5F434', '2-Dec-25', '', 'TRUE', '', 'KHABIB FATKHANENSIA', 'Modular - SDM', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(453, 125, 'Khoerun', 'SPPB 13', 'General Affair', 'OptiPlex All-in-One 7410 ', '4HQK334', '2-Dec-25', '', 'TRUE', '', 'Khoerun', 'Modular - Fasum', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(454, 126, 'Stock IT (M.Saputra)', 'SPPB 13', 'IT', 'OptiPlex All-in-One 7410 ', '9RQK334', '2-Dec-25', '', '', 'TRUE', 'Komandan Security ', 'RSPJ - Security', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(455, 127, 'Konseling KB', 'SPPB 13', 'Konseling KB', 'OptiPlex All-in-One 7410 ', '6KQK334', '2-Dec-25', '', 'TRUE', '', 'Konseling KB', 'RSPJ - Obgyn', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(456, 128, 'Kurnia Dwiki', 'SPPB 13', 'Teknik', 'OptiPlex All-in-One 7410 ', '2P5F434', '2-Dec-25', '', 'TRUE', '', 'Kurnia Dwiki', 'Modular - ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(457, 129, 'Ambar', 'SPPB 13', 'Laboratorium', 'OptiPlex All-in-One 7410 ', 'BN5F434', '2-Dec-25', '', '', 'TRUE', 'Laboratorium', '', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(458, 130, 'Achmad Bayhaki', 'SPPB 13', 'MCU', 'OptiPlex All-in-One 7410 ', '5KQK334', '2-Dec-25', '', '', 'TRUE', 'Lilik MCU', 'RSPJ - MCU', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(459, 131, 'Lina Dwi Cahyani', 'SPPB 13', 'Sekretariat', 'OptiPlex All-in-One 7410 ', '3RQK334', '2-Dec-25', '', 'TRUE', '', 'Lina Dwi Cahyani', 'Modular - Sekertaris', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(460, 132, 'M. Iqbal Ramadhani', 'SPPB 13', 'Finance', 'OptiPlex All-in-One 7410 ', 'CDQK334', '2-Dec-25', '', 'TRUE', '', 'M. Iqbal Ramadhani', 'Modular - Keuangan ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(461, 133, 'MCU (Aning)', 'SPPB 13', '', 'OptiPlex All-in-One 7410 ', '8PQK334', '2-Dec-25', '', 'TRUE', '', 'MCU (Aning)', 'RSPJ - MCU', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(462, 134, 'MCU 1 (Aning)', 'SPPB 13', 'MCU', 'OptiPlex All-in-One 7410 ', '5M5F434', '2-Dec-25', '', 'TRUE', '', 'MCU 1 (Aning)', 'RSPJ - MCU', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(463, 135, 'MCU 2 (Aning)', 'SPPB 13', 'MCU', 'OptiPlex All-in-One 7410 ', '4RQK334', '2-Dec-25', '', 'TRUE', '', 'MCU 2 (Aning)', 'RSPJ - MCU', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(464, 136, 'MCU 3 (Aning)', 'SPPB 13', 'MCU', 'OptiPlex All-in-One 7410 ', 'DCLK334', '2-Dec-25', '', 'TRUE', '', 'MCU 3 (Aning)', 'RSPJ - MCU', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(465, 137, 'MCU 5 (Aning)', 'SPPB 13', 'MCU', 'OptiPlex All-in-One 7410 ', '5N5F434', '2-Dec-25', '', 'TRUE', '', 'MCU 5 (Aning)', 'RSPJ - MCU', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(466, 138, 'Hoiron Hamzah', 'SPPB 13', 'Keuangan - Piutang', 'OptiPlex All-in-One 7410 ', '8GQK334', '2-Dec-25', '', '', 'TRUE', 'Meisya ', 'Modular - Piutang', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(467, 139, 'Ndari', 'SPPB 13', 'Rawat Inap', 'OptiPlex All-in-One 7410 ', 'CGQK334', '2-Dec-25', '', '', 'TRUE', 'Ndari', 'RSPJ - VK', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(468, 140, 'Rachmat Trilaksana', 'SPPB 13', 'Humas', 'OptiPlex All-in-One 7410 ', '2LQK334', '2-Dec-25', '', '', 'TRUE', 'Neng Ziah', 'Modular - Manbis', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(469, 141, 'Nia Khairiyah', 'SPPB 13', 'Sekretariat', 'OptiPlex All-in-One 7410 ', 'BL5F434', '2-Dec-25', '', 'TRUE', '', 'Nia Khairiyah', 'Modular - Sekertaris', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(470, 142, 'Nisa Choirunnisa', 'SPPB 13', 'Sekretariat', 'OptiPlex All-in-One 7410 ', 'HGQK334', '2-Dec-25', '', 'TRUE', '', 'Nisa Choirunnisa', 'Modular - Sekertaris', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(471, 143, 'Nisya M', 'SPPB 13', 'Adm Medis', 'OptiPlex All-in-One 7410 ', '3PQK334', '5-Dec-25', '', 'TRUE', '', 'Nisya M', 'Modular - M09 Adm', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(472, 144, 'Pendaftaran 2', 'SPPB 13', '', 'OptiPlex All-in-One 7410 ', '5DQK334', '2-Dec-25', '', '', 'TRUE', 'NS Rajal Utara', 'RSPJ - NS Poli Utara', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(473, 145, 'Nurfahmi Oktavia', 'SPPB 13', 'Manbis', 'OptiPlex All-in-One 7410 ', 'FGQK334', '2-Dec-25', '', 'TRUE', '', 'Nurfahmi Oktavia', '', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(474, 146, 'Nurmala', 'SPPB 13', 'Kepewaratan', 'OptiPlex All-in-One 7410 ', 'HFQK334', '2-Dec-25', '', 'TRUE', '', 'Nurmala', 'RSPJ - Obgyn', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(475, 147, 'POEBIYAN PARDA JAYA', 'SPPB 13', 'Legal', 'OptiPlex All-in-One 7410 ', 'BRQK334', '5-Dec-25', '', 'TRUE', '', 'POEBIYAN PARDA JAYA', 'Modular - M08 Legal', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(476, 148, 'Poli Jantung', 'SPPB 13', 'Poli Jantung', 'OptiPlex All-in-One 7410 ', '6DLK334', '2-Dec-25', '', 'FALSE', 'FALSE', 'Poli Jantung', '', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(477, 149, 'Adm Rawat Jalan 2', 'SPPB 13', 'Adm Rawat Jalan', 'OptiPlex All-in-One 7410 ', 'JJQK334', '2-Dec-25', '', '', 'TRUE', 'Poli Kecantikan', '', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(478, 150, 'Poli Mata', 'SPPB 13', 'Poli Mata', 'OptiPlex All-in-One 7410 ', 'HQQK334', '2-Dec-25', '', 'TRUE', '', 'Poli Mata', 'RSPJ - Mata', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(479, 151, 'Dr Diano/Dr Jordan', 'SPPB 13', 'Dokter', 'OptiPlex All-in-One 7410 ', '3GQK334', '2-Dec-25', '', '', 'TRUE', 'Poli Transit', '', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(480, 152, 'Rafika', 'SPPB 13', 'Farmasi', 'OptiPlex All-in-One 7410 ', 'GQQK334', '2-Dec-25', '', 'TRUE', '', 'Rafika', '', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(481, 153, 'Rahmat Harseno', 'SPPB 13', 'Rawat Jalan', 'OptiPlex All-in-One 7410 ', 'CLQK334', '2-Dec-25', '', 'TRUE', '', 'Rahmat Harseno', '', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(482, 154, 'Nurfahmi Oktavia', 'SPPB 13', 'Manbis', 'OptiPlex All-in-One 7410 ', '1RQK334', '2-Dec-25', '', '', 'TRUE', 'Rangga ', '', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(483, 155, 'Ria Prasetia', 'SPPB 13', 'Adm Medis', 'OptiPlex All-in-One 7410 ', '3KQK334', '2-Dec-25', '', 'TRUE', '', 'Ria Prasetia', 'RSPJ - Adm Rawat Inap ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(484, 156, 'Ferdiana Simanjuntak', 'SPPB 13', 'Casmix', 'OptiPlex All-in-One 7410 ', '2N5F434', '2-Dec-25', '', '', 'TRUE', 'Rina Anggraeni ', 'Modular - Casemix', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(485, 157, 'Lilik Ernawati', 'SPPB 13', 'Logistik', 'OptiPlex All-in-One 7410 ', '1QQK334', '2-Dec-25', '', '', 'TRUE', 'Ruang 3 Poli Saraf', 'RSPJ - Ns Poli Saraf', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(486, 158, 'Binsar', 'SPPB 13', 'Casmix', 'OptiPlex All-in-One 7410 ', 'GPQK334', '2-Dec-25', '', '', 'TRUE', 'Safana', 'Modular - Casemix', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(487, 159, 'Siti Nuroniah', 'SPPB 13', 'Correspondensi Medis', 'OptiPlex All-in-One 7410 ', '6JQK334', '2-Dec-25', '', 'TRUE', '', 'Siti Nuroniah', 'Modular - Kosrepondensi', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(488, 160, 'Sri Widyawati', 'SPPB 13', 'Farmasi Rawat Jalan', 'OptiPlex All-in-One 7410 ', 'FN5F434', '4-Dec-25', '', 'TRUE', '', 'Sri Widyawati', 'RSPJ - Farmasi Sentral ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(489, 161, 'Sriyati Maryono', 'SPPB 13', 'Poli', 'OptiPlex All-in-One 7410 ', 'FDQK334', '2-Dec-25', '', 'TRUE', '', 'Sriyati Maryono', 'RSPJ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(490, 162, 'Sujarwadi', 'SPPB 13', 'Logistik', 'OptiPlex All-in-One 7410 ', '2QQK334', '2-Dec-25', '', 'TRUE', '', 'Sujarwadi', 'Modular - Logistik', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(491, 163, 'Sumantri', 'SPPB 13', 'Human Capital', 'OptiPlex All-in-One 7410 ', '8DQK334', '2-Dec-25', '', 'TRUE', '', 'Sumantri', 'Modular - SDM', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(492, 164, 'Susan Fitriani', 'SPPB 13', 'Adm Medis', 'OptiPlex All-in-One 7410 ', '3P5F434', '2-Dec-25', '', 'TRUE', '', 'Susan Fitriani', 'Modular - Casemix', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(493, 165, 'Sutono', 'SPPB 13', 'Gudang Umum', 'OptiPlex All-in-One 7410 ', '3M5F434', '2-Dec-25', '', 'TRUE', '', 'Sutono', 'Modular - Gudang Umum', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(494, 166, 'Tri Sasongko', 'SPPB 13', 'Radiologi', 'OptiPlex All-in-One 7410 ', '3MQK334', '2-Dec-25', '', 'TRUE', '', 'Tri Sasongko', 'RSPJ - Radiologi ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(495, 167, 'Vera Mardika', 'SPPB 13', 'Adm Medis', 'OptiPlex All-in-One 7410 ', 'BM5F434', '2-Dec-25', '', 'TRUE', '', 'Vera Mardika', 'RSPJ - Adm Rawat Inap ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(496, 168, 'Wahyuningsih', 'SPPB 13', 'MCU', 'OptiPlex All-in-One 7410 ', '2DLK334', '2-Dec-25', '', 'TRUE', '', 'Wahyuningsih', 'RSPJ - MCU', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(497, 169, 'Nurfahmi Oktavia', 'SPPB 13', 'Manbis', 'OptiPlex All-in-One 7410 ', '9GQK334', '2-Dec-25', '', '', 'TRUE', 'Yuni Sukaya', 'Modular - Manbis', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(498, 170, 'Yunita Ainun Sofiani', 'SPPB 13', 'Admin Keuangan', 'OptiPlex All-in-One 7410 ', 'CHQK334', '2-Dec-25', '', 'TRUE', '', 'Yunita Ainun Sofiani', 'Modular - Piutang', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(499, 171, 'Ferdiana Simanjuntak', 'SPPB 13', 'Casmix', 'OptiPlex All-in-One 7410 ', 'HDQK334', '2-Dec-25', '', '', 'TRUE', 'Yusak', 'Modular - Casemix', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(500, 172, 'Vacant IT', 'SPPB 19', 'ICT', 'Dell Latitude 5330', 'HQMVKX3', '2-Dec-25', '', '', 'TRUE', 'Stock IT', 'RSPJ ', 'Pinjaman', 'Baik', 'Sudah ', NULL, NULL, NULL),
(501, 0, '', '', '', '', '', '', '', '', '', '', '', 'Milik RSPJ', '', '', NULL, NULL, NULL),
(502, 0, '', '', '', '', '', '', '', '', '', '', '', 'Milik RSPJ', '', '', NULL, NULL, NULL),
(503, 0, '', '', '', '', '', '', '', '', '', '', '', 'Milik RSPJ', '', '', NULL, NULL, NULL),
(504, 0, '', '', '', '', '', '', '', '', '', '', '', 'Milik RSPJ', '', '', NULL, NULL, NULL),
(505, 0, 'PT Mitra Integrasi Informatika', '', '', '', '', '', '', '', '', 'PT Pertamina Bina Medika', '', 'Milik RSPJ', '', '', NULL, NULL, NULL),
(506, 0, '', '', '', '', '', '', '', '', '', '', '', 'Milik RSPJ', '', '', NULL, NULL, NULL),
(507, 0, '', '', '', '', '', '', '', '', '', '', '', 'Milik RSPJ', '', '', NULL, NULL, NULL),
(508, 0, '', '', '', '', '', '', '', '', '', '', '', 'Milik RSPJ', '', '', NULL, NULL, NULL),
(509, 0, '', '', '', '', '', '', '', '', '', '', '', 'Milik RSPJ', '', '', NULL, NULL, NULL),
(510, 0, '', '', '', '', '', '', '', '', '', '', '', 'Milik RSPJ', '', '', NULL, NULL, NULL),
(511, 0, 'Nama : Reza Andika Pratama', '', '', '', '', '', '', '', '', 'Nama : Hery Susanto, S.Kom', '', 'Milik RSPJ', '', '', NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Struktur dari tabel `log_tiket`
--

CREATE TABLE `log_tiket` (
  `id_log` int(11) NOT NULL,
  `id_tiket` int(11) DEFAULT NULL,
  `status_perubahan` varchar(100) DEFAULT NULL,
  `waktu` timestamp NOT NULL DEFAULT current_timestamp(),
  `keterangan` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `log_tiket`
--

INSERT INTO `log_tiket` (`id_log`, `id_tiket`, `status_perubahan`, `waktu`, `keterangan`) VALUES
(1, 3, 'Feedback', '2026-04-27 04:33:09', 'User memberi rating 5'),
(2, 3, 'Feedback', '2026-04-27 04:33:13', 'User memberi rating 5'),
(3, 3, 'Feedback', '2026-04-27 04:35:09', 'User memberi rating 5'),
(4, 3, 'Feedback', '2026-04-27 04:35:33', 'User memberi rating 5');

-- --------------------------------------------------------

--
-- Struktur dari tabel `pengguna`
--

CREATE TABLE `pengguna` (
  `id_pengguna` int(11) NOT NULL,
  `nip` varchar(20) NOT NULL,
  `nama_lengkap` varchar(100) NOT NULL,
  `email` varchar(100) DEFAULT NULL,
  `no_telp` varchar(15) DEFAULT NULL,
  `peran` enum('Admin','Teknisi','Staf') DEFAULT 'Staf',
  `kata_sandi` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `pengguna`
--

INSERT INTO `pengguna` (`id_pengguna`, `nip`, `nama_lengkap`, `email`, `no_telp`, `peran`, `kata_sandi`) VALUES
(1, '100', 'ICT SYSTEM ADMINISTRATOR', 'ict.support.rspj@gmail.com', '(021) 489-1708', 'Admin', '$2b$10$A5BQxheFjlqxLD3bxp9OAOgSZJZymzXMmPbKAr5eT8pFPmZYdVYT2'),
(2, '101', 'ENG-01: HARDWARE SPECIALIST', 'ict.support.rspj@gmail.com', '089509925026', 'Teknisi', '$2b$10$uueJ3TJmWA7/kyA0iSHAzOH/BKFp5Yx7ISPT18iTVbtZ2bgbUTgcy'),
(3, '102', 'ENG-02: HARDWARE SPECIALIST', 'ict.support.rspj@gmail.com', '08000000', 'Teknisi', '$2b$10$G4yVr81t57qLdEl53D2dmeXXtEzYaPutyii8urvtoXjWitTVIHYFO'),
(4, '103', 'ENG-03: SOFTWARE & DATABASE', 'ict.support.rspj@gmail.com', '08000000', 'Teknisi', '$2b$10$UsZCVmA8XMgsC0ZgEWMGl.S720MyShW6xXz3QOUSk/PtZxJ2DRDUO'),
(5, '200', 'PEGAWAI1', 'sogiahmad123@gmail.com', '082260655165', 'Staf', '$2b$10$1Ye0mCrOY5TwaUmRadooAOhY5BPTq3uFXMirxaR4THhk93n3t.8im');

-- --------------------------------------------------------

--
-- Struktur dari tabel `spareparts`
--

CREATE TABLE `spareparts` (
  `id_part` int(11) NOT NULL,
  `nama_barang` varchar(255) NOT NULL,
  `kategori` enum('Peripheral','Storage','Network','Internal Device','Lainnya') DEFAULT 'Lainnya',
  `stok` int(11) DEFAULT 0,
  `satuan` varchar(50) DEFAULT 'Pcs',
  `min_stok` int(11) DEFAULT 5,
  `lokasi_rak` varchar(100) DEFAULT 'Gudang ICT',
  `tanggal_update` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `spareparts`
--

INSERT INTO `spareparts` (`id_part`, `nama_barang`, `kategori`, `stok`, `satuan`, `min_stok`, `lokasi_rak`, `tanggal_update`) VALUES
(19, 'Keyboard Laptop HP ProBook/EliteBook', 'Internal Device', 3, 'Pcs', 2, 'RAK-LAPTOP', '2026-04-17 07:50:21'),
(20, 'Roll Pick-up Printer Epson L3110/L3210', 'Peripheral', 10, 'Pcs', 5, 'RAK-PRINTER', '2026-04-17 07:50:21'),
(21, 'Print Head Printer Thermal Zebra/Epson', 'Internal Device', 2, 'Pcs', 1, 'RAK-PRINTER', '2026-04-17 07:50:21'),
(22, 'Adaptor Laptop Universal 65W Type-C/Pin', 'Peripheral', 5, 'Pcs', 2, 'RAK-A3', '2026-04-17 07:50:21'),
(24, 'laptop dell', 'Peripheral', 1, 'Pcs', 5, 'Gudang ICT', '2026-04-17 08:38:27');

-- --------------------------------------------------------

--
-- Struktur dari tabel `tiket`
--

CREATE TABLE `tiket` (
  `id_tiket` int(11) NOT NULL,
  `id_pengguna` int(11) NOT NULL,
  `id_teknisi` int(11) DEFAULT NULL,
  `id_aset` int(11) NOT NULL,
  `kategori_layanan` enum('Hardware','Software/Data','Jaringan') NOT NULL,
  `sifat_data` enum('-','Umum','Rahasia') DEFAULT '-',
  `deskripsi_keluhan` text NOT NULL,
  `tingkat_prioritas` enum('Biasa','Sedang','Mendesak') DEFAULT 'Biasa',
  `status_perbaikan` enum('Menunggu IT','Sedang Dikerjakan','Sedang Development','Menunggu Sparepart','Pengecekan Lanjut','Proses Penarikan Data','Selesai','Ditolak') DEFAULT 'Menunggu IT',
  `status_approval` enum('Pending','Disetujui','Ditolak') DEFAULT 'Pending',
  `tanggal_lapor` datetime DEFAULT current_timestamp(),
  `target_selesai` datetime DEFAULT NULL,
  `foto_bukti` longtext DEFAULT NULL,
  `komentar_it` text DEFAULT NULL,
  `rating` int(1) DEFAULT NULL,
  `feedback_user` text DEFAULT NULL,
  `tanggal_selesai` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `tiket`
--

INSERT INTO `tiket` (`id_tiket`, `id_pengguna`, `id_teknisi`, `id_aset`, `kategori_layanan`, `sifat_data`, `deskripsi_keluhan`, `tingkat_prioritas`, `status_perbaikan`, `status_approval`, `tanggal_lapor`, `target_selesai`, `foto_bukti`, `komentar_it`, `rating`, `feedback_user`, `tanggal_selesai`) VALUES
(1, 5, NULL, 329, 'Hardware', '-', 'TIDAK BISA MENYALA', 'Sedang', 'Menunggu IT', 'Pending', '2026-04-27 10:06:23', NULL, 'data:image/jpeg;base64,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', NULL, NULL, NULL, NULL),
(2, 5, NULL, 1, 'Software/Data', 'Umum', 'penarikan data pasien bpjs', 'Mendesak', 'Menunggu IT', 'Pending', '2026-04-27 10:08:36', NULL, NULL, NULL, NULL, NULL, NULL),
(3, 5, 2, 330, 'Hardware', '-', 'tidak menyala', 'Mendesak', 'Selesai', 'Disetujui', '2026-04-27 10:45:48', '2026-04-27 00:00:00', 'data:image/jpeg;base64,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', 'SEGERA DI CEK', 5, '', '2026-04-27 11:32:28'),
(4, 2, NULL, 1, 'Software/Data', 'Rahasia', 'PENARIK DATA KARYAWAN MODULAR', 'Sedang', 'Menunggu IT', 'Pending', '2026-04-27 13:37:19', NULL, NULL, NULL, NULL, NULL, NULL);

--
-- Indexes for dumped tables
--

--
-- Indeks untuk tabel `aset`
--
ALTER TABLE `aset`
  ADD PRIMARY KEY (`id_aset`);

--
-- Indeks untuk tabel `log_tiket`
--
ALTER TABLE `log_tiket`
  ADD PRIMARY KEY (`id_log`),
  ADD KEY `id_tiket` (`id_tiket`);

--
-- Indeks untuk tabel `pengguna`
--
ALTER TABLE `pengguna`
  ADD PRIMARY KEY (`id_pengguna`),
  ADD UNIQUE KEY `nip` (`nip`),
  ADD UNIQUE KEY `unique_nama` (`nama_lengkap`);

--
-- Indeks untuk tabel `spareparts`
--
ALTER TABLE `spareparts`
  ADD PRIMARY KEY (`id_part`);

--
-- Indeks untuk tabel `tiket`
--
ALTER TABLE `tiket`
  ADD PRIMARY KEY (`id_tiket`),
  ADD KEY `fk_tiket_aset` (`id_aset`);

--
-- AUTO_INCREMENT untuk tabel yang dibuang
--

--
-- AUTO_INCREMENT untuk tabel `aset`
--
ALTER TABLE `aset`
  MODIFY `id_aset` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=512;

--
-- AUTO_INCREMENT untuk tabel `log_tiket`
--
ALTER TABLE `log_tiket`
  MODIFY `id_log` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT untuk tabel `pengguna`
--
ALTER TABLE `pengguna`
  MODIFY `id_pengguna` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT untuk tabel `spareparts`
--
ALTER TABLE `spareparts`
  MODIFY `id_part` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- AUTO_INCREMENT untuk tabel `tiket`
--
ALTER TABLE `tiket`
  MODIFY `id_tiket` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- Ketidakleluasaan untuk tabel pelimpahan (Dumped Tables)
--

--
-- Ketidakleluasaan untuk tabel `log_tiket`
--
ALTER TABLE `log_tiket`
  ADD CONSTRAINT `log_tiket_ibfk_1` FOREIGN KEY (`id_tiket`) REFERENCES `tiket` (`id_tiket`);

--
-- Ketidakleluasaan untuk tabel `tiket`
--
ALTER TABLE `tiket`
  ADD CONSTRAINT `fk_tiket_aset` FOREIGN KEY (`id_aset`) REFERENCES `aset` (`id_aset`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
