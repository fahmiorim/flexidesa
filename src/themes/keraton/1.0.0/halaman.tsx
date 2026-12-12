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
 * Halaman dalam paket `keraton@1.0.0`: Profil, Berita, Statistik, Galeri, dan
 * detail album. Pendopo simetris: kepala tengah berornamen emas, semua bagian rata tengah, dan blok gelap sogan sebagai saka di tengah halaman.
 *
 * Isi dan perilaku (filter URL, anchor bab, pesan kosong) datang dari blok
 * bersama `halaman-edisi`; susunan, varian blok, dan letak kolom samping di
 * sini adalah milik paket ini. Gaya khasnya ada di `globals.css` (`.hal-keraton`).
 */

const FOTO = "/themes/keraton/sampul.svg";
const KADES = "/themes/keraton/kepala-desa.svg";

export function ProfilKeraton(p: ThemeProfilData) {
  const nama = p.villageName ?? "Desa";
  return (
    <Halaman kelas="hal-keraton hal-keraton-profil">
      <Kepala
        varian="tengah"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Profil Desa" }]}
        eyebrow="Serat Profil"
        judul={nama}
        deskripsi="Mengenal sejarah, arah pembangunan, wilayah, dan potensi desa."
      />
      <ProfilBab varian="daftar-isi" />
      <ProfilTentang p={p} fotoKades={KADES} varian="tengah" fakta={"pita"} />
      <ProfilVisiMisi p={p} varian="kutipan" />
      <ProfilSejarah p={p} foto={FOTO} varian="split" />
      <div className="hal-baris">
        <ProfilWilayah p={p} varian="daftar" />
        <ProfilSarana p={p} varian="dua" />
      </div>
      <ProfilPotensi p={p} varian="kisi" />
      <ProfilDataUmum p={p} varian="pita" />
    </Halaman>
  );
}

export function BeritaKeraton(p: ThemeBeritaData) {
  return (
    <Halaman kelas="hal-keraton hal-keraton-berita">
      <Kepala
        varian="tengah"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Berita" }]}
        eyebrow="Pawartos"
        judul="Kabar Desa"
        deskripsi="Kabar terbaru, pengumuman, dan kegiatan dari pemerintah desa."
      />
      <BeritaKategori p={p} varian="tab" />
      <BeritaCari p={p} />
      <BeritaFilter p={p} />
      <BeritaUnggulan p={p} foto={FOTO} varian="teks" label="Warta utama" />
      <BeritaDaftar p={p} foto={FOTO} varian="kisi3" />
      <BeritaPaginasi p={p} />
      <BeritaAgenda p={p} varian="gelap" judul="Pahargyan & agenda" />
      <BeritaPopuler p={p} />
    </Halaman>
  );
}

export function StatistikKeraton(p: ThemeStatistikData) {
  return (
    <Halaman kelas="hal-keraton hal-keraton-statistik">
      <Kepala
        varian="tengah"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Statistik" }]}
        eyebrow="Cacah Warga"
        judul="Statistik Desa"
        deskripsi="Data kependudukan dan anggaran desa yang dibuka untuk warga."
        aksi={<StatCetak p={p} />}
      />
      <StatRingkas p={p} varian="pita" />
      <div className="hal-baris">
        <StatAnggaran p={p} varian="gelap" />
        <StatBantuan p={p} />
      </div>
      <StatRincian p={p} varian="batang" />
      <StatDusun p={p} varian="tabel" />
      <StatPeta p={p} varian="lebar" />
    </Halaman>
  );
}

export function GaleriKeraton(p: ThemeGaleriData) {
  return (
    <Halaman kelas="hal-keraton hal-keraton-galeri">
      <Kepala
        varian="tengah"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Galeri" }]}
        eyebrow="Pameran"
        judul="Galeri Desa"
        deskripsi={ringkasGaleri(p)}
      />
      <GaleriTab p={p} varian="segmen" />
      <GaleriKategori p={p} varian="tab" />
      <GaleriCari p={p} />
      <GaleriKosong p={p} />
      <GaleriAlbum p={p} foto={FOTO} varian="bingkai" />
      <GaleriFoto p={p} foto={FOTO} varian="kisi" />
      <GaleriVideo p={p} varian="kisi" />
    </Halaman>
  );
}

export function AlbumKeraton(p: ThemeAlbumDetailData) {
  return (
    <Halaman kelas="hal-keraton hal-keraton-album">
      <Kepala
        varian="tengah"
        jejak={jejakAlbum(p)}
        eyebrow={eyebrowAlbum(p)}
        judul={p.album.nama}
        deskripsi={p.album.keterangan ?? undefined}
      />
      <AlbumIsi p={p} foto={FOTO} varian="kisi" />
    </Halaman>
  );
}
