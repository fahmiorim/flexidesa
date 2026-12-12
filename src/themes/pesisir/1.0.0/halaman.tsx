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
 * Halaman dalam paket `pesisir@1.0.0`: Profil, Berita, Statistik, Galeri, dan
 * detail album. Bentang pesisir: kepala berfoto lebar dengan tepi ombak, angka desa di depan, dan pita foto horizontal di galeri.
 *
 * Isi dan perilaku (filter URL, anchor bab, pesan kosong) datang dari blok
 * bersama `halaman-edisi`; susunan, varian blok, dan letak kolom samping di
 * sini adalah milik paket ini. Gaya khasnya ada di `globals.css` (`.hal-pesisir`).
 */

const FOTO = "/themes/pesisir/pemandangan-desa.webp";
const KADES = "/themes/pesisir/kepala-desa.svg";

export function ProfilPesisir(p: ThemeProfilData) {
  const nama = p.villageName ?? "Desa";
  return (
    <Halaman kelas="hal-pesisir hal-pesisir-profil">
      <Kepala
        varian="foto"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Profil Desa" }]}
        eyebrow="Bentang Desa"
        judul={nama}
        deskripsi="Mengenal sejarah, arah pembangunan, wilayah, dan potensi desa."
        gambarUrl={p.heroImageUrl ?? FOTO}
      />
      <ProfilBab varian="pita" />
      <ProfilDataUmum p={p} varian="besar" />
      <ProfilTentang p={p} fotoKades={KADES} varian="foto-kanan" fakta={null} />
      <ProfilWilayah p={p} varian="kartu" />
      <ProfilPotensi p={p} varian="ubin" />
      <ProfilSejarah p={p} foto={FOTO} varian="split" />
      <ProfilVisiMisi p={p} varian="dua" />
      <ProfilSarana p={p} varian="chip" />
    </Halaman>
  );
}

export function BeritaPesisir(p: ThemeBeritaData) {
  return (
    <Halaman kelas="hal-pesisir hal-pesisir-berita">
      <Kepala
        varian="foto"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Berita" }]}
        eyebrow="Kabar Pesisir"
        judul="Berita Desa"
        deskripsi="Kabar terbaru, pengumuman, dan kegiatan dari pemerintah desa."
        gambarUrl={FOTO}
      />
      <BeritaCari p={p} />
      <BeritaKategori p={p} varian="pil" />
      <BeritaFilter p={p} />
      <BeritaUnggulan p={p} foto={FOTO} varian="lebar" />
      <BeritaDaftar p={p} foto={FOTO} varian="kisi3" />
      <BeritaPaginasi p={p} />
      <div className="hal-baris">
        <BeritaAgenda p={p} varian="baris" />
        <BeritaPopuler p={p} />
      </div>
    </Halaman>
  );
}

export function StatistikPesisir(p: ThemeStatistikData) {
  return (
    <Halaman kelas="hal-pesisir hal-pesisir-statistik">
      <Kepala
        varian="foto"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Statistik" }]}
        eyebrow="Data Desa"
        judul="Statistik"
        deskripsi="Data kependudukan dan anggaran desa yang dibuka untuk warga."
        aksi={<StatCetak p={p} />}
        gambarUrl={FOTO}
      />
      <StatRingkas p={p} varian="pita" />
      <StatRincian p={p} varian="batang" />
      <div className="hal-tata" data-tata="kanan">
        <div className="hal-utama">
          <StatDusun p={p} varian="tabel" />
          <StatPeta p={p} varian="lebar" />
        </div>
        <aside className="hal-samping">
          <StatAnggaran p={p} varian="kartu" />
          <StatBantuan p={p} />
        </aside>
      </div>
    </Halaman>
  );
}

export function GaleriPesisir(p: ThemeGaleriData) {
  return (
    <Halaman kelas="hal-pesisir hal-pesisir-galeri">
      <Kepala
        varian="foto"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Galeri" }]}
        eyebrow="Lensa Pesisir"
        judul="Galeri"
        deskripsi={ringkasGaleri(p)}
        gambarUrl={FOTO}
      />
      <GaleriTab p={p} varian="segmen" />
      <GaleriKategori p={p} varian="pil" />
      <GaleriCari p={p} />
      <GaleriKosong p={p} />
      <GaleriFoto p={p} foto={FOTO} varian="pita" />
      <GaleriAlbum p={p} foto={FOTO} varian="lebar" />
      <GaleriVideo p={p} varian="kisi" />
    </Halaman>
  );
}

export function AlbumPesisir(p: ThemeAlbumDetailData) {
  return (
    <Halaman kelas="hal-pesisir hal-pesisir-album">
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
