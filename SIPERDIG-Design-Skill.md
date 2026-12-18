# SIPERDIG Design Skill

## 1. Tujuan Skill

Skill ini menjadi panduan desain antarmuka (UI) untuk **SIPERDIG ---
Sistem Informasi Perpustakaan Digital SMKN 4 Bandar Lampung**. Gunakan
sebagai acuan saat membuat, memperbarui, atau mengembangkan halaman web
SIPERDIG agar tampilannya konsisten, profesional, mudah digunakan, dan
tetap sesuai karakter desain yang sudah ada.

Fokus visual: **dark mode, minimalis, modern, rapi, dan berorientasi
pada keterbacaan**. Gunakan warna slate/navy, kontras yang jelas,
tipografi Inter, serta komponen dengan sudut membulat secukupnya.

## 2. Prinsip Desain

1.  **Clarity first** --- informasi, label, dan aksi utama harus mudah
    ditemukan.
2.  **Consistent** --- gunakan token warna, ukuran teks, radius, dan
    spacing yang sama di seluruh halaman.
3.  **Functional minimalism** --- hindari dekorasi yang tidak membantu
    fungsi.
4.  **Accessible contrast** --- teks dan kontrol harus terbaca jelas di
    atas permukaan gelap.
5.  **Responsive** --- layout harus tetap nyaman pada desktop, tablet,
    dan ponsel.
6.  **Familiar interaction** --- tombol, input, navigasi, dan status
    harus memiliki perilaku yang mudah dipahami.
7.  **Institutional identity** --- pertahankan kesan sistem informasi
    perpustakaan sekolah yang formal, terpercaya, dan tertata.

## 3. Identitas Visual

-   **Nama produk:** SIPERDIG
-   **Kepanjangan:** Sistem Informasi Perpustakaan Digital SMKN 4 Bandar
    Lampung
-   **Karakter:** administratif, edukatif, modern, profesional.
-   **Tema utama:** dark mode.
-   **Latar halaman:** navy sangat gelap dengan gradasi radial lembut di
    area atas.
-   **Permukaan kartu:** slate gelap, sedikit lebih terang daripada
    latar.
-   **Aksen:** putih/slate terang untuk aksi utama; warna status hanya
    untuk status yang relevan.

Jangan mengubah identitas SIPERDIG atau membuat identitas visual baru
tanpa permintaan.

## 4. Design Tokens

### 4.1 Warna Dark Theme

Gunakan nilai berikut sebagai sumber utama warna:

  ----------------------------------------------------------------------------------
  Token                              Hex                     Penggunaan
  ---------------------------------- ----------------------- -----------------------
  `dark-background`                  `#0B0F14`               Latar utama halaman

  `dark-surface`                     `#0B0F14`               Surface dasar

  `dark-surface-container-lowest`    `#0E141B`               Surface paling rendah

  `dark-surface-container-low`       `#121821`               Kartu dan panel utama

  `dark-surface-container`           `#161E29`               Input dan surface
                                                             sekunder

  `dark-surface-container-high`      `#1E293B`               Surface yang lebih
                                                             menonjol

  `dark-surface-container-highest`   `#293548`               Surface dengan
                                                             penekanan tinggi

  `dark-primary`                     `#F1F5F9`               Aksi utama dan elemen
                                                             primer

  `dark-on-primary`                  `#0B0F14`               Teks di atas tombol
                                                             primer

  `dark-secondary`                   `#CBD5E1`               Aksen sekunder

  `dark-on-background`               `#F1F5F9`               Teks utama

  `dark-on-surface`                  `#F1F5F9`               Teks pada surface

  `dark-on-surface-variant`          `#94A3B8`               Teks sekunder dan
                                                             placeholder

  `dark-outline`                     `#64748B`               Outline standar

  `dark-outline-variant`             `#263141`               Border halus

  `dark-error`                       `#FDA4AF`               Teks/error

  `dark-error-container`             `#881337`               Latar status error
  ----------------------------------------------------------------------------------

### 4.2 Warna Status

  Status    Background   Foreground
  --------- ------------ ------------
  Success   `#064E3B`    `#6EE7B7`
  Info      `#0C4A6E`    `#7DD3FC`
  Warning   `#78350F`    `#FCD34D`
  Danger    `#881337`    `#FDA4AF`

