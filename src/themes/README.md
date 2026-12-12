# Arsitektur Theme Engine FlexiDesa

Theme Engine hanya punya dua bagian: **paket kode tema** dan **pilihan tema tenant**. Tidak ada katalog database, versi, status terbit, atau penyuntingan warna.

**Desa hanya memilih tema.** Warna, font, dan susunan halaman sepenuhnya ditentukan paket tema, agar semua desa yang memakai tema yang sama tampil konsisten. Logo dan foto desa tetap berasal dari Identitas Desa.

## 1. Batas tanggung jawab

- **Paket kode** berada di `src/themes/<slug>/`: komponen React, CSS, aset, dan `manifest.json`. Paket dikompilasi bersama aplikasi.
- **Registry** berada di `src/themes/registry.ts`: satu-satunya allowlist yang memetakan slug ke komponen yang sudah dikompilasi. Jangan membuat dynamic import dari slug database.
- **Tema tersedia** adalah semua paket di registry. Super Admin → Tema hanya menampilkan daftar itu; tidak ada form tambah, status, atau versi.
- **Pilihan tenant** disimpan pada baris `theme` per `villageId`: hanya slug, nama, dan flag aktif. Token tampilan dibaca dari `manifest.json` paket lewat `src/themes/tokens.ts`.
- **Renderer** berada di `src/themes/renderer.tsx`: menyelesaikan tema melalui registry, lalu merender layout dan surface dengan token tema.

## 2. Struktur paket

Setiap tema harus memiliki struktur minimal berikut:

```text
src/themes/<slug>/
├── manifest.json
├── layout.tsx
├── pages.tsx
└── assets/
```

Folder versi lama (`<slug>/1.0.0/`) tetap didukung sebagai lokasi berkas; versi itu bukan lagi bagian dari model data.

Komponen seperti hero, footer, beranda, dan profil boleh dipisah menjadi file tersendiri. Semua aset visual dan CSS khusus tema harus tetap berada di direktori paketnya.

## 3. Kontrak manifest

`manifest.json` mendeskripsikan identitas paket, enam surface wajib, path preview opsional, dan isian `katalog` (nama, kategori, deskripsi, tag, token) yang dibaca langsung sebagai metadata dan token tema. Identitas `slug` manifest harus sama persis dengan kunci registry.

Paket tidak membawa `config.json`. Perilaku yang dulu berupa opsi kini tetap: pintasan masuk selalu tampil, jam dan strip statistik opsional tidak ada, daftar pembangunan/pengaduan memakai 10 item per halaman, dan foto kosong memakai placeholder bawaan paket.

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

## 6. Cara menambahkan tema baru

1. Buat direktori tema, misalnya `src/themes/nirwana/1.0.0/`.
2. Salin kontrak paket, lalu perbarui `manifest.json`.
3. Implementasikan layout, enam surface, stylesheet, dan aset.
4. Tambahkan import eksplisit serta entri slug ke `src/themes/registry.ts`.
5. Tambahkan atau perbarui tes kontrak dan tes isolasi.
6. Buat preview yang sesuai dengan tampilan aktual paket.
7. Deploy. Tema langsung muncul di Super Admin → Tema dan dapat dipasang ke desa tanpa langkah tambahan.

## Pergantian tema

Provisioning tenant merupakan jalur tulis khusus: baris desa, fondasi tenant,
dan tema bawaan dibuat dalam satu transaksi yang sama. Jika tema dipilih saat
membuat tenant, slug/nama baris tema fondasi diperbarui sebelum transaksi
di-commit.

Semua jalur pergantian tema (konsol Super Admin maupun Pengaturan Desa)
mengunci baris induk desa di dalam transaksi sebelum mengganti tema aktif, lalu
membandingkan ulang ID tema aktif yang dibaca sebelumnya. Ini mencegah dua
pergantian bersamaan meninggalkan lebih dari satu tema aktif.

Restore backup desa juga mengunci baris induk tenant sebelum memulihkan tema.
Slug tema dari backup wajib tersedia di registry; kolom `versi`/`opsi` dari
backup lama diabaikan.

## 7. Tema yang terdaftar

