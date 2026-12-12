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
 * Halaman dalam paket `warta@1.0.0`: Profil, Berita, Statistik, Galeri, dan
 * detail album. Koran desa: kop surat kabar bergaris ganda, rubrik di bawah kop, tulisan berkolom dengan garis pemisah, dan kolom samping di kanan.
 *
 * Isi dan perilaku (filter URL, anchor bab, pesan kosong) datang dari blok
 * bersama `halaman-edisi`; susunan, varian blok, dan letak kolom samping di
 * sini adalah milik paket ini. Gaya khasnya ada di `globals.css` (`.hal-warta`).
 */

const FOTO = "/themes/warta/sampul.svg";
const KADES = "/themes/warta/kepala-desa.svg";

export function ProfilWarta(p: ThemeProfilData) {
  const nama = p.villageName ?? "Desa";
  return (
    <Halaman kelas="hal-warta hal-warta-profil">
      <Kepala
        varian="kop"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Profil Desa" }]}
        eyebrow="Edisi Profil"
        judul={nama}
        deskripsi="Mengenal sejarah, arah pembangunan, wilayah, dan potensi desa."
      />
      <div className="hal-tata" data-tata="kanan">
        <div className="hal-utama">
          <ProfilTentang
            p={p}
            fotoKades={KADES}
            varian="tanpa-foto"
            fakta={null}
            eyebrow="Laporan Utama"
          />
          <ProfilSejarah p={p} foto={FOTO} varian="teks" eyebrow="Lintas Sejarah" />
          <ProfilVisiMisi p={p} varian="dua" eyebrow="Tajuk" />
          <ProfilPotensi p={p} varian="daftar" eyebrow="Ekonomi" />
          <ProfilWilayah p={p} varian="daftar" eyebrow="Peta" />
          <ProfilSarana p={p} varian="tabel" eyebrow="Fasilitas" />
          <ProfilDataUmum p={p} varian="pita" eyebrow="Angka" />
        </div>
        <aside className="hal-samping">
          <ProfilBab varian="daftar-isi" judul="Daftar rubrik" />
          <ProfilKades p={p} foto={KADES} />
          <ProfilFakta p={p} varian="daftar" />
        </aside>
      </div>
    </Halaman>
  );
}

export function BeritaWarta(p: ThemeBeritaData) {
  return (
    <Halaman kelas="hal-warta hal-warta-berita">
      <Kepala
        varian="kop"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Berita" }]}
        eyebrow="Warta Desa"
        judul="Berita"
        deskripsi="Kabar terbaru, pengumuman, dan kegiatan dari pemerintah desa."
      />
      <BeritaKategori p={p} varian="tab" />
      <div className="hal-tata" data-tata="kanan">
        <div className="hal-utama">
          <BeritaUnggulan p={p} foto={FOTO} varian="teks" label="Berita utama" />
          <BeritaFilter p={p} />
          <BeritaDaftar p={p} foto={FOTO} varian="kolom" />
          <BeritaPaginasi p={p} />
        </div>
        <aside className="hal-samping">
          <BeritaCari p={p} />
          <BeritaPopuler p={p} judul="Terpopuler" />
          <BeritaAgenda p={p} varian="baris" />
        </aside>
      </div>
    </Halaman>
  );
}

export function StatistikWarta(p: ThemeStatistikData) {
  return (
    <Halaman kelas="hal-warta hal-warta-statistik">
      <Kepala
        varian="kop"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Statistik" }]}
        eyebrow="Laporan Data"
        judul="Statistik"
        deskripsi="Data kependudukan dan anggaran desa yang dibuka untuk warga."
        aksi={<StatCetak p={p} />}
      />
      <StatRingkas p={p} varian="pita" />
      <StatRincian p={p} varian="tabel" />
      <div className="hal-tata" data-tata="kanan">
        <div className="hal-utama">
          <StatDusun p={p} varian="tabel" />
        </div>
        <aside className="hal-samping">
          <StatAnggaran p={p} varian="tabel" />
          <StatBantuan p={p} />
        </aside>
      </div>
      <StatPeta p={p} varian="lebar" />
    </Halaman>
  );
}

export function GaleriWarta(p: ThemeGaleriData) {
  return (
    <Halaman kelas="hal-warta hal-warta-galeri">
      <Kepala
        varian="kop"
        jejak={[{ href: "/", label: "Beranda" }, { label: "Galeri" }]}
        eyebrow="Foto Berita"
        judul="Galeri"
        deskripsi={ringkasGaleri(p)}
      />
      <GaleriTab p={p} varian="garis" />
      <GaleriKategori p={p} varian="tab" />
      <GaleriCari p={p} />
      <GaleriKosong p={p} />
      <GaleriFoto p={p} foto={FOTO} varian="mozaik" />
      <GaleriAlbum p={p} foto={FOTO} varian="daftar" />
      <GaleriVideo p={p} varian="daftar" />
    </Halaman>
  );
}

export function AlbumWarta(p: ThemeAlbumDetailData) {
  return (
    <Halaman kelas="hal-warta hal-warta-album">
      <Kepala
        varian="kop"
        jejak={jejakAlbum(p)}
        eyebrow={eyebrowAlbum(p)}
        judul={p.album.nama}
        deskripsi={p.album.keterangan ?? undefined}
      />
      <AlbumIsi p={p} foto={FOTO} varian="mozaik" />
    </Halaman>
  );
}
