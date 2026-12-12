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
 * Halaman dalam paket `wastra@1.0.0`: Profil, Berita, Statistik, Galeri, dan
 * detail album. Ruang pamer kain: kepala berbingkai motif, foto berbingkai ganda emas, dan kolom samping seperti katalog koleksi.
 *
 * Isi dan perilaku (filter URL, anchor bab, pesan kosong) datang dari blok
 * bersama `halaman-edisi`; susunan, varian blok, dan letak kolom samping di
 * sini adalah milik paket ini. Gaya khasnya ada di `globals.css` (`.hal-wastra`).
 */

const FOTO = "/themes/wastra/sampul.svg";
const KADES = "/themes/wastra/kepala-desa.svg";

export function ProfilWastra(p: ThemeProfilData) {
  const nama = p.villageName ?? "Desa";
  return (
    <Halaman kelas="hal-wastra hal-wastra-profil">
      <Kepala
        varian="bingkai"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Profil Desa" }]}
        eyebrow="Profil Desa"
        judul={nama}
        deskripsi="Mengenal sejarah, arah pembangunan, wilayah, dan potensi desa."
      />
      <ProfilBab varian="pita" />
      <ProfilTentang p={p} fotoKades={KADES} varian="foto-kiri" fakta={"kartu"} />
      <ProfilSejarah p={p} foto={FOTO} varian="split" />
      <ProfilVisiMisi p={p} varian="kutipan" />
      <ProfilPotensi p={p} varian="kisi" />
      <div className="hal-baris">
        <ProfilSarana p={p} varian="dua" />
        <ProfilWilayah p={p} varian="dua" />
      </div>
      <ProfilDataUmum p={p} varian="kartu" />
    </Halaman>
  );
}

export function BeritaWastra(p: ThemeBeritaData) {
  return (
    <Halaman kelas="hal-wastra hal-wastra-berita">
      <Kepala
        varian="bingkai"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Berita" }]}
        eyebrow="Kabar Desa"
        judul="Berita"
        deskripsi="Kabar terbaru, pengumuman, dan kegiatan dari pemerintah desa."
      />
      <div className="hal-tata" data-tata="kanan">
        <div className="hal-utama">
          <BeritaUnggulan p={p} foto={FOTO} varian="potret" label="Pilihan kurator" />
          <BeritaFilter p={p} />
          <BeritaDaftar p={p} foto={FOTO} varian="kisi" />
          <BeritaPaginasi p={p} />
        </div>
        <aside className="hal-samping">
          <BeritaCari p={p} />
          <BeritaKategori p={p} varian="daftar" judul="Koleksi" />
          <BeritaPopuler p={p} />
          <BeritaAgenda p={p} varian="kartu" />
        </aside>
      </div>
    </Halaman>
  );
}

export function StatistikWastra(p: ThemeStatistikData) {
  return (
    <Halaman kelas="hal-wastra hal-wastra-statistik">
      <Kepala
        varian="bingkai"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Statistik" }]}
        eyebrow="Data Desa"
        judul="Statistik"
        deskripsi="Data kependudukan dan anggaran desa yang dibuka untuk warga."
        aksi={<StatCetak p={p} />}
      />
      <StatRingkas p={p} varian="kartu" />
      <div className="hal-tata" data-tata="kanan">
        <div className="hal-utama">
          <StatRincian p={p} varian="batang" />
          <StatDusun p={p} varian="tabel" />
        </div>
        <aside className="hal-samping">
          <StatAnggaran p={p} varian="gelap" />
          <StatBantuan p={p} />
        </aside>
      </div>
      <StatPeta p={p} varian="lebar" />
    </Halaman>
  );
}

export function GaleriWastra(p: ThemeGaleriData) {
  return (
    <Halaman kelas="hal-wastra hal-wastra-galeri">
      <Kepala
        varian="bingkai"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Galeri" }]}
        eyebrow="Ruang Pamer"
        judul="Galeri"
        deskripsi={ringkasGaleri(p)}
      />
      <GaleriTab p={p} varian="segmen" />
      <GaleriKategori p={p} varian="pil" />
      <GaleriCari p={p} />
      <GaleriKosong p={p} />
      <GaleriAlbum p={p} foto={FOTO} varian="bingkai" />
      <GaleriFoto p={p} foto={FOTO} varian="kisi" />
      <GaleriVideo p={p} varian="kisi" />
    </Halaman>
  );
}

export function AlbumWastra(p: ThemeAlbumDetailData) {
  return (
    <Halaman kelas="hal-wastra hal-wastra-album">
      <Kepala
        varian="bingkai"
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
