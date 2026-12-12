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
 * Halaman dalam paket `rimba@1.0.0`: Profil, Berita, Statistik, Galeri, dan
 * detail album. Catatan lapangan di hutan: pita kepala gelap beraksen lime, peta bab di kiri, sejarah sebagai jejak, dan kabar sebagai linimasa.
 *
 * Isi dan perilaku (filter URL, anchor bab, pesan kosong) datang dari blok
 * bersama `halaman-edisi`; susunan, varian blok, dan letak kolom samping di
 * sini adalah milik paket ini. Gaya khasnya ada di `globals.css` (`.hal-rimba`).
 */

const FOTO = "/themes/rimba/sampul.svg";
const KADES = "/themes/rimba/kepala-desa.svg";

export function ProfilRimba(p: ThemeProfilData) {
  const nama = p.villageName ?? "Desa";
  return (
    <Halaman kelas="hal-rimba hal-rimba-profil">
      <Kepala
        varian="pita"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Profil Desa" }]}
        eyebrow="Jejak Desa"
        judul={nama}
        deskripsi="Mengenal sejarah, arah pembangunan, wilayah, dan potensi desa."
      />
      <div className="hal-tata" data-tata="kiri">
        <div className="hal-utama">
          <ProfilSejarah p={p} foto={FOTO} varian="garis-waktu" judul="Jejak dari masa ke masa" />
          <ProfilTentang p={p} fotoKades={KADES} varian="foto-kanan" fakta={"daftar"} />
          <ProfilPotensi p={p} varian="daftar" judul="Catatan lapangan" />
          <ProfilWilayah p={p} varian="kartu" />
          <ProfilVisiMisi p={p} varian="tumpuk" />
          <ProfilSarana p={p} varian="dua" />
          <ProfilDataUmum p={p} varian="besar" />
        </div>
        <aside className="hal-samping">
          <ProfilBab varian="samping" judul="Peta bab" />
        </aside>
      </div>
    </Halaman>
  );
}

export function BeritaRimba(p: ThemeBeritaData) {
  return (
    <Halaman kelas="hal-rimba hal-rimba-berita">
      <Kepala
        varian="pita"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Berita" }]}
        eyebrow="Catatan Lapangan"
        judul="Kabar Rimba"
        deskripsi="Kabar terbaru, pengumuman, dan kegiatan dari pemerintah desa."
      />
      <div className="hal-tata" data-tata="kiri">
        <div className="hal-utama">
          <BeritaCari p={p} />
          <BeritaFilter p={p} />
          <BeritaUnggulan p={p} foto={FOTO} varian="split" />
          <BeritaDaftar p={p} foto={FOTO} varian="garis-waktu" />
          <BeritaPaginasi p={p} />
        </div>
        <aside className="hal-samping">
          <BeritaKategori p={p} varian="daftar" judul="Jejak" />
          <BeritaPopuler p={p} />
        </aside>
      </div>
      <BeritaAgenda p={p} varian="gelap" />
    </Halaman>
  );
}

export function StatistikRimba(p: ThemeStatistikData) {
  return (
    <Halaman kelas="hal-rimba hal-rimba-statistik">
      <Kepala
        varian="pita"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Statistik" }]}
        eyebrow="Sensus Lapangan"
        judul="Statistik Desa"
        deskripsi="Data kependudukan dan anggaran desa yang dibuka untuk warga."
        aksi={<StatCetak p={p} />}
      />
      <div className="hal-tata" data-tata="kiri">
        <div className="hal-utama">
          <StatRingkas p={p} varian="daftar" />
          <StatPeta p={p} varian="samping" />
          <StatRincian p={p} varian="batang" />
          <StatDusun p={p} varian="tabel" />
        </div>
        <aside className="hal-samping">
          <StatAnggaran p={p} varian="gelap" />
          <StatBantuan p={p} />
        </aside>
      </div>
    </Halaman>
  );
}

export function GaleriRimba(p: ThemeGaleriData) {
  return (
    <Halaman kelas="hal-rimba hal-rimba-galeri">
      <Kepala
        varian="pita"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Galeri" }]}
        eyebrow="Lensa Rimba"
        judul="Galeri"
        deskripsi={ringkasGaleri(p)}
      />
      <GaleriTab p={p} varian="garis" />
      <GaleriKategori p={p} varian="pil" />
      <GaleriCari p={p} />
      <GaleriKosong p={p} />
      <GaleriFoto p={p} foto={FOTO} varian="besar" />
      <GaleriAlbum p={p} foto={FOTO} varian="daftar" />
      <GaleriVideo p={p} varian="kisi" />
    </Halaman>
  );
}

export function AlbumRimba(p: ThemeAlbumDetailData) {
  return (
    <Halaman kelas="hal-rimba hal-rimba-album">
      <Kepala
        varian="pita"
        jejak={jejakAlbum(p)}
        eyebrow={eyebrowAlbum(p)}
        judul={p.album.nama}
        deskripsi={p.album.keterangan ?? undefined}
      />
      <AlbumIsi p={p} foto={FOTO} varian="cerita" />
    </Halaman>
  );
}
