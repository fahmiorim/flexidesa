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
 * Halaman dalam paket `praja@1.0.0`: Profil, Berita, Statistik, Galeri, dan
 * detail album. Portal transparansi: garis kepala tegas, anggaran dan tabel tampil paling depan, siaran pers ringkas dengan kolom agenda di kanan.
 *
 * Isi dan perilaku (filter URL, anchor bab, pesan kosong) datang dari blok
 * bersama `halaman-edisi`; susunan, varian blok, dan letak kolom samping di
 * sini adalah milik paket ini. Gaya khasnya ada di `globals.css` (`.hal-praja`).
 */

const FOTO = "/themes/praja/sampul.svg";
const KADES = "/themes/praja/kepala-desa.svg";

export function ProfilPraja(p: ThemeProfilData) {
  const nama = p.villageName ?? "Desa";
  return (
    <Halaman kelas="hal-praja hal-praja-profil">
      <Kepala
        varian="garis"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Profil Desa" }]}
        eyebrow="Profil Pemerintahan"
        judul={nama}
        deskripsi="Mengenal sejarah, arah pembangunan, wilayah, dan potensi desa."
      />
      <ProfilBab varian="nomor" />
      <ProfilTentang p={p} fotoKades={KADES} varian="foto-kanan" fakta={"daftar"} />
      <ProfilDataUmum p={p} varian="pita" />
      <ProfilVisiMisi p={p} varian="dua" />
      <ProfilWilayah p={p} varian="daftar" />
      <ProfilSarana p={p} varian="tabel" />
      <ProfilPotensi p={p} varian="daftar" />
      <ProfilSejarah p={p} foto={FOTO} varian="teks" />
    </Halaman>
  );
}

export function BeritaPraja(p: ThemeBeritaData) {
  return (
    <Halaman kelas="hal-praja hal-praja-berita">
      <Kepala
        varian="garis"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Berita" }]}
        eyebrow="Siaran Pers"
        judul="Berita Pemerintahan"
        deskripsi="Kabar terbaru, pengumuman, dan kegiatan dari pemerintah desa."
      />
      <div className="hal-tata" data-tata="kanan">
        <div className="hal-utama">
          <BeritaCari p={p} />
          <BeritaKategori p={p} varian="tab" />
          <BeritaFilter p={p} />
          <BeritaUnggulan p={p} foto={FOTO} varian="teks" label="Siaran pers" />
          <BeritaDaftar p={p} foto={FOTO} varian="ringkas" />
          <BeritaPaginasi p={p} />
        </div>
        <aside className="hal-samping">
          <BeritaAgenda p={p} varian="baris" judul="Agenda resmi" />
          <BeritaPopuler p={p} />
        </aside>
      </div>
    </Halaman>
  );
}

export function StatistikPraja(p: ThemeStatistikData) {
  return (
    <Halaman kelas="hal-praja hal-praja-statistik">
      <Kepala
        varian="garis"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Statistik" }]}
        eyebrow="Transparansi"
        judul="Data & Anggaran"
        deskripsi="Data kependudukan dan anggaran desa yang dibuka untuk warga."
        aksi={<StatCetak p={p} />}
      />
      <StatAnggaran p={p} varian="tabel" judul="Anggaran desa terbuka" />
      <div className="hal-baris">
        <StatRingkas p={p} varian="kartu" />
        <StatBantuan p={p} />
      </div>
      <StatRincian p={p} varian="tabel" />
      <StatDusun p={p} varian="tabel" />
      <StatPeta p={p} varian="samping" />
    </Halaman>
  );
}

export function GaleriPraja(p: ThemeGaleriData) {
  return (
    <Halaman kelas="hal-praja hal-praja-galeri">
      <Kepala
        varian="garis"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Galeri" }]}
        eyebrow="Dokumentasi"
        judul="Galeri Pemerintahan"
        deskripsi={ringkasGaleri(p)}
      />
      <GaleriTab p={p} varian="garis" />
      <GaleriCari p={p} />
      <GaleriKategori p={p} varian="tab" />
      <GaleriKosong p={p} />
      <GaleriAlbum p={p} foto={FOTO} varian="daftar" />
      <GaleriFoto p={p} foto={FOTO} varian="kisi" />
      <GaleriVideo p={p} varian="daftar" />
    </Halaman>
  );
}

export function AlbumPraja(p: ThemeAlbumDetailData) {
  return (
    <Halaman kelas="hal-praja hal-praja-album">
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
