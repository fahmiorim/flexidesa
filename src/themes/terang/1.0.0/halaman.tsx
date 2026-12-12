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
 * Halaman dalam paket `terang@1.0.0`: Profil, Berita, Statistik, Galeri, dan
 * detail album. Mudah dibaca: huruf besar, kontras tinggi, satu kolom, garis tebal, dan semua data sebagai daftar atau tabel.
 *
 * Isi dan perilaku (filter URL, anchor bab, pesan kosong) datang dari blok
 * bersama `halaman-edisi`; susunan, varian blok, dan letak kolom samping di
 * sini adalah milik paket ini. Gaya khasnya ada di `globals.css` (`.hal-terang`).
 */

const FOTO = "/themes/terang/pemandangan-desa.webp";
const KADES = "/themes/terang/kepala-desa.svg";

export function ProfilTerang(p: ThemeProfilData) {
  const nama = p.villageName ?? "Desa";
  return (
    <Halaman kelas="hal-terang hal-terang-profil">
      <Kepala
        varian="garis"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Profil Desa" }]}
        eyebrow="Profil Desa"
        judul={nama}
        deskripsi="Mengenal sejarah, arah pembangunan, wilayah, dan potensi desa."
      />
      <ProfilBab varian="nomor" />
      <ProfilDataUmum p={p} varian="pita" />
      <ProfilTentang p={p} fotoKades={KADES} varian="foto-kiri" fakta={"daftar"} />
      <ProfilVisiMisi p={p} varian="tumpuk" />
      <ProfilSejarah p={p} foto={FOTO} varian="teks" />
      <ProfilWilayah p={p} varian="daftar" />
      <ProfilPotensi p={p} varian="daftar" />
      <ProfilSarana p={p} varian="tabel" />
    </Halaman>
  );
}

export function BeritaTerang(p: ThemeBeritaData) {
  return (
    <Halaman kelas="hal-terang hal-terang-berita">
      <Kepala
        varian="garis"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Berita" }]}
        eyebrow="Berita"
        judul="Kabar Desa"
        deskripsi="Kabar terbaru, pengumuman, dan kegiatan dari pemerintah desa."
      />
      <BeritaCari p={p} />
      <BeritaKategori p={p} varian="tab" />
      <BeritaFilter p={p} />
      <BeritaUnggulan p={p} foto={FOTO} varian="teks" label="Berita utama" />
      <BeritaDaftar p={p} foto={FOTO} varian="daftar" />
      <BeritaPaginasi p={p} />
      <BeritaAgenda p={p} varian="baris" />
      <BeritaPopuler p={p} />
    </Halaman>
  );
}

export function StatistikTerang(p: ThemeStatistikData) {
  return (
    <Halaman kelas="hal-terang hal-terang-statistik">
      <Kepala
        varian="garis"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Statistik" }]}
        eyebrow="Data"
        judul="Statistik Desa"
        deskripsi="Data kependudukan dan anggaran desa yang dibuka untuk warga."
        aksi={<StatCetak p={p} />}
      />
      <StatRingkas p={p} varian="daftar" />
      <StatAnggaran p={p} varian="tabel" />
      <StatBantuan p={p} />
      <StatRincian p={p} varian="tabel" />
      <StatDusun p={p} varian="tabel" />
      <StatPeta p={p} varian="lebar" />
    </Halaman>
  );
}

export function GaleriTerang(p: ThemeGaleriData) {
  return (
    <Halaman kelas="hal-terang hal-terang-galeri">
      <Kepala
        varian="garis"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Galeri" }]}
        eyebrow="Foto & Video"
        judul="Galeri Desa"
        deskripsi={ringkasGaleri(p)}
      />
      <GaleriTab p={p} varian="segmen" />
      <GaleriCari p={p} />
      <GaleriKategori p={p} varian="tab" />
      <GaleriKosong p={p} />
      <GaleriAlbum p={p} foto={FOTO} varian="daftar" />
      <GaleriFoto p={p} foto={FOTO} varian="kisi" />
      <GaleriVideo p={p} varian="daftar" />
    </Halaman>
  );
}

export function AlbumTerang(p: ThemeAlbumDetailData) {
  return (
    <Halaman kelas="hal-terang hal-terang-album">
      <Kepala
        varian="garis"
        jejak={jejakAlbum(p)}
        eyebrow={eyebrowAlbum(p)}
        judul={p.album.nama}
        deskripsi={p.album.keterangan ?? undefined}
      />
      <AlbumIsi p={p} foto={FOTO} varian="kisi" />
    </Halaman>
  );
}
