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
 * Halaman dalam paket `cakrawala@1.0.0`: Profil, Berita, Statistik, Galeri, dan
 * detail album. Dasbor layanan: kepala berupa panel kendali, kartu angka di atas, dan kisi bento yang membagi isi utama dengan panel ringkas.
 *
 * Isi dan perilaku (filter URL, anchor bab, pesan kosong) datang dari blok
 * bersama `halaman-edisi`; susunan, varian blok, dan letak kolom samping di
 * sini adalah milik paket ini. Gaya khasnya ada di `globals.css` (`.hal-cakrawala`).
 */

const FOTO = "/themes/cakrawala/sampul.svg";
const KADES = "/themes/cakrawala/kepala-desa.svg";

export function ProfilCakrawala(p: ThemeProfilData) {
  const nama = p.villageName ?? "Desa";
  return (
    <Halaman kelas="hal-cakrawala hal-cakrawala-profil">
      <Kepala
        varian="panel"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Profil Desa" }]}
        eyebrow="Profil Desa"
        judul={nama}
        deskripsi="Mengenal sejarah, arah pembangunan, wilayah, dan potensi desa."
      />
      <ProfilBab varian="pita" />
      <div className="hal-tata" data-tata="bento">
        <div className="hal-utama">
          <ProfilTentang p={p} fotoKades={KADES} varian="foto-kiri" fakta={"kartu"} />
          <ProfilDataUmum p={p} varian="besar" />
        </div>
      </div>
      <div className="hal-baris">
        <ProfilVisiMisi p={p} varian="kartu" />
        <ProfilWilayah p={p} varian="kartu" />
      </div>
      <ProfilPotensi p={p} varian="ubin" />
      <div className="hal-baris">
        <ProfilSarana p={p} varian="chip" />
        <ProfilSejarah p={p} foto={FOTO} varian="garis-waktu" />
      </div>
    </Halaman>
  );
}

export function BeritaCakrawala(p: ThemeBeritaData) {
  return (
    <Halaman kelas="hal-cakrawala hal-cakrawala-berita">
      <Kepala
        varian="panel"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Berita" }]}
        eyebrow="Pusat Informasi"
        judul="Berita Desa"
        deskripsi="Kabar terbaru, pengumuman, dan kegiatan dari pemerintah desa."
        samping={<BeritaCari p={p} />}
      />
      <BeritaKategori p={p} varian="tab" />
      <BeritaFilter p={p} />
      <div className="hal-tata" data-tata="bento">
        <div className="hal-utama">
          <BeritaUnggulan p={p} foto={FOTO} varian="overlay" />
          <BeritaPopuler p={p} judul="Paling dibaca" />
          <BeritaAgenda p={p} varian="kartu" />
        </div>
      </div>
      <BeritaDaftar p={p} foto={FOTO} varian="ringkas" />
      <BeritaPaginasi p={p} />
    </Halaman>
  );
}

export function StatistikCakrawala(p: ThemeStatistikData) {
  return (
    <Halaman kelas="hal-cakrawala hal-cakrawala-statistik">
      <Kepala
        varian="panel"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Statistik" }]}
        eyebrow="Dasbor Data"
        judul="Statistik Desa"
        deskripsi="Data kependudukan dan anggaran desa yang dibuka untuk warga."
        aksi={<StatCetak p={p} />}
      />
      <StatRingkas p={p} varian="kartu" />
      <div className="hal-tata" data-tata="bento">
        <div className="hal-utama">
          <StatRincian p={p} varian="kolom" />
          <StatAnggaran p={p} varian="gelap" />
          <StatBantuan p={p} />
        </div>
      </div>
      <StatPeta p={p} varian="samping" />
      <StatDusun p={p} varian="kartu" />
    </Halaman>
  );
}

export function GaleriCakrawala(p: ThemeGaleriData) {
  return (
    <Halaman kelas="hal-cakrawala hal-cakrawala-galeri">
      <Kepala
        varian="panel"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Galeri" }]}
        eyebrow="Media"
        judul="Galeri Desa"
        deskripsi={ringkasGaleri(p)}
        samping={<GaleriCari p={p} />}
      />
      <GaleriTab p={p} varian="segmen" />
      <GaleriKategori p={p} varian="pil" />
      <GaleriKosong p={p} />
      <GaleriAlbum p={p} foto={FOTO} varian="lebar" />
      <GaleriFoto p={p} foto={FOTO} varian="kisi" />
      <GaleriVideo p={p} varian="kisi" />
    </Halaman>
  );
}

export function AlbumCakrawala(p: ThemeAlbumDetailData) {
  return (
    <Halaman kelas="hal-cakrawala hal-cakrawala-album">
      <Kepala
        varian="panel"
        jejak={jejakAlbum(p)}
        eyebrow={eyebrowAlbum(p)}
        judul={p.album.nama}
        deskripsi={p.album.keterangan ?? undefined}
      />
      <AlbumIsi p={p} foto={FOTO} varian="kisi" />
    </Halaman>
  );
}
