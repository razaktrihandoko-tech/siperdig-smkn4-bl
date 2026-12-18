# Product Requirements Document (PRD)
## Proyek: SIPERDIG SMKN 4 Bandar Lampung (Edisi Tugas Jurnal JTSI 2023)

## 1. Ringkasan Produk
**SIPERDIG SMKN 4 Bandar Lampung** adalah aplikasi web sistem informasi perpustakaan sekolah sederhana yang dioperasikan secara satu pintu oleh **petugas/penjaga perpustakaan** (tanpa portal login mandiri siswa). Aplikasi ini dibangun menggunakan **React + Vite + Tailwind CSS** dengan penyimpanan `localStorage` agar dapat langsung di-*deploy* ke **Vercel** tanpa konfigurasi *backend* tambahan, serta menjadi objek pengujian *Black-Box* (12 kasus uji), *White-Box* (*Basis Path* pada fungsi `hitungDenda`), serta uji kompatibilitas peramban dan waktu respons untuk artikel jurnal berformat **JTSI 2023**.

## 2. Tujuan & Ruang Lingkup
- Memudahkan petugas perpustakaan mencatat data buku, data anggota, peminjaman, pengembalian, denda keterlambatan, dan laporan bulanan secara terstruktur.
- Menyediakan antarmuka modern yang siap didemokan dan di-*screenshot* untuk **Subbab 3.1** artikel jurnal.
- Menjaga kesesuaian penuh antara aturan validasi aplikasi dengan kasus uji `TC-01` s.d. `TC-12` dan `BP-1` s.d. `BP-3`.
- **Di luar ruang lingkup versi ini:** registrasi akun mandiri siswa, pemindaian *barcode/QR* perangkat keras, notifikasi WhatsApp/email otomatis, serta *database server* produksi.

## 3. Aktor & Autentikasi Prototipe
- **Aktor tunggal:** Petugas Perpustakaan.
- **Akun bawaan (`localStorage` *seed data* & *Reset Data Demo*):**
  - `username`: `Andy`
  - `password`: `Admin123`
  - `nama_petugas`: `Andy (Petugas Perpustakaan)`
- **Aturan Login:**
  - Tolak input `username` atau `password` kosong dengan pesan validasi yang jelas.
  - Tolak kredensial yang tidak cocok dengan data `petugas` (`"Username atau password salah"`).
  - Hanya buka halaman **Dashboard** apabila kredensial cocok.
  - Tampilkan catatan bantu kecil `Demo: Andy / Admin123` dan tombol opsional **Isi Akun Demo** di bawah formulir untuk memudahkan pengujian cepat.

## 4. Struktur Data Inti (4 Tabel Relasional)
Seluruh data disimpan di `localStorage` dalam empat struktur utama:

1. **`petugas`**
   - `id_petugas` (string/number, PK)
   - `username` (string, unik)
   - `password` (string)
   - `nama_petugas` (string)
2. **`anggota`**
   - `id_anggota` (string/number, PK)
   - `nisn` (string, **unik**)
   - `nama_anggota` (string)
   - `kelas` (string)
   - `no_hp` (string)
3. **`buku`**
   - `id_buku` (string/number, PK)
   - `kode_buku` (string, **unik**)
   - `judul_buku` (string)
   - `pengarang` (string)
   - `penerbit` (string)
   - `tahun_terbit` (number, rentang `1900`–`2026`)
   - `harga_buku` (number, `>= 0`)
   - `stok` (number, `>= 0`)
   - `kategori` (enum: `Umum` | `Kejuruan` | `Referensi` | `Fiksi`)
4. **`peminjaman`**
   - `id_pinjam` (string/number, PK)
   - `id_anggota` (FK -> `anggota.id_anggota`)
   - `id_buku` (FK -> `buku.id_buku`)
   - `tgl_pinjam` (date `YYYY-MM-DD`)
   - `tgl_kembali_rencana` (date `YYYY-MM-DD`)
   - `tgl_kembali_aktual` (date `YYYY-MM-DD` | `null`)
   - `denda` (number, `>= 0`)
   - `status` (enum: `Dipinjam` | `Dikembalikan` | `Hilang`)

## 5. Kebutuhan Fungsional & Halaman Utama

### 5.1 Halaman Login Petugas
- Menampilkan logo resmi sekolah dari `public/logo-smkn4.png` (`/logo-smkn4.png`) di atas kartu *login*.
- Menyediakan input `Username`, `Password`, tombol **Masuk**, catatan demo `Andy / Admin123`, serta tombol **Isi Akun Demo**.

### 5.2 Halaman Dashboard (Beranda Pasca-Login)
- **4 Kartu KPI:** Total Judul Buku, Total Stok Tersedia, Sedang Dipinjam, dan Total Denda Terkumpul.
- **Grafik Batang (`recharts`):** perbandingan jumlah peminjaman vs. pengembalian per bulan.
- **Widget Peringatan Terlambat:** daftar transaksi aktif (`Dipinjam`) yang melewati `tgl_kembali_rencana`.
- **Tabel Aktivitas Terbaru:** 5 transaksi terakhir.

### 5.3 Halaman Kelola Data Buku
- Fitur tambah, lihat, ubah, hapus (CRUD), pencarian berdasarkan judul atau kode buku, serta filter kategori (`Semua`, `Umum`, `Kejuruan`, `Referensi`, `Fiksi`).
- Tombol pengalih tampilan **Tabel / Grid** (tampilan Grid memuat *placeholder* sampul buku dan *badge* status stok: `Tersedia`, `Menipis`, `Habis`).
- Validasi: `kode_buku` unik, `tahun_terbit` di rentang `1900`–`2026`, `stok >= 0`, `harga_buku >= 0`, serta larangan menghapus buku yang masih berstatus `Dipinjam`.

