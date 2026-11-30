import Image from "next/image";
import Link from "next/link";

import { formatNumber } from "@/lib/format-tanggal";

import type { ThemeBerandaData } from "../../types";
import styles from "./theme.module.css";

/**
 * Isi beranda `senja@1.0.0`.
 *
 * Alur halaman: pusat layanan berbentuk bento di atas kanvas krem hangat,
 * deret angka desa + panel IDM senja, muka kabar (berita utama, indeks
 * berita, pengumuman), sambutan sebagai kutipan hangat, profil dengan pita
 * foto, lalu galeri kegiatan. Seluruh angka, judul, tanggal, kutipan, dan
 * tautan berasal dari `ThemeBerandaData` yang dihitung halaman dari use case
 * publik — paket tidak menambah data contoh.
 */
const LAYANAN = [
  {
    href: "/layanan/surat",
    ikon: "✉",
    label: "Pengajuan Surat Online",
    teks: "Ajukan surat keterangan usaha, domisili, dan keterangan tidak mampu tanpa antre.",
    sorot: true,
  },
  {
    href: "/pengaduan/lacak",
    ikon: "⌕",
    label: "Lacak Permohonan",
    teks: "Pantau progres berkas yang sudah diajukan melalui nomor resi.",
  },
  {
    href: "/pengaduan/baru",
    ikon: "✦",
    label: "Lapor & Aspirasi Warga",
    teks: "Sampaikan keluhan infrastruktur, irigasi, atau usulan pembangunan dusun.",
  },
  {
    href: "/transparansi/apbdes",
    ikon: "▤",
    label: "Transparansi APBDes",
    teks: "Pendapatan, belanja, dan realisasi anggaran desa tahun berjalan.",
  },
  {
    href: "/statistik",
    ikon: "▦",
    label: "Statistik & Demografi",
    teks: "Data kependudukan terpadu sebagai dasar perencanaan desa.",
  },
  {
    href: "/galeri",
    ikon: "▣",
    label: "Galeri Kegiatan",
    teks: "Dokumentasi kegiatan pemerintahan, pembangunan, dan potensi desa.",
  },
];

/** Skor IDM 0..1 → lebar bar 0..100; nilai tak terbaca tidak dipaksa jadi nol. */
function persen(skor: string | null): number | null {
  if (skor === null) return null;
  const nilai = Number(skor);
  if (!Number.isFinite(nilai)) return null;
  return Math.max(0, Math.min(100, Math.round(nilai * 100)));
}

