# Arsitektur Theme Engine FlexiDesa

Theme Engine memisahkan **paket kode tema**, **katalog distribusi**, dan **konfigurasi tenant**. Ketiganya memiliki tanggung jawab berbeda dan tidak boleh dijadikan satu sumber kode.

## 1. Batas tanggung jawab

- **Paket kode** berada di `src/themes/<slug>/<version>/`: komponen React, CSS, aset, `manifest.json`, dan `config.json`. Paket dikompilasi bersama aplikasi.
- **Registry** berada di `src/themes/registry.ts`: satu-satunya allowlist yang memetakan pasangan `slug@version` ke komponen yang sudah dikompilasi. Jangan membuat dynamic import dari slug/versi database.
- **Katalog platform** berada di `website_templates`: metadata, status publikasi, token tampilan, tag, dan riwayat versi. Katalog tidak menyimpan atau mengeksekusi kode React. Paket baru didaftarkan lewat skrip idempoten `scripts/platform/tambah-template-<slug>.mjs`; baris katalog harus memakai slug dan versi yang sama dengan `manifest.json` agar registry menemukan komponennya.
- **Pilihan tenant** disimpan pada baris `theme` per pasangan `villageId + slug`: versi, token, branding, dan subtree `templateOptions`. Satu baris aktif dipilih untuk rendering, sedangkan baris tema nonaktif menyimpan preferensi agar tenant dapat kembali ke tema sebelumnya tanpa kehilangan pengaturan. Data ini tidak boleh dibaca lintas tenant.
- **Renderer** berada di `src/themes/renderer.tsx`: menyelesaikan tema melalui registry, memvalidasi opsi terhadap konfigurasi paket, lalu merender layout dan surface.

## 2. Struktur paket

Setiap versi tema harus memiliki struktur minimal berikut:

```text
src/themes/<slug>/<version>/
├── manifest.json
├── config.json
├── layout.tsx
├── pages.tsx
├── widgets.tsx
└── assets/
```

Komponen seperti hero, footer, beranda, dan profil boleh dipisah menjadi file tersendiri. Semua aset visual dan CSS khusus tema harus tetap berada di direktori paketnya.

## 3. Kontrak manifest dan konfigurasi

`manifest.json` mendeskripsikan identitas paket, kompatibilitas, enam surface wajib, dan path preview opsional. Identitas manifest harus sama persis dengan kunci registry `<slug>@<version>`.

`config.json` adalah array definisi opsi tenant. Setiap opsi wajib memiliki key unik, label, tipe, dan default yang valid. Opsi select harus memiliki default yang tercantum dalam `options`; default input angka harus berada di rentang yang didefinisikan; warna harus berupa HEX enam digit.

Parsing konfigurasi bersifat **fail-fast**. Entri rusak atau key duplikat menggagalkan validasi paket, bukan dibuang diam-diam. Ini mencegah sebagian pengaturan tema hilang tanpa diketahui.

## 4. Surface dan renderer

Setiap paket menyediakan renderer untuk:

- `beranda`
- `profil`
- `konten`
- `data`
- `media`
- `layanan`

Renderer boleh menggunakan primitive bersama, tetapi susunan dan presentasi visual merupakan tanggung jawab paket tema. Memiliki fungsi renderer untuk setiap surface hanya membuktikan kontrak teknis tersedia; hal itu **tidak otomatis membuktikan desain setiap halaman sudah unik atau lengkap**. Pemeriksaan visual tetap perlu dilakukan terhadap halaman nyata.

## 5. Aturan isolasi

- Layout tema menjadi entry point stylesheet paket. Root app layout hanya memuat fondasi global (`src/app/globals.css`).
- Jangan menambahkan selector visual yang menyebut slug tema ke CSS bersama di `src/app`.
- CSS bersama hanya untuk struktur netral yang memang dipakai semua tema (misalnya responsive primitives dan token `--public-*`).
- Variasi visual khusus tema memakai CSS module atau stylesheet lokal paket dan harus discoped ke root tema.
- Preview katalog disajikan sebagai aset statis di `public/themes/<slug>/`; jangan menganggap gambar preview sebagai bukti bahwa renderer aktual sudah benar.
- Jangan memindahkan aset platform (logo FlexiDesa, ilustrasi login platform, dan dashboard platform) ke paket tema.

