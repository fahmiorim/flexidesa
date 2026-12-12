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
 * Halaman dalam paket `gotong@1.0.0`: Profil, Berita, Statistik, Galeri, dan
 * detail album. Papan tempel neo-brutalis: kepala seperti stiker miring, kartu bergaris tebal yang ditempel acak, dan agenda sebagai papan gelap.
 *
 * Isi dan perilaku (filter URL, anchor bab, pesan kosong) datang dari blok
 * bersama `halaman-edisi`; susunan, varian blok, dan letak kolom samping di
 * sini adalah milik paket ini. Gaya khasnya ada di `globals.css` (`.hal-gotong`).
 */

const FOTO = "/themes/gotong/sampul.svg";
const KADES = "/themes/gotong/kepala-desa.svg";

export function ProfilGotong(p: ThemeProfilData) {
  const nama = p.villageName ?? "Desa";
  return (
    <Halaman kelas="hal-gotong hal-gotong-profil">
      <Kepala
        varian="label"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Profil Desa" }]}
        eyebrow="Kenalan yuk!"
        judul={nama}
        deskripsi="Mengenal sejarah, arah pembangunan, wilayah, dan potensi desa."
      />
      <ProfilBab varian="pita" />
      <ProfilTentang p={p} fotoKades={KADES} varian="foto-kiri" fakta={"kartu"} />
      <ProfilVisiMisi p={p} varian="kartu" />
      <ProfilPotensi p={p} varian="ubin" />
      <div className="hal-baris">
        <ProfilWilayah p={p} varian="kartu" />
        <ProfilSarana p={p} varian="chip" />
      </div>
      <ProfilSejarah p={p} foto={FOTO} varian="garis-waktu" />
      <ProfilDataUmum p={p} varian="besar" />
    </Halaman>
  );
}

export function BeritaGotong(p: ThemeBeritaData) {
  return (
    <Halaman kelas="hal-gotong hal-gotong-berita">
      <Kepala
        varian="label"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Berita" }]}
        eyebrow="Papan Kabar"
        judul="Kabar Warga"
        deskripsi="Kabar terbaru, pengumuman, dan kegiatan dari pemerintah desa."
      />
      <BeritaKategori p={p} varian="pil" />
      <BeritaCari p={p} />
      <BeritaFilter p={p} />
      <BeritaUnggulan p={p} foto={FOTO} varian="potret" label="Lagi hangat" />
      <BeritaDaftar p={p} foto={FOTO} varian="mozaik" />
      <BeritaPaginasi p={p} />
      <div className="hal-baris">
        <BeritaAgenda p={p} varian="gelap" judul="Jadwal gotong royong" />
        <BeritaPopuler p={p} />
      </div>
    </Halaman>
  );
}

export function StatistikGotong(p: ThemeStatistikData) {
  return (
    <Halaman kelas="hal-gotong hal-gotong-statistik">
      <Kepala
        varian="label"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Statistik" }]}
        eyebrow="Hitung-hitungan"
        judul="Angka Warga"
        deskripsi="Data kependudukan dan anggaran desa yang dibuka untuk warga."
        aksi={<StatCetak p={p} />}
      />
      <StatRingkas p={p} varian="besar" />
      <StatAnggaran p={p} varian="gelap" />
      <StatRincian p={p} varian="kolom" />
      <StatDusun p={p} varian="kartu" />
      <StatBantuan p={p} />
      <StatPeta p={p} varian="lebar" />
    </Halaman>
  );
}

export function GaleriGotong(p: ThemeGaleriData) {
  return (
    <Halaman kelas="hal-gotong hal-gotong-galeri">
      <Kepala
        varian="label"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Galeri" }]}
        eyebrow="Album Warga"
        judul="Galeri"
        deskripsi={ringkasGaleri(p)}
      />
      <GaleriTab p={p} varian="pil" />
      <GaleriKategori p={p} varian="pil" />
      <GaleriCari p={p} />
      <GaleriKosong p={p} />
      <GaleriAlbum p={p} foto={FOTO} varian="polaroid" />
      <GaleriFoto p={p} foto={FOTO} varian="pita" />
      <GaleriVideo p={p} varian="kisi" />
    </Halaman>
  );
}

export function AlbumGotong(p: ThemeAlbumDetailData) {
  return (
    <Halaman kelas="hal-gotong hal-gotong-album">
      <Kepala
        varian="label"
        jejak={jejakAlbum(p)}
        eyebrow={eyebrowAlbum(p)}
        judul={p.album.nama}
        deskripsi={p.album.keterangan ?? undefined}
      />
      <AlbumIsi p={p} foto={FOTO} varian="kisi" />
    </Halaman>
  );
}