Warna status digunakan secara fungsional, bukan sebagai dekorasi.
Pastikan teks status tetap memiliki kontras yang memadai.

### 4.3 Warna Cover Kategori

Untuk cover buku atau kategori perpustakaan:

-   Kejuruan: `#1E3A5F`
-   Umum: `#1E293B`
-   Referensi: `#3B2F4A`
-   Arsip: `#2D3748`

Gunakan warna tersebut sebagai pembeda kategori yang konsisten.

## 5. Tipografi

### Font

-   Font utama: **Inter**.
-   Font monospaced: **JetBrains Mono**, hanya untuk kode, ID teknis,
    atau data yang memang membutuhkan tampilan monospace.
-   Gunakan sans-serif sebagai fallback.

### Skala Tipografi

  Token                   Ukuran   Line height   Weight Penggunaan
  --------------------- -------- ------------- -------- --------------------------
  `display-md`              36px          42px      700 Judul halaman besar
  `display-md-mobile`       28px          34px      700 Judul besar pada mobile
  `headline-lg`             24px          32px      600 Judul halaman atau panel
  `headline-md`             18px          26px      600 Judul bagian
  `title-md`                15px          22px      600 Judul komponen
  `body-md`                 14px          20px      400 Teks isi standar
  `body-sm`                 12px          18px      400 Keterangan dan metadata
  `label-lg`                13px          18px      500 Label form dan tombol
  `label-sm`                12px          16px      600 Label ringkas
  `mono-sm`                 12px          18px      500 Data teknis

Gunakan hierarki yang jelas. Jangan menggunakan terlalu banyak ukuran
font dalam satu tampilan.

## 6. Spacing dan Layout

### Skala Spacing

  Token             Nilai
  --------------- -------
  `gutter-xs`         4px
  `gutter-sm`         8px
  `gutter-md`        16px
  `gutter-lg`        24px
  `gutter-xl`        32px
  `section`          28px
  `page-margin`      24px

### Aturan Layout

-   Gunakan sistem spacing berbasis kelipatan 4px.
-   Beri jarak yang cukup antara kelompok konten.
-   Gunakan container dengan lebar terkontrol agar teks tidak terlalu
    melebar.
-   Dashboard dapat menggunakan grid responsif.
-   Pertahankan alignment yang konsisten pada judul, konten, tabel, dan
    form.
-   Hindari menumpuk terlalu banyak informasi dalam satu kartu.
-   Pada layar kecil, ubah kolom menjadi satu kolom dan pastikan tidak
    ada overflow horizontal.

## 7. Radius, Border, dan Elevation

### Border Radius

  Token               Nilai
  ---------------- --------
  `rounded-sm`          6px
  `rounded`             8px
  `rounded-md`         12px
  `rounded-lg`         16px
  `rounded-xl`         20px
  `rounded-full`     9999px

Gunakan radius 8--12px untuk sebagian besar kontrol dan kartu. Radius
16--20px dapat digunakan untuk panel besar bila diperlukan.

### Border dan Shadow

-   Gunakan border `#263141` untuk pemisah yang halus.
-   Border harus membantu membedakan permukaan, bukan mendominasi
    tampilan.
-   Gunakan shadow secara hemat.
-   Jangan menambahkan efek glow berlebihan, gradient mencolok, atau
    glassmorphism yang mengganggu keterbacaan.

## 8. Komponen UI

### 8.1 Button

**Primary button** - Background: `#F1F5F9` - Teks/icon: `#0B0F14` -
Radius: 8px - Tinggi kontrol disarankan minimal 40px. - Lebar penuh
untuk aksi utama pada form sederhana. - Hover: gunakan surface primer
yang sedikit lebih terang. - Sertakan label aksi yang spesifik, misalnya
"Masuk ke Dashboard".

**Secondary button** - Gunakan surface `#1E293B` atau transparan dengan
border. - Teks `#F1F5F9`. - Dipakai untuk aksi pendamping.

**Danger button** - Gunakan warna danger hanya untuk tindakan
destruktif. - Berikan konfirmasi sebelum tindakan yang tidak mudah
dibatalkan.

Setiap tombol harus memiliki state default, hover, focus-visible,
active, dan disabled.

