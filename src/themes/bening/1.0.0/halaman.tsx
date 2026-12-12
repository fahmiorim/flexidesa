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
 * Halaman dalam paket `bening@1.0.0`: Profil, Berita, Statistik, Galeri, dan
 * detail album. Direktori teks yang lapang: satu kolom, garis tipis, tanpa foto besar, daftar bernomor dan tabel polos.
 *
 * Isi dan perilaku (filter URL, anchor bab, pesan kosong) datang dari blok
 * bersama `halaman-edisi`; susunan, varian blok, dan letak kolom samping di
 * sini adalah milik paket ini. Gaya khasnya ada di `globals.css` (`.hal-bening`).
 */

const FOTO = "/themes/bening/sampul.svg";
const KADES = "/themes/bening/kepala-desa.svg";

export function ProfilBening(p: ThemeProfilData) {
  const nama = p.villageName ?? "Desa";
  return (
    <Halaman kelas="hal-bening hal-bening-profil">
      <Kepala
        varian="garis"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Profil Desa" }]}
        eyebrow="Profil"
        judul={nama}
        deskripsi="Mengenal sejarah, arah pembangunan, wilayah, dan potensi desa."
      />
      <ProfilBab varian="nomor" />
      <ProfilTentang p={p} fotoKades={KADES} varian="tanpa-foto" fakta={"daftar"} />
      <ProfilSejarah p={p} foto={FOTO} varian="teks" />
      <ProfilVisiMisi p={p} varian="tumpuk" />
      <ProfilWilayah p={p} varian="daftar" />
      <ProfilPotensi p={p} varian="daftar" />
      <ProfilSarana p={p} varian="chip" />
      <ProfilDataUmum p={p} varian="pita" />
    </Halaman>
  );
}

export function BeritaBening(p: ThemeBeritaData) {
  return (
    <Halaman kelas="hal-bening hal-bening-berita">
      <Kepala
        varian="garis"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Berita" }]}
        eyebrow="Indeks"
        judul="Berita"
        deskripsi="Kabar terbaru, pengumuman, dan kegiatan dari pemerintah desa."
      />
      <BeritaCari p={p} />
      <BeritaKategori p={p} varian="tab" />
      <BeritaFilter p={p} />
      <BeritaUnggulan p={p} foto={FOTO} varian="teks" label="Terbaru" />
      <BeritaDaftar p={p} foto={FOTO} varian="judul" />
      <BeritaPaginasi p={p} />
      <div className="hal-baris">
        <BeritaPopuler p={p} />
        <BeritaAgenda p={p} varian="baris" />
      </div>
    </Halaman>
  );
}

export function StatistikBening(p: ThemeStatistikData) {
  return (
    <Halaman kelas="hal-bening hal-bening-statistik">
      <Kepala
        varian="garis"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Statistik" }]}
        eyebrow="Angka"
        judul="Statistik"
        deskripsi="Data kependudukan dan anggaran desa yang dibuka untuk warga."
        aksi={<StatCetak p={p} />}
      />
      <StatRingkas p={p} varian="daftar" />
      <StatRincian p={p} varian="tabel" />
      <StatDusun p={p} varian="tabel" />
      <div className="hal-baris">
        <StatAnggaran p={p} varian="tabel" />
        <StatBantuan p={p} />
      </div>
      <StatPeta p={p} varian="lebar" />
    </Halaman>
  );
}

export function GaleriBening(p: ThemeGaleriData) {
  return (
    <Halaman kelas="hal-bening hal-bening-galeri">
      <Kepala
        varian="garis"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Galeri" }]}
        eyebrow="Arsip"
        judul="Galeri"
        deskripsi={ringkasGaleri(p)}
      />
      <GaleriTab p={p} varian="garis" />
      <GaleriCari p={p} />
      <GaleriKategori p={p} varian="tab" />
      <GaleriKosong p={p} />
      <GaleriAlbum p={p} foto={FOTO} varian="daftar" />
      <GaleriFoto p={p} foto={FOTO} varian="kontak" />
      <GaleriVideo p={p} varian="daftar" />
    </Halaman>
  );
}

export function AlbumBening(p: ThemeAlbumDetailData) {
  return (
    <Halaman kelas="hal-bening hal-bening-album">
      <Kepala
        varian="garis"
        jejak={jejakAlbum(p)}
        eyebrow={eyebrowAlbum(p)}
        judul={p.album.nama}
        deskripsi={p.album.keterangan ?? undefined}
      />
      <AlbumIsi p={p} foto={FOTO} varian="kontak" />
    </Halaman>
  );
}