## 6. Cara menambahkan versi tema baru

1. Buat direktori versi baru tanpa menimpa versi lama, misalnya `src/themes/samudra/1.1.0/`.
2. Salin kontrak paket, lalu perbarui `manifest.json` dan `config.json`.
3. Implementasikan layout, enam surface, widget, stylesheet, dan aset.
4. Tambahkan import eksplisit serta entri `slug@version` ke `src/themes/registry.ts`.
5. Tambahkan atau perbarui tes kontrak dan tes isolasi.
6. Buat preview yang sesuai dengan tampilan aktual paket.
7. Setelah paket terdaftar dan lolos validasi, buat entri katalog dan publikasikan melalui skrip platform.
8. Distribusikan versi ke tenant yang dipilih setelah memeriksa kompatibilitas dan hasil migrasi opsi.

Jangan mengubah isi versi yang sudah pernah didistribusikan. Perubahan desain yang kompatibel tetap diterbitkan sebagai versi baru agar tenant dapat ditelusuri dan diperbarui secara terkendali. Versi baru wajib sudah tersedia pada registry aplikasi sebelum metadata katalog dapat dinaikkan; katalog tidak boleh menerbitkan referensi ke paket yang belum dikompilasi.

## Pergantian tema dan penyimpanan opsi

Provisioning tenant merupakan jalur tulis khusus: baris desa, fondasi tenant,
dan tema bawaan dibuat dalam satu transaksi yang sama. Jika tema katalog dipilih
saat membuat tenant, baris tema yang baru dibuat fondasi diperbarui
sebelum transaksi provisioning di-commit. Karena tenant belum dipublikasikan
sebelum transaksi selesai, jalur ini tidak memerlukan lock tema terpisah; transaksi
gagal akan membatalkan pembuatan desa beserta tema awalnya.

Semua jalur pergantian tema (skrip platform maupun Pengaturan Desa) mengunci baris
induk desa di dalam transaksi sebelum membaca dan mengganti tema aktif. Ini
menserialisasi perubahan untuk satu tenant dan mencegah dua pergantian bersamaan
meninggalkan lebih dari satu tema aktif.

Jika tenant kembali ke slug tema yang pernah dipakai, preferensi dari
baris tema tujuan itulah yang dimigrasikan ke schema paket saat ini. Jika tema
tujuan belum pernah dipakai, opsi tema aktif menjadi sumber migrasi lintas
paket. Dengan begitu, opsi tema nonaktif tetap dipertahankan sekaligus
mendapatkan default dan normalisasi dari versi paket terbaru.
Kedua jalur pergantian tema juga mengirim ID tema sumber yang dibaca sebelum
migrasi; setelah mengunci tenant, repository membandingkan ulang ID tersebut
dan menolak perubahan jika tema aktif sudah berganti. Ini mencegah migrasi
berdasarkan opsi tema sumber yang sudah kedaluwarsa.
Penyimpanan opsi juga mengirim ID tema yang divalidasi; repository mengunci
tenant dan menolak penulisan jika tema aktif sudah berubah sejak validasi.
Restore backup desa juga mengunci baris induk tenant sebelum memulihkan tema.
Slug dan versi tema dari backup harus tersedia pada registry yang dikompilasi;
opsi paket dimigrasikan ke schema versi tersebut sebelum disimpan. Backup lama
yang menunjuk paket yang sudah tidak tersedia ditolak agar tidak mengaktifkan
tema yang tidak dapat dirender.

Distribusi versi memakai lock tenant yang sama, memproses ID desa dalam urutan
deterministik, lalu memeriksa ulang slug dan status aktif sebelum memperbarui
snapshot paket. Snapshot opsi yang dipakai untuk migrasi juga dibandingkan
kembali dengan data terkini di dalam transaksi; jika tenant mengubah opsi
selama proses distribusi, transaksi ditolak agar nilai baru tidak tertimpa.
Dengan begitu, distribusi yang beradu dengan pergantian tema maupun penyimpanan
opsi tidak menulis ke baris yang salah atau memakai hasil migrasi kedaluwarsa.

## 7. Paket yang terdaftar

- `arunika@1.0.0`
- `cakrawala@1.0.0`
- `samudra@1.0.0`
- `songket@1.0.0`
- `senja@1.0.0`

