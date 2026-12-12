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
 * Halaman dalam paket `senja@1.0.0`: Profil, Berita, Statistik, Galeri, dan
 * detail album. Sinematik senja: kepala berfoto gelap bergradasi, sorotan selebar layar, dan agenda mengambang di kolom samping.
 *
 * Isi dan perilaku (filter URL, anchor bab, pesan kosong) datang dari blok
 * bersama `halaman-edisi`; susunan, varian blok, dan letak kolom samping di
 * sini adalah milik paket ini. Gaya khasnya ada di `globals.css` (`.hal-senja`).
 */

const FOTO = "/themes/senja/sampul.svg";
const KADES = "/themes/senja/kepala-desa.svg";

export function ProfilSenja(p: ThemeProfilData) {
  const nama = p.villageName ?? "Desa";
  return (
    <Halaman kelas="hal-senja hal-senja-profil">
      <Kepala
        varian="foto"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Profil Desa" }]}
        eyebrow="Kisah Desa"
        judul={nama}
        deskripsi="Mengenal sejarah, arah pembangunan, wilayah, dan potensi desa."
        gambarUrl={p.heroImageUrl ?? FOTO}
      />
      <ProfilTentang p={p} fotoKades={KADES} varian="tengah" fakta={"pita"} />
      <ProfilVisiMisi p={p} varian="kutipan" />
      <ProfilSejarah p={p} foto={FOTO} varian="split" />
      <ProfilPotensi p={p} varian="kisi" />
      <div className="hal-baris">
        <ProfilWilayah p={p} varian="kartu" />
        <ProfilSarana p={p} varian="dua" />
      </div>
      <ProfilDataUmum p={p} varian="besar" />
    </Halaman>
  );
}

export function BeritaSenja(p: ThemeBeritaData) {
  return (
    <Halaman kelas="hal-senja hal-senja-berita">
      <Kepala
        varian="foto"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Berita" }]}
        eyebrow="Sorotan"
        judul="Kabar Desa"
        deskripsi="Kabar terbaru, pengumuman, dan kegiatan dari pemerintah desa."
        gambarUrl={FOTO}
      />
      <BeritaUnggulan p={p} foto={FOTO} varian="overlay" />
      <BeritaKategori p={p} varian="pil" />
      <BeritaCari p={p} />
      <BeritaFilter p={p} />
      <div className="hal-tata" data-tata="kanan">
        <div className="hal-utama">
          <BeritaDaftar p={p} foto={FOTO} varian="kisi" />
          <BeritaPaginasi p={p} />
        </div>
        <aside className="hal-samping">
          <BeritaAgenda p={p} varian="gelap" />
          <BeritaPopuler p={p} />
        </aside>
      </div>
    </Halaman>
  );
}

export function StatistikSenja(p: ThemeStatistikData) {
  return (
    <Halaman kelas="hal-senja hal-senja-statistik">
      <Kepala
        varian="foto"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Statistik" }]}
        eyebrow="Desa dalam Angka"
        judul="Statistik"
        deskripsi="Data kependudukan dan anggaran desa yang dibuka untuk warga."
        aksi={<StatCetak p={p} />}
        gambarUrl={FOTO}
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

export function GaleriSenja(p: ThemeGaleriData) {
  return (
    <Halaman kelas="hal-senja hal-senja-galeri">
      <Kepala
        varian="foto"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Galeri" }]}
        eyebrow="Bingkai Senja"
        judul="Galeri"
        deskripsi={ringkasGaleri(p)}
        gambarUrl={FOTO}
      />
      <GaleriTab p={p} varian="pil" />
      <GaleriCari p={p} />
      <GaleriKategori p={p} varian="pil" />
      <GaleriKosong p={p} />
      <GaleriFoto p={p} foto={FOTO} varian="pita" />
      <GaleriAlbum p={p} foto={FOTO} varian="overlay" />
      <GaleriVideo p={p} varian="kisi" />
    </Halaman>
  );
}

export function AlbumSenja(p: ThemeAlbumDetailData) {
  return (
    <Halaman kelas="hal-senja hal-senja-album">
      <Kepala
        varian="foto"
        jejak={jejakAlbum(p)}
        eyebrow={eyebrowAlbum(p)}
        judul={p.album.nama}
        deskripsi={p.album.keterangan ?? undefined}
        gambarUrl={p.album.sampulUrl ?? FOTO}
      />
      <AlbumIsi p={p} foto={FOTO} varian="kisi" />
    </Halaman>
  );
}
