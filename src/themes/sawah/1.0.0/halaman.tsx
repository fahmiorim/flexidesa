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
 * Halaman dalam paket `sawah@1.0.0`: Profil, Berita, Statistik, Galeri, dan
 * detail album. Petak sawah: kepala berpanel hijau, isi tersusun berpetak seperti pematang, potensi tampil lebih awal.
 *
 * Isi dan perilaku (filter URL, anchor bab, pesan kosong) datang dari blok
 * bersama `halaman-edisi`; susunan, varian blok, dan letak kolom samping di
 * sini adalah milik paket ini. Gaya khasnya ada di `globals.css` (`.hal-sawah`).
 */

const FOTO = "/themes/sawah/pemandangan-desa.webp";
const KADES = "/themes/sawah/kepala-desa.svg";

export function ProfilSawah(p: ThemeProfilData) {
  const nama = p.villageName ?? "Desa";
  return (
    <Halaman kelas="hal-sawah hal-sawah-profil">
      <Kepala
        varian="panel"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Profil Desa" }]}
        eyebrow="Profil Desa"
        judul={nama}
        deskripsi="Mengenal sejarah, arah pembangunan, wilayah, dan potensi desa."
        gambarUrl={p.heroImageUrl ?? FOTO}
      />
      <ProfilBab varian="pita" />
      <ProfilTentang p={p} fotoKades={KADES} varian="foto-kanan" fakta={"pita"} />
      <ProfilPotensi p={p} varian="ubin" />
      <div className="hal-baris">
        <ProfilWilayah p={p} varian="kartu" />
        <ProfilSarana p={p} varian="chip" />
      </div>
      <ProfilSejarah p={p} foto={FOTO} varian="split" />
      <ProfilVisiMisi p={p} varian="kartu" />
      <ProfilDataUmum p={p} varian="kartu" />
    </Halaman>
  );
}

export function BeritaSawah(p: ThemeBeritaData) {
  return (
    <Halaman kelas="hal-sawah hal-sawah-berita">
      <Kepala
        varian="panel"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Berita" }]}
        eyebrow="Kabar Sawah"
        judul="Berita Desa"
        deskripsi="Kabar terbaru, pengumuman, dan kegiatan dari pemerintah desa."
        gambarUrl={FOTO}
      />
      <BeritaKategori p={p} varian="pil" />
      <BeritaCari p={p} />
      <BeritaFilter p={p} />
      <div className="hal-tata" data-tata="bento">
        <div className="hal-utama">
          <BeritaUnggulan p={p} foto={FOTO} varian="split" />
          <BeritaAgenda p={p} varian="kartu" judul="Jadwal tanam & agenda" />
        </div>
      </div>
      <BeritaDaftar p={p} foto={FOTO} varian="kisi" />
      <BeritaPaginasi p={p} />
      <BeritaPopuler p={p} />
    </Halaman>
  );
}

export function StatistikSawah(p: ThemeStatistikData) {
  return (
    <Halaman kelas="hal-sawah hal-sawah-statistik">
      <Kepala
        varian="panel"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Statistik" }]}
        eyebrow="Hasil Hitung"
        judul="Statistik Desa"
        deskripsi="Data kependudukan dan anggaran desa yang dibuka untuk warga."
        aksi={<StatCetak p={p} />}
        gambarUrl={FOTO}
      />
      <StatRingkas p={p} varian="kartu" />
      <StatRincian p={p} varian="kolom" />
      <StatDusun p={p} varian="kartu" />
      <div className="hal-baris">
        <StatAnggaran p={p} varian="kartu" />
        <StatBantuan p={p} />
      </div>
      <StatPeta p={p} varian="lebar" />
    </Halaman>
  );
}

export function GaleriSawah(p: ThemeGaleriData) {
  return (
    <Halaman kelas="hal-sawah hal-sawah-galeri">
      <Kepala
        varian="panel"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Galeri" }]}
        eyebrow="Dokumentasi"
        judul="Galeri Desa"
        deskripsi={ringkasGaleri(p)}
        gambarUrl={FOTO}
      />
      <GaleriTab p={p} varian="pil" />
      <GaleriKategori p={p} varian="pil" />
      <GaleriCari p={p} />
      <GaleriKosong p={p} />
      <GaleriAlbum p={p} foto={FOTO} varian="overlay" />
      <GaleriFoto p={p} foto={FOTO} varian="kisi" />
      <GaleriVideo p={p} varian="kisi" />
    </Halaman>
  );
}

export function AlbumSawah(p: ThemeAlbumDetailData) {
  return (
    <Halaman kelas="hal-sawah hal-sawah-album">
      <Kepala
        varian="panel"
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