Tes `registry.test.ts` memeriksa identitas manifest, surface, widget, dan konfigurasi. Tes `isolation.test.ts` menjaga agar stylesheet tema tidak bocor ke root layout. Tes `route-coverage.test.ts` memastikan route publik memakai adapter tema yang disetujui.

## Integrasi surface pada route publik

Route publik yang memakai header/footer bersama membungkus konten halaman dengan
`PublicThemeSurface` dari `src/app/public-theme-surface.tsx`. Boundary ini
memuat tema tenant melalui `TemaRenderer`, lalu meneruskan salah satu dari enam
surface wajib: `beranda`, `profil`, `konten`, `data`, `media`, atau
`layanan`. Header dan footer tetap dirender satu kali oleh layout publik;
paket tema mengendalikan layout dan komposisi konten di antaranya.

Gunakan pemetaan berikut saat menambah route:
- `profil`: identitas, sejarah, visi-misi, wilayah, pemerintahan, potensi.
- `konten`: berita, pengumuman, agenda, informasi, dokumen publik.
- `data`: statistik, pembangunan, APBDes, transparansi, IDM.
- `media`: galeri foto, album, dan video.
- `layanan`: katalog layanan, layanan surat, kontak, dan pengaduan.

Halaman profil yang memiliki renderer native paket tetap menyiapkan
`ThemeProfilData` dari use case tenant, lalu ditempatkan di dalam surface
`profil`. Route yang memakai `PublicShell` atau `GalleryShell` tetap dapat
menggunakan boundary tema bawaan shell; pastikan nilai surface-nya eksplisit
dan sesuai jenis halaman.

## Bahasa visual surface per paket

Setiap renderer `pages.tsx` memilih class surface khusus dari stylesheet paket,
bukan hanya memasang atribut `data-surface`.

- **Cakrawala** memakai kanvas editorial terang, lebar konten berdasarkan fungsi,
  ruang antarbagian yang lapang, serta grid data/media yang lebih lebar.
- **Samudra** memakai kanvas teal gelap, pemisah garis aksen, panel minim bayangan,
  dan lebar berbeda untuk profil, konten, data, media, serta layanan.
- **Arunika** memakai kartu bertumpuk dengan bayangan lembut dan aksen warna
  per keluarga surface. Root layout selalu menandai identitas paket sebagai
  `data-tema="arunika"`; varian layout disimpan terpisah di `data-varian`.
  Hero beranda mengikuti mockup portal desa: gradasi ungu bertoken dengan
  foto udara di kanan dan kartu kepala desa berlatar terang; bila foto
  kepala desa tidak tersedia, kartu memakai ilustrasi pejabat tanpa muka,
  dan bila foto pemandangan tidak ada, hero memakai aset ilustrasi
  pemandangan desa universal. Beranda tersusun Layanan, Berita, Profil,
  Galeri, lalu strip statistik yang selalu tampil (metrik kosong tampil 0);
  Galeri selalu tampil dan memakai placeholder foto-belum-tersedia bila
  tidak ada foto. Footer native ungu gelap dengan siluet pohon dan pola
  dekoratif, terdaftar di registry sehingga dirender footer bersama.
- **Songket** memakai kanvas terang dengan panel zamrud pekat, aksen emas
  Melayu, pola geometris halus pada hero dan footer, kartu kaca, serta bento
  layanan. Setiap surface diberi latar dan ritme berbeda: profil bergaya
  dossier bergaris emas, konten bergaya editorial berkartu, data berkanvas
  lebar dengan tabel bernuansa zamrud, media berkanvas gelap, dan layanan
  berkanvas formulir dengan kontrol bertoken. Songket juga menyediakan
  renderer native per route untuk `profil`, `berita`, `statistik`, `galeri`,
  `detail album galeri`, dan `layanan surat`
  (`ThemeDefinition.profil/berita/statistik`); route tetap menyiapkan data
  dari use case yang sama, sehingga filter, paginasi, tabel, peta, dan aksi
  halaman seperti tombol cetak tidak hilang.
