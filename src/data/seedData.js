import { addDaysISO, addMonthsISO, getCurrentMonthISO, getTodayISO } from '../utils/dateUtils';

export const KATEGORI_BUKU = ['Umum', 'Kejuruan', 'Referensi', 'Fiksi'];

export const KATEGORI_WARNA = {
  Kejuruan: '#1E3A5F',
  Umum: '#1E293B',
  Referensi: '#3B2F4A',
  Fiksi: '#2D3748',
};

export function createSeedData() {
  const today = getTodayISO();
  const thisMonth = getCurrentMonthISO();
  const prevMonth1 = addMonthsISO(thisMonth, -1);
  const prevMonth2 = addMonthsISO(thisMonth, -2);

  const petugas = [
    {
      id_petugas: 'PTG-01',
      username: 'Andy',
      password: 'Admin123',
      nama_petugas: 'Andy (Petugas Perpustakaan)',
    },
  ];

  // 8 buku demo awal sesuai PRD
  const buku = [
    {
      id_buku: 'BK-01',
      kode_buku: 'KJR-001',
      judul_buku: 'Pemrograman Web dan Perangkat Bergerak',
      pengarang: 'Herianto, S.Kom.',
      penerbit: 'Andi Publisher',
      tahun_terbit: 2023,
      harga_buku: 85000,
      stok: 5,
      kategori: 'Kejuruan',
    },
    {
      id_buku: 'BK-02',
      kode_buku: 'KJR-002',
      judul_buku: 'Administrasi Infrastruktur Jaringan SMK',
      pengarang: 'Rudi Setiawan',
      penerbit: 'Erlangga',
      tahun_terbit: 2022,
      harga_buku: 78000,
      stok: 2,
      kategori: 'Kejuruan',
    },
    {
      id_buku: 'BK-03',
      kode_buku: 'KJR-003',
      judul_buku: 'Akuntansi Keuangan Lembaga Menengah',
      pengarang: 'Dina Marlina, S.E.',
      penerbit: 'Bumi Aksara',
      tahun_terbit: 2021,
      harga_buku: 65000,
      stok: 0,
      kategori: 'Kejuruan',
    },
    {
      id_buku: 'BK-04',
      kode_buku: 'UMM-001',
      judul_buku: 'Pendidikan Pancasila dan Kewarganegaraan Kelas XI',
      pengarang: 'Yusnawan Lubis',
      penerbit: 'Kemendikbud',
      tahun_terbit: 2020,
      harga_buku: 45000,
      stok: 8,
      kategori: 'Umum',
    },
    {
      id_buku: 'BK-05',
      kode_buku: 'UMM-002',
      judul_buku: 'Bahasa Indonesia Cerdas Berliterasi',
      pengarang: 'Suherli, M.Pd.',
      penerbit: 'Pusat Kurikulum',
      tahun_terbit: 2022,
      harga_buku: 50000,
      stok: 4,
      kategori: 'Umum',
    },
    {
      id_buku: 'BK-06',
      kode_buku: 'REF-001',
      judul_buku: 'Kamus Besar Bahasa Indonesia Edisi V',
      pengarang: 'Badan Pengembangan Bahasa',
      penerbit: 'Balai Pustaka',
      tahun_terbit: 2019,
      harga_buku: 120000,
      stok: 2,
      kategori: 'Referensi',
    },
    {
      id_buku: 'BK-07',
      kode_buku: 'REF-002',
      judul_buku: 'Panduan Tata Kelola Basis Data Relasional',
      pengarang: 'Abdul Kadir',
      penerbit: 'Informatika Bandung',
      tahun_terbit: 2024,
      harga_buku: 95000,
      stok: 3,
      kategori: 'Referensi',
    },
    {
      id_buku: 'BK-08',
      kode_buku: 'FKS-001',
      judul_buku: 'Laskar Pelangi',
      pengarang: 'Andrea Hirata',
      penerbit: 'Bentang Pustaka',
      tahun_terbit: 2018,
      harga_buku: 68000,
      stok: 1,
      kategori: 'Fiksi',
    },
  ];

  // 6 anggota demo awal sesuai PRD
  const anggota = [
    {
      id_anggota: 'AGT-01',
      nisn: '0081234501',
      nama_anggota: 'Rizky Pratama',
      kelas: 'XI RPL 1',
      no_hp: '081272001101',
    },
    {
      id_anggota: 'AGT-02',
      nisn: '0081234502',
      nama_anggota: 'Siti Aisyah',
      kelas: 'XI TKJ 2',
      no_hp: '081272001102',
    },
    {
      id_anggota: 'AGT-03',
      nisn: '0081234503',
      nama_anggota: 'Bagas Saputra',
      kelas: 'XII AKL 1',
      no_hp: '081379001103',
    },
    {
      id_anggota: 'AGT-04',
      nisn: '0081234504',
      nama_anggota: 'Nadia Putri',
      kelas: 'X DKV 1',
      no_hp: '085269001104',
    },
    {
      id_anggota: 'AGT-05',
      nisn: '0081234505',
      nama_anggota: 'Fajar Ramadhan',
      kelas: 'XI BDP 2',
      no_hp: '082181001105',
    },
    {
      id_anggota: 'AGT-06',
      nisn: '0081234506',
      nama_anggota: 'Intan Permata',
      kelas: 'XII RPL 2',
      no_hp: '089533001106',
    },
  ];

  // 6 transaksi demo awal (mencakup Dipinjam terlambat, jatuh tempo hari ini, aktif normal, Dikembalikan tepat waktu/terlambat, dan Hilang)
  const peminjaman = [
    {
      id_pinjam: 'PJM-001',
      id_anggota: 'AGT-06',
      id_buku: 'BK-04',
      tgl_pinjam: `${prevMonth2}-05`,
      tgl_kembali_rencana: `${prevMonth2}-12`,
      tgl_kembali_aktual: `${prevMonth2}-11`,
      denda: 0,
      status: 'Dikembalikan',
    },
    {
      id_pinjam: 'PJM-002',
      id_anggota: 'AGT-05',
      id_buku: 'BK-05',
      tgl_pinjam: `${prevMonth1}-08`,
      tgl_kembali_rencana: `${prevMonth1}-15`,
      tgl_kembali_aktual: `${prevMonth1}-18`,
      denda: 3000,
      status: 'Dikembalikan',
    },
    {
      id_pinjam: 'PJM-003',
      id_anggota: 'AGT-04',
      id_buku: 'BK-06',
      tgl_pinjam: `${prevMonth1}-19`,
      tgl_kembali_rencana: `${prevMonth1}-26`,
      tgl_kembali_aktual: `${prevMonth1}-26`,
      denda: 0,
      status: 'Dikembalikan',
    },
    {
      id_pinjam: 'PJM-004',
      id_anggota: 'AGT-01',
      id_buku: 'BK-02',
      tgl_pinjam: addDaysISO(today, -10),
      tgl_kembali_rencana: addDaysISO(today, -3),
      tgl_kembali_aktual: null,
      denda: 0,
      status: 'Dipinjam',
    },
    {
      id_pinjam: 'PJM-005',
      id_anggota: 'AGT-02',
      id_buku: 'BK-07',
      tgl_pinjam: addDaysISO(today, -7),
      tgl_kembali_rencana: today,
      tgl_kembali_aktual: null,
      denda: 0,
      status: 'Dipinjam',
    },
    {
      id_pinjam: 'PJM-006',
      id_anggota: 'AGT-03',
      id_buku: 'BK-08',
      tgl_pinjam: `${thisMonth}-02`,
      tgl_kembali_rencana: `${thisMonth}-09`,
      tgl_kembali_aktual: `${thisMonth}-10`,
      denda: 68000,
      status: 'Hilang',
    },
  ];

  return { petugas, buku, anggota, peminjaman };
}
