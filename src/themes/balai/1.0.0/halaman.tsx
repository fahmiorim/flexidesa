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
  ProfilKades,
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
 * Halaman dalam paket `balai@1.0.0`: Profil, Berita, Statistik, Galeri, dan
 * detail album. Portal resmi: pita kepala biru tua bergaris emas, kolom navigasi di kiri seperti situs pemerintahan, tabel untuk data dan sarana.
 *
 * Isi dan perilaku (filter URL, anchor bab, pesan kosong) datang dari blok
 * bersama `halaman-edisi`; susunan, varian blok, dan letak kolom samping di
 * sini adalah milik paket ini. Gaya khasnya ada di `globals.css` (`.hal-balai`).
 */

const FOTO = "/themes/balai/pemandangan-desa.webp";
const KADES = "/themes/balai/kepala-desa.svg";

export function ProfilBalai(p: ThemeProfilData) {
  const nama = p.villageName ?? "Desa";
  return (
    <Halaman kelas="hal-balai hal-balai-profil">
      <Kepala
        varian="pita"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Profil Desa" }]}
        eyebrow="Profil Resmi Pemerintah Desa"
        judul={nama}
        deskripsi="Mengenal sejarah, arah pembangunan, wilayah, dan potensi desa."
      />
      <div className="hal-tata" data-tata="kiri">
        <div className="hal-utama">
          <ProfilTentang
            p={p}
            fotoKades={KADES}
            varian="tanpa-foto"
            fakta={"daftar"}
            eyebrow="Bab I"
          />
          <ProfilVisiMisi p={p} varian="tumpuk" eyebrow="Bab II" />
          <ProfilWilayah p={p} varian="daftar" eyebrow="Bab III" />
          <ProfilSarana p={p} varian="tabel" eyebrow="Bab IV" />
          <ProfilPotensi p={p} varian="daftar" eyebrow="Bab V" />
          <ProfilSejarah p={p} foto={FOTO} varian="teks" eyebrow="Bab VI" />
          <ProfilDataUmum p={p} varian="pita" eyebrow="Bab VII" />
        </div>
        <aside className="hal-samping">
          <ProfilBab varian="daftar-isi" judul="Daftar isi" />
          <ProfilKades p={p} foto={KADES} />
        </aside>
      </div>
    </Halaman>
  );
}

export function BeritaBalai(p: ThemeBeritaData) {
  return (
    <Halaman kelas="hal-balai hal-balai-berita">
      <Kepala
        varian="pita"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Berita" }]}
        eyebrow="Publikasi Resmi"
        judul="Berita & Siaran"
        deskripsi="Kabar terbaru, pengumuman, dan kegiatan dari pemerintah desa."
      />
      <div className="hal-tata" data-tata="kiri">
        <div className="hal-utama">
          <BeritaFilter p={p} />
          <BeritaUnggulan p={p} foto={FOTO} varian="lebar" label="Siaran utama" />
          <BeritaDaftar p={p} foto={FOTO} varian="daftar" />
          <BeritaPaginasi p={p} />
        </div>
        <aside className="hal-samping">
          <BeritaCari p={p} />
          <BeritaKategori p={p} varian="daftar" judul="Rubrik" />
          <BeritaAgenda p={p} varian="baris" judul="Agenda pemerintahan" />
          <BeritaPopuler p={p} />
        </aside>
      </div>
    </Halaman>
  );
}

export function StatistikBalai(p: ThemeStatistikData) {
  return (
    <Halaman kelas="hal-balai hal-balai-statistik">
      <Kepala
        varian="pita"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Statistik" }]}
        eyebrow="Data Resmi"
        judul="Statistik Desa"
        deskripsi="Data kependudukan dan anggaran desa yang dibuka untuk warga."
        aksi={<StatCetak p={p} />}
      />
      <StatRingkas p={p} varian="pita" />
      <div className="hal-tata" data-tata="kiri">
        <div className="hal-utama">
          <StatDusun p={p} varian="tabel" />
          <StatRincian p={p} varian="tabel" />
        </div>
        <aside className="hal-samping">
          <StatAnggaran p={p} varian="tabel" />
          <StatBantuan p={p} />
        </aside>
      </div>
      <StatPeta p={p} varian="samping" />
    </Halaman>
  );
}

export function GaleriBalai(p: ThemeGaleriData) {
  return (
    <Halaman kelas="hal-balai hal-balai-galeri">
      <Kepala
        varian="pita"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Galeri" }]}
        eyebrow="Dokumentasi Resmi"
        judul="Galeri Kegiatan"
        deskripsi={ringkasGaleri(p)}
      />
      <div className="hal-tata" data-tata="kiri">
        <div className="hal-utama">
          <GaleriKosong p={p} />
          <GaleriAlbum p={p} foto={FOTO} varian="daftar" />
          <GaleriFoto p={p} foto={FOTO} varian="kisi" />
          <GaleriVideo p={p} varian="daftar" />
        </div>
        <aside className="hal-samping">
          <GaleriTab p={p} varian="samping" />
          <GaleriCari p={p} />
          <GaleriKategori p={p} varian="daftar" />
        </aside>
      </div>
    </Halaman>
  );
}

export function AlbumBalai(p: ThemeAlbumDetailData) {
  return (
    <Halaman kelas="hal-balai hal-balai-album">
      <Kepala
        varian="pita"
        jejak={jejakAlbum(p)}
        eyebrow={eyebrowAlbum(p)}
        judul={p.album.nama}
        deskripsi={p.album.keterangan ?? undefined}
      />
      <AlbumIsi p={p} foto={FOTO} varian="kisi" />
    </Halaman>
  );
}
