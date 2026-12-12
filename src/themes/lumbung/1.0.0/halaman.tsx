import {
  AlbumIsi,
  BeritaAgenda,
  BeritaCari,
  BeritaDaftar,
  BeritaFilter,
  BeritaKategori,
  BeritaPaginasi,
  BeritaPopuler,
  BeritaUnggulan,
  eyebrowAlbum,
  GaleriAlbum,
  GaleriCari,
  GaleriFoto,
  GaleriKategori,
  GaleriKosong,
  GaleriTab,
  GaleriVideo,
  Halaman,
  jejakAlbum,
  Kepala,
  ProfilBab,
  ProfilDataUmum,
  ProfilPotensi,
  ProfilSarana,
  ProfilSejarah,
  ProfilTentang,
  ProfilVisiMisi,
  ProfilWilayah,
  ringkasGaleri,
  StatAnggaran,
  StatBantuan,
  StatCetak,
  StatDusun,
  StatPeta,
  StatRincian,
  StatRingkas,
} from "../../halaman-edisi";
import type {
  ThemeAlbumDetailData,
  ThemeBeritaData,
  ThemeGaleriData,
  ThemeProfilData,
  ThemeStatistikData,
} from "../../types";

/**
 * Halaman dalam paket `lumbung@1.0.0`: Profil, Berita, Statistik, Galeri, dan
 * detail album. Jurnal desa yang hangat: kepala berfoto lanskap, cerita sejarah sebagai linimasa, dan album warga bertingkat.
 *
 * Isi dan perilaku (filter URL, anchor bab, pesan kosong) datang dari blok
 * bersama `halaman-edisi`; susunan, varian blok, dan letak kolom samping di
 * sini adalah milik paket ini. Gaya khasnya ada di `globals.css` (`.hal-lumbung`).
 */

const FOTO = "/themes/lumbung/pemandangan-desa.webp";
const KADES = "/themes/lumbung/kepala-desa.svg";

export function ProfilLumbung(p: ThemeProfilData) {
  const nama = p.villageName ?? "Desa";
  return (
    <Halaman kelas="hal-lumbung hal-lumbung-profil">
      <Kepala
        varian="foto"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Profil Desa" }]}
        eyebrow="Cerita Desa"
        judul={nama}
        deskripsi="Mengenal sejarah, arah pembangunan, wilayah, dan potensi desa."
        gambarUrl={p.heroImageUrl ?? FOTO}
      />
      <ProfilBab varian="pita" />
      <ProfilTentang p={p} fotoKades={KADES} varian="foto-kiri" fakta={"kartu"} />
      <ProfilSejarah p={p} foto={FOTO} varian="garis-waktu" judul="Cerita dari masa ke masa" />
      <ProfilPotensi p={p} varian="ubin" />
      <ProfilVisiMisi p={p} varian="dua" />
      <div className="hal-baris">
        <ProfilWilayah p={p} varian="dua" />
        <ProfilSarana p={p} varian="dua" />
      </div>
      <ProfilDataUmum p={p} varian="kartu" />
    </Halaman>
  );
}

export function BeritaLumbung(p: ThemeBeritaData) {
  return (
    <Halaman kelas="hal-lumbung hal-lumbung-berita">
      <Kepala
        varian="foto"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Berita" }]}
        eyebrow="Kabar dari Kampung"
        judul="Berita Desa"
        deskripsi="Kabar terbaru, pengumuman, dan kegiatan dari pemerintah desa."
        gambarUrl={FOTO}
      />
      <div className="hal-tata" data-tata="kanan">
        <div className="hal-utama">
          <BeritaFilter p={p} />
          <BeritaUnggulan p={p} foto={FOTO} varian="split" label="Kisah pilihan" />
          <BeritaDaftar p={p} foto={FOTO} varian="kisi" />
          <BeritaPaginasi p={p} />
        </div>
        <aside className="hal-samping">
          <BeritaCari p={p} />
          <BeritaKategori p={p} varian="daftar" judul="Rubrik" />
          <BeritaAgenda p={p} varian="kartu" judul="Ruang temu warga" />
          <BeritaPopuler p={p} />
        </aside>
      </div>
    </Halaman>
  );
}

export function StatistikLumbung(p: ThemeStatistikData) {
  return (
    <Halaman kelas="hal-lumbung hal-lumbung-statistik">
      <Kepala
        varian="foto"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Statistik" }]}
        eyebrow="Warga Kita"
        judul="Statistik Desa"
        deskripsi="Data kependudukan dan anggaran desa yang dibuka untuk warga."
        aksi={<StatCetak p={p} />}
        gambarUrl={FOTO}
      />
      <StatRingkas p={p} varian="kartu" />
      <StatDusun p={p} varian="kartu" />
      <StatRincian p={p} varian="batang" />
      <div className="hal-baris">
        <StatAnggaran p={p} varian="kartu" />
        <StatBantuan p={p} />
      </div>
      <StatPeta p={p} varian="lebar" />
    </Halaman>
  );
}

export function GaleriLumbung(p: ThemeGaleriData) {
  return (
    <Halaman kelas="hal-lumbung hal-lumbung-galeri">
      <Kepala
        varian="foto"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Galeri" }]}
        eyebrow="Album Warga"
        judul="Galeri Desa"
        deskripsi={ringkasGaleri(p)}
        gambarUrl={FOTO}
      />
      <GaleriTab p={p} varian="pil" />
      <GaleriKategori p={p} varian="pil" />
      <GaleriCari p={p} />
      <GaleriKosong p={p} />
      <GaleriFoto p={p} foto={FOTO} varian="mozaik" />
      <GaleriAlbum p={p} foto={FOTO} varian="overlay" />
      <GaleriVideo p={p} varian="daftar" />
    </Halaman>
  );
}

export function AlbumLumbung(p: ThemeAlbumDetailData) {
  return (
    <Halaman kelas="hal-lumbung hal-lumbung-album">
      <Kepala
        varian="foto"
        jejak={jejakAlbum(p)}
        eyebrow={eyebrowAlbum(p)}
        judul={p.album.nama}
        deskripsi={p.album.keterangan ?? undefined}
        gambarUrl={p.album.sampulUrl ?? FOTO}
      />
      <AlbumIsi p={p} foto={FOTO} varian="mozaik" />
    </Halaman>
  );
}