### 5.4 Halaman Kelola Data Anggota
- Fitur tambah, lihat, ubah, hapus (CRUD) dan pencarian anggota.
- Validasi keunikan `nisn` (menolak duplikasi dengan pesan galat yang jelas).
- Menampilkan jumlah buku yang sedang dipinjam masing-masing siswa serta tombol **Riwayat** yang membuka modal daftar transaksi siswa tersebut.

### 5.5 Halaman Sirkulasi (Peminjaman & Pengembalian)
- **Alur Peminjaman:** petugas memilih anggota dan buku, mengisi `tgl_pinjam` dan `tgl_kembali_rencana`.
  - Validasi: tolak jika `buku.stok <= 0` dengan pesan `"Stok buku habis"`.
  - Jika valid: simpan transaksi dengan `status = "Dipinjam"`, `denda = 0`, dan kurangi `buku.stok` sebesar `1`.
- **Alur Pengembalian:** petugas memilih transaksi aktif, mengisi `tgl_kembali_aktual`, serta memilih kondisi buku (`Baik` atau `Hilang`).
  - Validasi: tolak jika `tgl_kembali_aktual` kosong atau lebih awal dari `tgl_pinjam`.
  - Hitung denda secara langsung menggunakan fungsi `hitungDenda()`.
  - Jika `Baik`: ubah `status = "Dikembalikan"` dan tambah `buku.stok` sebesar `1`.
  - Jika `Hilang`: ubah `status = "Hilang"` dan jangan tambah `buku.stok`.
- Indikator *badge* status: `Dikembalikan` (hijau), `Dipinjam` (biru), `Jatuh Tempo Hari Ini` (kuning/oranye), dan `Terlambat X Hari` / `Hilang` (merah).

### 5.6 Halaman Laporan Bulanan
- Filter transaksi berdasarkan bulan (`YYYY-MM`).
- Kartu ringkasan bulanan: Total Pinjam, Total Kembali, dan Total Denda.
- Tombol **Export CSV** untuk mengunduh rekap yang sedang difilter.
- Tombol **Cetak Laporan** dengan gaya `@media print` bersih dan kop sekolah menggunakan `/logo-smkn4.png`.

### 5.7 Utilitas & UX
- Mengganti `alert()`/`confirm()` bawaan browser dengan **toast notification** (pojok kanan atas) dan **modal konfirmasi**.
- Tombol **Reset Data Demo** di bagian bawah *sidebar* untuk memulihkan data awal (`8 buku`, `6 anggota`, `6 transaksi`, serta akun `Andy / Admin123`).

## 6. Spesifikasi Logika Perhitungan Denda (`White-Box`)
Fungsi wajib ditempatkan terpisah di `src/utils/hitungDenda.js`:

```js
export function hitungDenda(selisihHari, statusBuku, hargaBuku, tarifPerHari = 1000) {
  let denda = 0;
  if (statusBuku === "Hilang") {
    denda = hargaBuku;
  } else if (selisihHari > 0) {
    denda = selisihHari * tarifPerHari;
  } else {
    denda = 0;
  }
  return denda;
}
```

**Jalur Uji *Basis Path* ($V(G) = 3$):**
- `BP-1`: `hitungDenda(0, "Hilang", 50000)` → `50000`
- `BP-2`: `hitungDenda(4, "Baik", 50000)` → `4000`
- `BP-3`: `hitungDenda(0, "Baik", 50000)` → `0`

## 7. Kebutuhan Non-Fungsional & Desain
- **Teknologi:** React + Vite + Tailwind CSS, `lucide-react`, `recharts`.
- **Aset Logo:** `public/logo-smkn4.png` ditampilkan di *sidebar* (`36–40px`), halaman *login* (`64px`), dan kop cetak laporan (`48–56px`) di dalam wadah putih (`bg-white`) agar teks logo tetap jelas.
- **Tema Visual:** *Matte black* (`#0B0F14`), *sidebar* (`#0E141B`), kartu (`#121821` dengan garis tipis `rgba(226, 232, 240, 0.08)`), teks *silver-ice* (`#F1F5F9`), dan font **Inter** (`tabular-nums` pada angka/tanggal/Rupiah).
- **Responsivitas:** *sidebar* otomatis menjadi *drawer* pada layar `<= 768px`, rapi di lebar `390px` (mobile).

## 8. Matriks Pengujian Minimal (Sinkron Jurnal JTSI)
- **Black-Box (`TC-01` s.d. `TC-12`):** Login valid/salah, CRUD buku & batas `tahun_terbit`, keunikan `nisn`, penolakan `stok = 0`, pencarian, pengembalian tepat waktu/terlambat, penolakan tanggal kembali invalid, serta filter & cetak laporan bulanan.
- **White-Box (`BP-1` s.d. `BP-3`):** Cakupan cabang 100% pada `hitungDenda`.
- **Kompatibilitas & Respons:** Pengujian pada Google Chrome (Desktop), Microsoft Edge (Desktop), dan tampilan responsif mobile `390px` tanpa *console error*.

## 9. Kriteria Selesai (*Definition of Done*)
- `npm run build` berjalan sukses tanpa *error*.
- Aplikasi aktif ter-*hosting* di **Vercel**.
- Logo `/logo-smkn4.png` tampil tanpa error `404`.
- Seluruh akun demo (`Andy` / `Admin123`), validasi `TC-01` s.d. `TC-12`, dan `BP-1` s.d. `BP-3` lulus pengujian.