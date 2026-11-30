import Image from "next/image";
import Link from "next/link";

import type { ThemeBerandaData } from "../../types";
import styles from "./theme.module.css";

/**
 * Isi beranda `songket@1.0.0`.
 *
 * Alur halaman mengikuti referensi desain: pusat layanan berbentuk bento,
 * deret angka desa + panel IDM, muka kabar (berita utama, indeks berita,
 * pengumuman, agenda), sambutan sebagai kutipan emas, profil dengan pita
 * foto, lalu tautan resmi desa. Seluruh angka, judul, tanggal, kutipan, dan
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

export function BerandaSongket({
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

  return (
    <div className={styles.beranda} data-native="songket">
      {/* Pusat layanan berbentuk bento. */}
      <section className={styles.bagian} id="layanan-mandiri" aria-labelledby="songket-layanan">
        <header className={styles.bagianKepala}>
          <div>
            <p className={styles.rubrik}>Pelayanan publik digital</p>
            <h2 id="songket-layanan" className={styles.judulBagian}>
              Pusat layanan mandiri warga
            </h2>
          </div>
          <p className={styles.catatanBagian}>
            Urus administrasi dari rumah tanpa antre. Pilih layanan di bawah untuk memulai pengajuan
            atau pengecekan.
          </p>
        </header>

        <div className={styles.layananGrid}>
          {LAYANAN.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.kartuLayanan} ${item.sorot ? styles.kartuLayananSorot : ""}`}
            >
              <span className={styles.ikonLayanan} aria-hidden="true">
                {item.ikon}
              </span>
              <span className={styles.kartuJudul}>
                {item.label}
                {item.sorot ? <i className={styles.lencana}>Utama</i> : null}
              </span>
              <span className={styles.kartuTeks}>{item.teks}</span>
              <span className={styles.kartuTautan}>
                Buka layanan <i aria-hidden="true">→</i>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Deret angka desa + panel IDM. */}
      <section className={styles.bagian} id="angka-desa" aria-labelledby="songket-statistik">
        <header className={styles.bagianKepala}>
          <div>
            <p className={styles.rubrik}>Data desa</p>
            <h2 id="songket-statistik" className={styles.judulBagian}>
              Statistik dan indeks desa
            </h2>
          </div>
          <p className={styles.catatanBagian}>
            Ringkasan kependudukan {villageName ?? "desa"}
            {location ? ` di ${location}` : ""} yang diperbarui dari basis data desa.
          </p>
        </header>

        <div className={styles.kpiGrid}>
          <div className={styles.kpiKartu}>
            <span className={styles.kpiIkon} aria-hidden="true">
              ♟
            </span>
            <strong className={styles.kpiAngka}>{angka(statistik.penduduk)}</strong>
            <span className={styles.kpiLabel}>Jiwa penduduk</span>
          </div>
          <div className={styles.kpiKartu}>
            <span className={styles.kpiIkon} aria-hidden="true">
              ⌂
            </span>
            <strong className={styles.kpiAngka}>{angka(statistik.keluarga)}</strong>
            <span className={styles.kpiLabel}>Kepala keluarga</span>
          </div>
          <div className={styles.kpiKartu}>
            <span className={styles.kpiIkon} aria-hidden="true">
              ⌖
            </span>
            <strong className={styles.kpiAngka}>{angka(statistik.dusun)}</strong>
            <span className={styles.kpiLabel}>Dusun administratif</span>
          </div>
          <div className={styles.kpiKartu}>
            <span className={styles.kpiIkon} aria-hidden="true">
              ▧
            </span>
            <strong className={styles.kpiAngka}>{angka(statistik.wargaTerdata)}</strong>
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
              <span>tahun {idm.tahun}</span>
            </div>
            <p className={styles.idmCatatan}>
              {idm.dimensi.length
                ? "Capaian komposit ketahanan sosial, ekonomi, dan ekologi desa."
                : "Rincian dimensi IDM belum tersedia untuk tahun ini."}
            </p>
            {idm.dimensi.length ? (
              <ul className={styles.idmDimensi}>
                {idm.dimensi.map((dimensi) => {
                  const nilai = persen(dimensi.skor);
                  return (
                    <li key={dimensi.label} className={styles.idmBaris}>
                      <span className={styles.idmLabel}>
                        {dimensi.label}
                        <b>{dimensi.skor}</b>
                      </span>
                      <span className={styles.bar} aria-hidden="true">
                        <i
                          className={styles.barIsi}
                          style={nilai === null ? undefined : { width: `${nilai}%` }}
                        />
                      </span>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>
          <Link className={styles.idmTautan} href="/desa/status-des">
            Lihat status desa <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* Muka kabar: berita, pengumuman, agenda. */}
      <section className={styles.bagian} id="kabar-desa" aria-labelledby="songket-kabar">
        <header className={styles.bagianKepala}>
          <div>
            <p className={styles.rubrik}>Kabar dan jadwal resmi</p>
            <h2 id="songket-kabar" className={styles.judulBagian}>
              Berita desa dan agenda kegiatan
            </h2>
          </div>
          <Link className={styles.tautanPanah} href="/berita">
            Semua publikasi <span aria-hidden="true">→</span>
          </Link>
        </header>

        <div className={styles.kabarGrid}>
          <div className={styles.kolomKabar}>
            {utama ? (
              <article className={styles.beritaUtama}>
                <Link
                  className={styles.fotoUtama}
                  href={`/berita/${encodeURIComponent(utama.slug)}`}
                  aria-label={utama.judul}
                >
                  {utama.gambarUrl ? (
                    <Image
                      src={utama.gambarUrl}
                      alt=""
                      fill
                      unoptimized
                      sizes="(max-width: 900px) 100vw, 42vw"
                    />
                  ) : (
                    <span aria-hidden="true">Berita utama</span>
                  )}
                </Link>
                <div className={styles.isiUtama}>
                  <p className={styles.meta}>
                    <time>{utama.tanggal}</time>
                    <span aria-hidden="true">·</span>
                    <span>{villageName ?? "Desa"}</span>
                  </p>
                  <h3 className={styles.judulUtama}>
                    <Link href={`/berita/${encodeURIComponent(utama.slug)}`}>{utama.judul}</Link>
                  </h3>
                  <p className={styles.teksUtama}>
                    Baca liputan lengkap kegiatan dan kebijakan desa pada halaman berita.
                  </p>
                  <Link
                    className={styles.tautanPanah}
                    href={`/berita/${encodeURIComponent(utama.slug)}`}
                  >
                    Baca selengkapnya <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ) : (
              <p className={styles.kosong}>Belum ada berita yang dipublikasikan.</p>
            )}

            {lain.length ? (
              <ol className={styles.beritaDaftar}>
                {lain.map((item) => (
                  <li key={item.id} className={styles.beritaItem}>
                    <Link href={`/berita/${encodeURIComponent(item.slug)}`}>
                      <strong>{item.judul}</strong>
                      <small>{item.tanggal}</small>
                    </Link>
                  </li>
                ))}
              </ol>
            ) : null}
          </div>

          <aside className={styles.sisiKabar}>
            <section className={styles.panelSisi} aria-labelledby="songket-pengumuman">
              <header className={styles.panelKepala}>
                <p className={styles.rubrik}>Resmi</p>
                <h3 id="songket-pengumuman">Pengumuman</h3>
              </header>
              {pengumuman.length ? (
                <ul className={styles.panelDaftar}>
                  {pengumuman.slice(0, 5).map((item) => (
                    <li key={item.id} className={styles.panelItem}>
                      <small>{item.keterangan ?? "Pengumuman"}</small>
                      <Link href={item.href}>{item.nama}</Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className={styles.kosong}>Belum ada pengumuman resmi.</p>
              )}
              <Link className={styles.panelTautan} href="/pengumuman">
                Semua pengumuman <span aria-hidden="true">→</span>
              </Link>
            </section>

            <section className={styles.panelSisi} aria-labelledby="songket-agenda">
              <header className={styles.panelKepala}>
                <p className={styles.rubrik}>Jadwal</p>
                <h3 id="songket-agenda">Agenda kegiatan</h3>
              </header>
              <p className={styles.panelTeks}>
                Musyawarah desa, posyandu, dan kegiatan pelayanan warga dijadwalkan pada halaman
                agenda.
              </p>
              <Link className={styles.panelTautan} href="/agenda">
                Lihat agenda <span aria-hidden="true">→</span>
              </Link>
            </section>
          </aside>
        </div>
      </section>

      {/* Sambutan sebagai kutipan emas. */}
      <section className={styles.sambutan} aria-labelledby="songket-sambutan">
        <div className={styles.sambutanKiri}>
          <p className={styles.rubrik}>Sambutan</p>
          <h2 id="songket-sambutan">Dari kepala desa</h2>
          <div className={styles.sambutanOrang}>
            {sambutan.fotoUrl ? (
              <Image
                src={sambutan.fotoUrl}
                alt=""
                width={58}
                height={58}
                unoptimized
                className={styles.sambutanFoto}
              />
            ) : null}
            <span>
              <strong>{sambutan.nama ?? "Kepala Desa"}</strong>
              <small>{sambutan.jabatan ?? "Kepala Desa"}</small>
            </span>
          </div>
        </div>
        <blockquote className={styles.kutipan}>{sambutan.teks}</blockquote>
      </section>

      {/* Profil desa dan pita foto. */}
      <section className={styles.bagian} id="profil-desa" aria-labelledby="songket-profil">
        <header className={styles.bagianKepala}>
          <div>
            <p className={styles.rubrik}>Tentang desa</p>
            <h2 id="songket-profil" className={styles.judulBagian}>
              Profil {villageName ?? "desa"}
            </h2>
          </div>
          <Link className={styles.tautanPanah} href="/profil">
            Profil lengkap <span aria-hidden="true">→</span>
          </Link>
        </header>

        <div className={styles.profilIsi}>
          <p className={styles.profilTeks}>{profil.teks}</p>
          {profil.gambarUrl ? (
            <Image
              src={profil.gambarUrl}
              alt={`Dokumentasi ${villageName ?? "desa"}`}
              width={520}
              height={330}
              unoptimized
              className={styles.profilFoto}
            />
          ) : null}
        </div>

        {profil.tautan.length ? (
          <ul className={styles.profilTautan}>
            {profil.tautan.map((item) => (
              <li key={item.href}>
                <Link className={styles.tautanKartu} href={item.href}>
                  <strong>{item.label}</strong>
                  <small>{item.deskripsi}</small>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}

        {galeri.albumSlug && galeri.foto.length ? (
          <div className={styles.pitaFoto}>
            {galeri.foto.slice(0, 5).map((foto) => (
              <Link
                key={foto.id}
                className={styles.pitaItem}
                href={`/galeri/${encodeURIComponent(galeri.albumSlug!)}`}
              >
                <Image src={foto.url} alt={foto.judul} fill unoptimized sizes="20vw" />
              </Link>
            ))}
          </div>
        ) : null}
      </section>

      <footer className={styles.tautanTerkait}>
        <span>Informasi lanjutan</span>
        <ul className={styles.tautanDaftar}>
          <li>
            <Link href="/informasi">Informasi desa</Link>
          </li>
          <li>
            <Link href="/dokumen">Dokumen publik</Link>
          </li>
          <li>
            <Link href="/potensi">Potensi desa</Link>
          </li>
          <li>
            <Link href="/kontak">Kontak pemerintah desa</Link>
          </li>
        </ul>
      </footer>
    </div>
  );
}

function angka(nilai: number): string {
  return new Intl.NumberFormat("id-ID").format(nilai);
}

/** Skor IDM 0..1 → lebar bar 0..100; nilai tak terbaca tidak dipaksa jadi nol. */
function persen(skor: string): number | null {
  const nilai = Number(String(skor).replace(",", "."));
  if (!Number.isFinite(nilai)) return null;
  return Math.min(100, Math.max(0, Math.round(nilai * 100)));
}
