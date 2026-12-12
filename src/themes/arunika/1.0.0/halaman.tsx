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
  ProfilFakta,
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
 * Halaman dalam paket `arunika@1.0.0`: Profil, Berita, Statistik, Galeri, dan
 * detail album. Kartu berlapis terakota lembut: kepala halaman berpanel dengan ringkasan di sisi kanan, isi dua kolom dengan kolom samping di kanan.
 *
 * Isi dan perilaku (filter URL, anchor bab, pesan kosong) datang dari blok
 * bersama `halaman-edisi`; susunan, varian blok, dan letak kolom samping di
 * sini adalah milik paket ini. Gaya khasnya ada di `globals.css` (`.hal-arunika`).
 */

const FOTO = "/themes/arunika/pemandangan-desa.webp";
const KADES = "/themes/arunika/kepala-desa.svg";

export function ProfilArunika(p: ThemeProfilData) {
  const nama = p.villageName ?? "Desa";
  return (
    <Halaman kelas="hal-arunika hal-arunika-profil">
      <Kepala
        varian="panel"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Profil Desa" }]}
        eyebrow="Profil Desa"
        judul={nama}
        deskripsi="Mengenal sejarah, arah pembangunan, wilayah, dan potensi desa."
        samping={<ProfilKades p={p} foto={KADES} />}
      />
      <ProfilFakta p={p} varian="pita" />
      <ProfilBab varian="pita" kecuali={["#data-umum"]} />
      <ProfilTentang p={p} fotoKades={KADES} varian="tanpa-foto" fakta={null} />
      <ProfilVisiMisi p={p} varian="dua" />
      <ProfilSejarah p={p} foto={FOTO} varian="split" />
      <div className="hal-baris">
        <ProfilWilayah p={p} varian="dua" />
        <ProfilSarana p={p} varian="dua" />
      </div>
      <ProfilPotensi p={p} varian="kisi" />
    </Halaman>
  );
}

export function BeritaArunika(p: ThemeBeritaData) {
  return (
    <Halaman kelas="hal-arunika hal-arunika-berita">
      <Kepala
        varian="garis"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Berita" }]}
        eyebrow="Kabar Desa"
        judul="Berita"
        aksen={p.villageName}
        deskripsi="Kabar terbaru, pengumuman, dan kegiatan dari pemerintah desa."
        aksi={<BeritaCari p={p} />}
      />
      <BeritaKategori p={p} varian="pil" />
      <BeritaFilter p={p} />
      <div className="hal-tata" data-tata="kanan">
        <div className="hal-utama">
          <BeritaUnggulan p={p} foto={FOTO} varian="split" />
          <BeritaDaftar p={p} foto={FOTO} varian="kisi" />
          <BeritaPaginasi p={p} />
        </div>
        <aside className="hal-samping">
          <BeritaPopuler p={p} />
          <BeritaAgenda p={p} varian="kartu" />
        </aside>
      </div>
    </Halaman>
  );
}

export function StatistikArunika(p: ThemeStatistikData) {
  const nama = p.villageName ?? "Desa";
  return (
    <Halaman kelas="hal-arunika hal-arunika-statistik">
      <Kepala
        varian="panel"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Statistik" }]}
        eyebrow="Data Desa"
        judul="Statistik"
        aksen={nama}
        deskripsi="Data kependudukan dan anggaran desa yang dibuka untuk warga."
        aksi={<StatCetak p={p} />}
      />
      <div className="hal-tata" data-tata="kanan">
        <div className="hal-utama">
          <StatRingkas p={p} varian="kartu" />
          <StatRincian p={p} varian="batang" />
        </div>
        <aside className="hal-samping">
          <StatAnggaran p={p} varian="kartu" />
          <StatBantuan p={p} />
        </aside>
      </div>
      <StatDusun p={p} varian="tabel" />
      <StatPeta p={p} varian="lebar" />
    </Halaman>
  );
}

export function GaleriArunika(p: ThemeGaleriData) {
  const nama = p.villageName ?? "Desa";
  return (
    <Halaman kelas="hal-arunika hal-arunika-galeri">
      <Kepala
        varian="garis"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Galeri" }]}
        eyebrow="Dokumentasi"
        judul="Galeri"
        aksen={nama}
        deskripsi={ringkasGaleri(p)}
        aksi={<GaleriCari p={p} />}
      />
      <GaleriTab p={p} varian="segmen" />
      <GaleriKategori p={p} varian="pil" />
      <GaleriKosong p={p} />
      <GaleriAlbum p={p} foto={FOTO} varian="overlay" />
      <GaleriFoto p={p} foto={FOTO} varian="kisi" />
      <GaleriVideo p={p} varian="kisi" />
    </Halaman>
  );
}

export function AlbumArunika(p: ThemeAlbumDetailData) {
  return (
    <Halaman kelas="hal-arunika hal-arunika-album">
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