### 8.2 Input dan Form

-   Label selalu terlihat; jangan hanya mengandalkan placeholder.
-   Input menggunakan background `#161E29`.
-   Border menggunakan `#263141`.
-   Teks input menggunakan `#F1F5F9`.
-   Placeholder menggunakan `#94A3B8`.
-   Saat fokus, tampilkan border dan ring yang jelas.
-   Pesan validasi diletakkan dekat dengan field terkait.
-   Gunakan tipe input HTML yang sesuai, seperti `email`, `password`,
    atau `number`.
-   Jangan menampilkan kata sandi dalam bentuk teks biasa secara
    default.

### 8.3 Card dan Panel

-   Background kartu utama: `#121821`.
-   Border: `#263141`.
-   Radius: 8--16px sesuai hierarki.
-   Padding mengikuti skala spacing.
-   Gunakan judul, deskripsi, dan aksi dengan hierarki yang jelas.
-   Hindari kartu berlapis-lapis tanpa alasan fungsional.

### 8.4 Tabel

-   Header tabel harus mudah dibedakan dari isi.
-   Gunakan teks sekunder untuk metadata.
-   Baris dapat dipisahkan dengan border tipis.
-   Pastikan tabel dapat di-scroll secara horizontal pada layar kecil
    bila kolom tidak dapat diringkas.
-   Sediakan empty state saat tidak ada data.
-   Aksi per baris harus memiliki label atau tooltip yang jelas.

### 8.5 Navigasi

-   Navigasi harus konsisten di seluruh halaman.
-   Tampilkan state halaman aktif dengan jelas.
-   Gunakan ikon yang familiar dan label yang tidak ambigu.
-   Pada mobile, navigasi harus tetap mudah dijangkau dan tidak menutupi
    konten.

### 8.6 Status dan Feedback

-   Success untuk operasi berhasil.
-   Info untuk informasi netral.
-   Warning untuk kondisi yang membutuhkan perhatian.
-   Danger untuk kegagalan atau tindakan berisiko.
-   Berikan feedback setelah aksi pengguna, termasuk loading, berhasil,
    gagal, dan kosong.

## 9. Pola Halaman Login

Halaman login yang menjadi referensi memiliki pola berikut:

1.  Latar memenuhi viewport dengan warna `#0B0F14`.
2.  Tambahkan radial gradient yang sangat lembut dari area atas
    menggunakan `#1E293B` menuju latar utama.
3.  Tempatkan panel login di tengah layar.
4.  Lebar panel dibatasi sekitar `max-width: 448px`.
5.  Panel memakai surface `#121821`, border `#263141`, radius 8px, dan
    padding sekitar 32px.
6.  Bagian header berisi logo dalam wadah 64×64px, nama SIPERDIG, dan
    deskripsi sistem.
7.  Form berisi field NIP/username dan kata sandi.
8.  Tombol utama "Masuk ke Dashboard" menggunakan warna primer terang
    dan ikon panah.
9.  Footer menampilkan keterangan akses terbatas dengan teks sekunder.

Jangan menyalin username, kata sandi, atau data akun contoh dari mockup
ke implementasi produksi. Gunakan field kosong atau data placeholder
yang aman.

## 10. Ikon dan Aset

-   Gunakan ikon sederhana dan konsisten.
-   Material Symbols Outlined dapat digunakan bila sesuai dengan proyek.
-   Ikon harus mendukung makna aksi, bukan hanya hiasan.
-   Berikan `aria-hidden="true"` untuk ikon dekoratif yang sudah
    dijelaskan oleh teks.
-   Logo sekolah atau SIPERDIG harus menggunakan aset resmi yang
    disediakan. Jangan membuat logo baru yang menyerupai identitas
    resmi.

## 11. Motion dan Interaction

Gunakan transisi singkat dan tidak mengganggu:

  Token               Durasi
  ----------------- --------
  `state-change`       120ms
  `surface-enter`      220ms
  `surface-exit`       150ms

-   State change: `ease-out`.
-   Surface enter: `cubic-bezier(0.2, 0, 0, 1)`.
-   Surface exit: `cubic-bezier(0.3, 0, 1, 1)`.
-   Hindari animasi panjang atau gerakan dekoratif berlebihan.
-   Hormati preferensi `prefers-reduced-motion`.

