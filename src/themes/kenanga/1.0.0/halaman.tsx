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
 * Halaman dalam paket `kenanga@1.0.0`: Profil, Berita, Statistik, Galeri, dan
 * detail album. Majalah keluarga: kepala berpanel foto lembut, judul tengah, kutipan besar, dan kabar berselang-seling kiri-kanan.
 *
 * Isi dan perilaku (filter URL, anchor bab, pesan kosong) datang dari blok
 * bersama `halaman-edisi`; susunan, varian blok, dan letak kolom samping di
 * sini adalah milik paket ini. Gaya khasnya ada di `globals.css` (`.hal-kenanga`).
 */

const FOTO = "/themes/kenanga/sampul.svg";
const KADES = "/themes/kenanga/kepala-desa.svg";

export function ProfilKenanga(p: ThemeProfilData) {
  const nama = p.villageName ?? "Desa";
  return (
    <Halaman kelas="hal-kenanga hal-kenanga-profil">
      <Kepala
        varian="panel"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Profil Desa" }]}
        eyebrow="Salam dari"
        judul={nama}
        deskripsi="Mengenal sejarah, arah pembangunan, wilayah, dan potensi desa."
        gambarUrl={p.heroImageUrl ?? FOTO}
      />
      <ProfilBab varian="pita" />
      <ProfilTentang p={p} fotoKades={KADES} varian="tengah" fakta={"pita"} />
      <ProfilSejarah p={p} foto={FOTO} varian="kutipan" />
      <ProfilVisiMisi p={p} varian="kutipan" />
      <ProfilPotensi p={p} varian="kisi" />
      <div className="hal-baris">
        <ProfilWilayah p={p} varian="kartu" />
        <ProfilSarana p={p} varian="dua" />
      </div>
      <ProfilDataUmum p={p} varian="kartu" />
    </Halaman>
  );
}

export function BeritaKenanga(p: ThemeBeritaData) {
  return (
    <Halaman kelas="hal-kenanga hal-kenanga-berita">
      <Kepala
        varian="panel"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Berita" }]}
        eyebrow="Cerita Pekan Ini"
        judul="Kabar Desa"
        deskripsi="Kabar terbaru, pengumuman, dan kegiatan dari pemerintah desa."
        aksi={<BeritaCari p={p} />}
        gambarUrl={FOTO}
      />
      <BeritaKategori p={p} varian="pil" />
      <BeritaUnggulan p={p} foto={FOTO} varian="overlay" label="Cerita sampul" />
      <BeritaFilter p={p} />
      <BeritaDaftar p={p} foto={FOTO} varian="kartu-besar" />
      <BeritaPaginasi p={p} />
      <div className="hal-baris">
        <BeritaPopuler p={p} judul="Banyak dibaca keluarga" />
        <BeritaAgenda p={p} varian="kartu" judul="Acara bersama" />
      </div>
    </Halaman>
  );
}

export function StatistikKenanga(p: ThemeStatistikData) {
  return (
    <Halaman kelas="hal-kenanga hal-kenanga-statistik">
      <Kepala
        varian="panel"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Statistik" }]}
        eyebrow="Desa Kita"
        judul="Dalam Angka"
        deskripsi="Data kependudukan dan anggaran desa yang dibuka untuk warga."
        aksi={<StatCetak p={p} />}
        gambarUrl={FOTO}
      />
      <StatRingkas p={p} varian="besar" />
      <StatRincian p={p} varian="batang" />
      <div className="hal-baris">
        <StatAnggaran p={p} varian="kartu" />
        <StatBantuan p={p} />
      </div>
      <StatDusun p={p} varian="kartu" />
      <StatPeta p={p} varian="lebar" />
    </Halaman>
  );
}

export function GaleriKenanga(p: ThemeGaleriData) {
  return (
    <Halaman kelas="hal-kenanga hal-kenanga-galeri">
      <Kepala
        varian="panel"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Galeri" }]}
        eyebrow="Kenangan"
        judul="Galeri Keluarga Desa"
        deskripsi={ringkasGaleri(p)}
        aksi={<GaleriCari p={p} />}
        gambarUrl={FOTO}
      />
      <GaleriTab p={p} varian="pil" />
      <GaleriKategori p={p} varian="pil" />
      <GaleriKosong p={p} />
      <GaleriAlbum p={p} foto={FOTO} varian="bingkai" />
      <GaleriFoto p={p} foto={FOTO} varian="besar" />
      <GaleriVideo p={p} varian="kisi" />
    </Halaman>
  );
}

export function AlbumKenanga(p: ThemeAlbumDetailData) {
  return (
    <Halaman kelas="hal-kenanga hal-kenanga-album">
      <Kepala
        varian="panel"
        jejak={jejakAlbum(p)}
        eyebrow={eyebrowAlbum(p)}
        judul={p.album.nama}
        deskripsi={p.album.keterangan ?? undefined}
        gambarUrl={p.album.sampulUrl ?? FOTO}
      />
      <AlbumIsi p={p} foto={FOTO} varian="cerita" />
    </Halaman>
  );
}