- `arunika` — modern profesional, aksen ungu.
- `lumbung` — hangat & lokal: hijau hutan, krem, kunyit, judul serif.
- `balai` — formal pemerintahan: navy, emas, aksen merah-putih, judul sans tebal.
- `bening` — minimalis dan ringan: putih bersih, satu aksen teal, garis tipis tanpa bayangan, hero tanpa foto. Untuk sinyal lemah/HP murah atau desa yang belum punya foto bagus.
- `terang` — kontras tinggi ramah lansia: hitam-putih-kuning dengan aksen biru tua, huruf dan tombol besar, tautan bergaris bawah, tidak ada teks di atas foto.
- `pesisir` — bahari untuk desa pantai/nelayan: biru laut, pasir hangat, aksen koral, hero foto penuh dengan garis gelombang, kartu membulat lembut.
- `wastra` — budaya bernuansa kain nusantara: marun, emas, krem, pola kawung halus, judul serif, foto desa dalam bingkai lengkung. Untuk desa adat/desa wisata budaya.
- `warta` — bergaya koran desa: kertas krem, tinta hitam, aksen merah, kop nama desa bergaris ganda, judul serif, sudut tajam. Untuk desa yang rajin menerbitkan berita.
- `senja` — sinematis bernuansa matahari terbenam: hero foto penuh berselimut gradasi indigo–magenta, judul di tengah dengan nama desa bergradasi jingga–merah muda, kartu kaca, sudut membulat besar. Untuk desa wisata.
- `gotong` — ceria bergaya neo-brutalis: kuning, biru kobalt, merah muda, garis hitam tebal dengan bayangan tegas, stiker miring, foto dalam bingkai tebal, pita berjalan. Untuk desa dengan banyak kegiatan warga dan pemuda.
- `cakrawala` — modern bergaya dasbor layanan: hero bento berisi sambutan navy berpola grid, foto desa, kepala desa, dan status layanan surat; biru langit dengan aksen mint. Untuk desa yang menonjolkan pelayanan digital.
- `rimba` — gelap dan imersif bernuansa hutan tropis: hero hijau rimba dengan pendar limau, nama desa serif miring, foto dalam bingkai berbentuk daun; halaman dalam tetap terang. Untuk desa wisata alam dan ekowisata.
- `kenanga` — anggun dan lembut bergaya editorial: gradasi krem ke lila, judul serif, foto dalam jendela melengkung berbingkai garis persik. Untuk desa yang ingin tampil hangat dan ramah keluarga.
- `sawah` — pedesaan agraris bernuansa sawah berundak: hijau padi, kuning gabah, krem tanah, garis pematang, foto lanskap membentang dengan kartu sambutan membulat; beranda tersusun berpetak. Untuk desa pertanian dan lumbung pangan.
- `keraton` — budaya bergaya pendopo keraton: coklat sogan, hitam, emas, hero gelap simetris dengan foto dalam bingkai gapura emas, judul serif; beranda simetris dengan saka layanan di tengah. Untuk desa adat, budaya, dan wisata sejarah.
- `praja` — pemerintahan yang tegas dan transparan: biru toska, putih, aksen jingga, sudut tajam, hero dengan pita info kepala desa dan status layanan; beranda dibuka dengan laporan anggaran. Untuk desa yang menonjolkan keterbukaan informasi publik.

Slug lain yang masih ada di katalog
tenant ditolak `resolveTema` dan situsnya dirender dengan komponen bersama,
sehingga paket tema tambahan harus benar-benar ditambahkan ke registry sebelum
dapat dipakai.

Tes `registry.test.ts` memeriksa identitas manifest dan surface. Tes `isolation.test.ts` menjaga agar stylesheet tema tidak bocor ke root layout. Tes `route-coverage.test.ts` memastikan route publik memakai adapter tema yang disetujui.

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
- **Lumbung** memakai kanvas krem, kartu membulat bergaris krem, dan fokus
  kunyit. Hero berupa foto desa besar dalam bingkai membulat dengan judul
  serif dan foto kepala desa bergaya polaroid. Beranda tersusun Akses cepat
  (enam pintasan), Kabar Desa (berita, pengumuman, agenda), Data &
  Transparansi (statistik, APBDes, IDM), dan Tentang Desa (sambutan, profil,
  galeri). Agenda dan ringkasan APBDes masuk lewat field opsional
  `agenda`/`apbdes` di `ThemeBerandaData`. Footer hijau gelap tanpa tautan
  kabupaten atau media sosial yang di-hardcode.
  Halaman Profil, Berita, Statistik, Galeri, dan detail album juga native
  (`profil.tsx`, `berita.tsx`, `statistik.tsx`, `galeri.tsx`) dengan spanduk
  foto membulat dan bahan bersama di `ui.tsx`. Parameter URL (`q`,
  `kategori`, `page`, `tipe`) dan anchor bab profil sama dengan halaman
  bersama.

Kontrak ini dijaga oleh `surface-visuals.test.ts`. Pemetaan route ke surface
dijaga oleh `route-coverage.test.ts`. Perubahan tampilan visual tetap perlu
diverifikasi di browser pada desktop dan mobile karena tes tersebut memeriksa
kontrak source/CSS, bukan screenshot atau pixel rendering.

## Token tenant dan isolasi CSS

Boundary shell tambahan seperti dokumen publik, pengaduan, dan detail galeri juga
menerapkan token tenant pada latar, tipografi, header, tombol, kartu, serta footer.
Renderer paket menerima token hasil resolusi yang sama; radius dan font heading
dipakai langsung oleh paket. Mode gelap Arunika menggunakan warna teks dan
permukaan dari token tema untuk menjaga kontras.

Token tema (warna utama/sekunder/aksen, latar, surface, teks,
font heading, radius, dan varian layout) diterapkan pada boundary situs publik
`main[class*="site"]`, bukan pada `:root`. Dengan begitu, pilihan visual
satu tenant tidak mengubah halaman admin atau situs tenant lain yang dirender
dalam konteks yang sama. `PublicShell` dan `GalleryShell` memakai token yang sama
dari `muatTemaPublik`, tanpa opsi tampilan per desa.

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