## 12. Responsive Design

### Desktop

-   Gunakan ruang horizontal secara efisien.
-   Dashboard dapat menggunakan sidebar dan area konten utama.
-   Batasi lebar konten teks dan form.

### Tablet

-   Kurangi jumlah kolom grid bila diperlukan.
-   Jaga jarak antarkomponen.
-   Pastikan navigasi tetap mudah digunakan.

### Mobile

-   Gunakan layout satu kolom.
-   Kurangi margin halaman secara proporsional, tanpa membuat konten
    terlalu rapat.
-   Tombol aksi utama dapat dibuat full-width.
-   Pastikan ukuran target sentuh nyaman (disarankan minimal 44×44px).
-   Hindari tabel dan panel yang memaksa halaman melebar.

## 13. Accessibility

-   Gunakan elemen HTML semantik (`header`, `main`, `nav`, `form`,
    `label`, `button`, dan sebagainya).
-   Setiap input harus memiliki label yang terhubung melalui `for` dan
    `id`.
-   Semua fungsi harus dapat diakses dengan keyboard.
-   Tampilkan focus indicator yang jelas.
-   Jangan menyampaikan status hanya melalui warna; sertakan teks atau
    ikon pendukung.
-   Gunakan teks alternatif yang sesuai untuk gambar bermakna.
-   Pastikan kontras teks memadai.
-   Jangan menggunakan placeholder sebagai pengganti label.
-   Gunakan heading secara berurutan.

## 14. Aturan Implementasi

Saat menghasilkan atau mengubah UI SIPERDIG:

1.  Ikuti token desain dalam dokumen ini terlebih dahulu.
2.  Pertahankan struktur dan pola visual yang sudah ada kecuali ada
    permintaan perubahan.
3.  Gunakan Tailwind CSS bila proyek memang menggunakannya; jangan
    memaksakan framework baru.
4.  Hindari hard-coded style yang bertentangan dengan token.
5.  Pisahkan komponen yang berulang agar konsisten dan mudah dirawat.
6.  Pastikan semua tombol dan kontrol memiliki fungsi nyata.
7.  Jangan mengarang data perpustakaan, akun, peminjaman, atau pengguna.
8.  Gunakan data dummy hanya bila secara eksplisit diperlukan untuk
    mockup, dan tandai sebagai data contoh.
9.  Jangan memasukkan kredensial atau informasi pribadi ke source code.
10. Periksa tampilan desktop dan mobile sebelum menyatakan pekerjaan
    selesai.

## 15. Do / Don't

### Do

-   Gunakan dark navy/slate sebagai fondasi.
-   Gunakan Inter untuk tipografi.
-   Terapkan spacing konsisten berbasis 4px.
-   Gunakan border tipis untuk pemisahan surface.
-   Prioritaskan keterbacaan dan fungsi.
-   Pertahankan gaya profesional dan institusional.
-   Gunakan status warna secara semantik.
-   Buat empty, loading, success, dan error state.

### Don't

-   Jangan memakai warna neon atau gradient mencolok.
-   Jangan menggunakan terlalu banyak shadow atau glow.
-   Jangan mencampur banyak jenis font.
-   Jangan membuat tombol tanpa aksi.
-   Jangan mengandalkan placeholder sebagai label.
-   Jangan membuat layout desktop yang tidak responsif.
-   Jangan menampilkan kredensial contoh di lingkungan produksi.
-   Jangan mengubah identitas SIPERDIG tanpa arahan.

## 16. Instruksi Singkat untuk AI Designer

> Rancang antarmuka SIPERDIG sebagai sistem informasi perpustakaan
> digital sekolah yang modern, profesional, minimalis, dan mudah
> digunakan. Gunakan dark mode berbasis warna `#0B0F14`, surface slate
> bertingkat, aksen primer `#F1F5F9`, teks sekunder `#94A3B8`, font
> Inter, radius 8--12px, dan spacing berbasis kelipatan 4px. Pertahankan
> hierarki visual yang jelas, komponen konsisten, aksesibilitas
> keyboard, serta responsivitas desktop hingga mobile. Hindari dekorasi
> berlebihan dan jangan mengarang data atau identitas resmi.