export function BerandaSenja({
  villageName,
  location,
  statistik,
  idm,
  berita,
  pengumuman,
  sambutan,
  profil,
  galeri,
}: ThemeBerandaData) {
  const utama = berita[0] ?? null;
  const lain = berita.slice(1, 5);
  const skorIdm = persen(idm.skor);

  return (
    <div className={styles.beranda} data-native="senja">
      {/* Pusat layanan berbentuk bento. */}
      <section className={styles.bagian} id="layanan-mandiri" aria-labelledby="senja-layanan">
        <header className={styles.bagianKepala}>
          <div>
            <p className={styles.rubrik}>Pelayanan publik digital</p>
            <h2 id="senja-layanan" className={styles.judulBagian}>
              Layanan warga, satu pintu
            </h2>
          </div>
          <p className={styles.catatanBagian}>
            Urus surat, lacak berkas, dan pantau anggaran desa tanpa harus datang ke kantor.
          </p>
        </header>

        <div className={styles.layananGrid}>
          {LAYANAN.map((item) => (
            <Link key={item.href} href={item.href} className={styles.layananKartu}>
              <span className={styles.ikonLayanan} aria-hidden="true">
                {item.ikon}
              </span>
              <span className={styles.kartuJudul}>
                {item.label}
                {item.sorot ? <i className={styles.lencana}>Utama</i> : null}
              </span>
              <span className={styles.kartuTeks}>{item.teks}</span>
              <span className={styles.kartuTautan}>
                Buka layanan <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Angka desa + panel IDM. */}
      <section className={styles.bagian} id="angka-desa" aria-labelledby="senja-statistik">
        <header className={styles.bagianKepala}>
          <div>
            <p className={styles.rubrik}>Data desa</p>
            <h2 id="senja-statistik" className={styles.judulBagian}>
              Desa dalam angka
            </h2>
          </div>
          <p className={styles.catatanBagian}>
            {location ? `${location} · ` : ""}Data kependudukan dan pembangunan yang diperbarui
            berkala.
          </p>
        </header>

        <div className={styles.kpiGrid}>
          <div className={styles.kpiKartu}>
            <span className={styles.kpiIkon} aria-hidden="true">
              ◉
            </span>
            <strong className={styles.kpiAngka}>{formatNumber(statistik.penduduk)}</strong>
            <span className={styles.kpiLabel}>Jiwa penduduk</span>
          </div>
          <div className={styles.kpiKartu}>
            <span className={styles.kpiIkon} aria-hidden="true">
              ⌂
            </span>
            <strong className={styles.kpiAngka}>{formatNumber(statistik.keluarga)}</strong>
            <span className={styles.kpiLabel}>Kepala keluarga</span>
          </div>
          <div className={styles.kpiKartu}>
            <span className={styles.kpiIkon} aria-hidden="true">
              ▦
            </span>
            <strong className={styles.kpiAngka}>{formatNumber(statistik.dusun)}</strong>
            <span className={styles.kpiLabel}>Dusun administratif</span>
          </div>
          <div className={styles.kpiKartu}>
            <span className={styles.kpiIkon} aria-hidden="true">
              ✓
            </span>
            <strong className={styles.kpiAngka}>{formatNumber(statistik.wargaTerdata)}</strong>
            <span className={styles.kpiLabel}>Warga terdata</span>
          </div>
        </div>

        <div className={styles.idmPanel}>
          <div className={styles.idmIsi}>
            <div className={styles.idmBarisAtas}>
              <span className={styles.rubrik}>Indeks Desa Membangun</span>
              <span className={styles.idmStatus}>{idm.status ?? "Belum ditetapkan"}</span>
            </div>
            <div className={styles.idmSkor}>
              <strong>{idm.skor ?? "—"}</strong>
              <span>Tahun {idm.tahun}</span>
            </div>
            {skorIdm !== null ? (
              <div className={styles.idmBilah} role="img" aria-label={`Skor IDM ${skorIdm} persen`}>
                <i style={{ width: `${skorIdm}%` }} />
              </div>
            ) : null}
          </div>
          <ul className={styles.idmDimensi}>
            {idm.dimensi.map((dimensi) => {
              const lebar = persen(dimensi.skor);
              return (
                <li key={dimensi.label}>
                  <span>{dimensi.label}</span>
                  <span className={styles.idmDimensiBilah}>
                    <i style={{ width: `${lebar ?? 0}%` }} />
                  </span>
                  <strong>{dimensi.skor}</strong>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Kabar desa: berita utama, indeks berita, pengumuman. */}
      <section className={styles.bagian} id="kabar-desa" aria-labelledby="senja-berita">
        <header className={styles.bagianKepala}>
          <div>
            <p className={styles.rubrik}>Kabar desa</p>
            <h2 id="senja-berita" className={styles.judulBagian}>
              Berita & pengumuman terbaru
            </h2>
          </div>
          <Link className={styles.tautanBagian} href="/berita">
            Semua berita <span aria-hidden="true">→</span>
          </Link>
        </header>

        <div className={styles.kabarGrid}>
          {utama ? (
            <article className={styles.kabarUtama}>
              {utama.gambarUrl ? (
                <Link
                  className={styles.kabarFoto}
                  href={`/berita/${encodeURIComponent(utama.slug)}`}
                  aria-label={utama.judul}
                >
                  <Image src={utama.gambarUrl} alt="" fill unoptimized sizes="640px" />
                </Link>
              ) : null}
              <div className={styles.kabarIsi}>
                <time dateTime={utama.tanggal}>{utama.tanggal}</time>
                <h3>
                  <Link href={`/berita/${encodeURIComponent(utama.slug)}`}>{utama.judul}</Link>
                </h3>
                <Link
                  className={styles.kabarBaca}
                  href={`/berita/${encodeURIComponent(utama.slug)}`}
                >
                  Baca selengkapnya <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ) : (
            <p className={styles.kabarKosong}>Belum ada berita yang diterbitkan.</p>
          )}

          <div className={styles.kabarSamping}>
            <ul className={styles.kabarDaftar}>
              {lain.map((item) => (
                <li key={item.id}>
                  <time dateTime={item.tanggal}>{item.tanggal}</time>
                  <Link href={`/berita/${encodeURIComponent(item.slug)}`}>{item.judul}</Link>
                </li>
              ))}
              {lain.length === 0 && utama ? (
                <li className={styles.kabarKosong}>Belum ada berita lain.</li>
              ) : null}
            </ul>

            {pengumuman.length > 0 ? (
              <aside className={styles.pengumuman} aria-label="Pengumuman desa">
                <strong>Pengumuman</strong>
                <ul>
                  {pengumuman.map((item) => (
                    <li key={item.id}>
                      <Link href={item.href}>{item.nama}</Link>
                      {item.keterangan ? <span>{item.keterangan}</span> : null}
                    </li>
                  ))}
                </ul>
              </aside>
            ) : null}
          </div>
        </div>
      </section>

      {/* Sambutan kepala desa. */}
      <section className={styles.bagian} id="sambutan" aria-labelledby="senja-sambutan">
        <blockquote className={styles.sambutan}>
          <p className={styles.rubrik}>Sambutan kepala desa</p>
          <p className={styles.sambutanTeks}>{sambutan.teks}</p>
          <footer className={styles.sambutanPenanda}>
            {sambutan.fotoUrl ? (
              <span className={styles.sambutanFoto}>
                <Image
                  src={sambutan.fotoUrl}
                  alt={sambutan.nama ?? "Kepala desa"}
                  fill
                  unoptimized
                  sizes="64px"
                />
              </span>
            ) : null}
            <span>
              <strong>{sambutan.nama ?? "Pemerintah Desa"}</strong>
              {sambutan.jabatan ? <small>{sambutan.jabatan}</small> : null}
            </span>
          </footer>
        </blockquote>
      </section>

      {/* Profil desa singkat. */}
      <section className={styles.bagian} id="profil-singkat" aria-labelledby="senja-profil">
        <div className={styles.profilSingkat}>
          {profil.gambarUrl ? (
            <span className={styles.profilPita}>
              <Image
                src={profil.gambarUrl}
                alt={villageName ?? "Profil desa"}
                fill
                unoptimized
                sizes="520px"
              />
            </span>
          ) : null}
          <div className={styles.profilIsi}>
            <p className={styles.rubrik}>Tentang desa</p>
            <h2 id="senja-profil" className={styles.judulBagian}>
              {villageName ?? "Desa kami"}
            </h2>
            <p className={styles.profilTeks}>{profil.teks}</p>
            <div className={styles.profilTautan}>
              {profil.tautan.map((tautan) => (
                <Link key={tautan.href} href={tautan.href}>
                  <strong>{tautan.label}</strong>
                  <span>{tautan.deskripsi}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Galeri kegiatan. */}
      {galeri.foto.length > 0 ? (
        <section className={styles.bagian} id="galeri-singkat" aria-labelledby="senja-galeri">
          <header className={styles.bagianKepala}>
            <div>
              <p className={styles.rubrik}>Dokumentasi</p>
              <h2 id="senja-galeri" className={styles.judulBagian}>
                Galeri kegiatan desa
              </h2>
            </div>
            <Link className={styles.tautanBagian} href="/galeri">
              Lihat galeri <span aria-hidden="true">→</span>
            </Link>
          </header>
          <div className={styles.galeriStrip}>
            {galeri.foto.slice(0, 4).map((foto) => (
              <Link
                key={foto.id}
                className={styles.galeriStripItem}
                href={
                  galeri.albumSlug ? `/galeri/${encodeURIComponent(galeri.albumSlug)}` : "/galeri"
                }
              >
                <Image src={foto.url} alt={foto.judul} fill unoptimized sizes="300px" />
                <span>{foto.judul}</span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