- **Senja** memakai kanvas krem hangat dengan panel senja bergradasi
  (sienna pekat ke amber), cakram matahari terbenam pada hero dan footer,
  kartu kaca, serta bento layanan. Setiap surface diberi latar dan ritme
  berbeda: profil bergaya dossier hangat, konten bergaya editorial
  berkartu, data berkanvas krem dengan tabel bernuansa oranye, media
  berkanvas gradasi senja muda, dan layanan berkanvas formulir dengan
  kontrol bertoken. Senja juga menyediakan renderer native per route untuk
  `profil`, `berita`, `statistik`, `galeri`, `detail album galeri`, dan
  `layanan surat` (`ThemeDefinition.profil/berita/statistik`); route tetap
  menyiapkan data dari use case yang sama, sehingga filter, paginasi,
  tabel, peta, dan aksi halaman seperti tombol cetak tidak hilang.

Kontrak ini dijaga oleh `surface-visuals.test.ts`. Pemetaan route ke surface
dijaga oleh `route-coverage.test.ts`. Perubahan tampilan visual tetap perlu
diverifikasi di browser pada desktop dan mobile karena tes tersebut memeriksa
kontrak source/CSS, bukan screenshot atau pixel rendering.

## Token tenant dan isolasi CSS

Boundary shell tambahan seperti dokumen publik, pengaduan, dan detail galeri juga
menerapkan token tenant pada latar, tipografi, header, tombol, kartu, serta footer.
Opsi visibilitas logo dihormati oleh header/footer bersama maupun shell tersebut.
Renderer paket menerima token hasil resolusi yang sama, termasuk override
Radius dan font heading dipakai langsung oleh ketiga paket. Mode gelap Arunika
menggunakan warna teks dan permukaan tenant untuk menjaga kontras; Cakrawala dan
Samudra juga mengambil latar panel khusus dari token `background`, bukan warna
statis yang mengabaikan konfigurasi tenant.
`warna_dasar` yang telah divalidasi, font heading, dan radius.

Token branding tenant (warna utama/sekunder/aksen, latar, surface, teks,
font heading, radius, dan varian layout) diterapkan pada boundary situs publik
`main[class*="site"]`, bukan pada `:root`. Dengan begitu, pilihan visual
satu tenant tidak mengubah halaman admin atau situs tenant lain yang dirender
dalam konteks yang sama. `PublicShell` dan `GalleryShell` juga menyelesaikan opsi melalui
`resolveTema` + `validasiOpsiTenant` sebelum membaca opsi tampilan, sama seperti
header dan renderer tema utama.

## Kontrak token Admin Desa

Lapisan token komponen Admin Desa disediakan oleh selector shell
`[data-desa="true"]` pada `src/app/globals.css`. Selector ini sengaja
terpisah dari boundary publik `--public-*`.
Komponen admin sebaiknya memakai token semantik berikut, bukan nilai warna
literal:

- `--admin-brand`, `--admin-brand-strong`, `--admin-brand-soft`,
  `--admin-brand-border` untuk aksi, state aktif, dan fokus.
- `--admin-page-bg`, `--admin-panel-bg`, `--admin-panel-muted` untuk
  kanvas dan permukaan.
- `--admin-ink`, `--admin-muted`, `--admin-line` untuk teks dan border.

Token mempunyai fallback ke fondasi warna aplikasi sehingga halaman yang
belum menyediakan branding tenant tetap memiliki tampilan yang stabil.
Jangan memakai token publik `--public-*` di halaman admin dan jangan
menaruh selector tema tenant pada `:root`.


## Preview katalog dan aset paket

Preview katalog memakai komponen layout, hero, beranda, serta footer paket yang benar-benar terdaftar di registry. Data preview bersifat ilustratif dan tidak mengakses atau menampilkan data tenant. Header preview mengikuti token layout (klasik/modern/ringkas) dan mode terang/gelap; shell browser preview tetap merupakan representasi, bukan screenshot situs tenant yang sedang berjalan.

Aset yang hanya dipakai satu tema harus berada di dalam direktori versi paket dan dirujuk dengan path relatif dari stylesheet/komponen paket. Jangan menaruh aset dekoratif tema di `public/images` atau stylesheet global bersama. Gambar preview katalog yang dibaca manifest tetap berada di `public/themes/<slug>/` agar dapat ditampilkan sebelum komponen paket dirender.

Setiap paket harus mempertahankan breakpoint responsif untuk tablet dan/atau ponsel pada stylesheet-nya. Kontrak responsive diperiksa bersama kontrak keenam surface; hasil visual tetap perlu diperiksa di browser pada ukuran desktop dan mobile sebelum tema dipublikasikan.
