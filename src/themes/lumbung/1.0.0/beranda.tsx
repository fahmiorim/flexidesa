/* eslint-disable @next/next/no-img-element -- foto tenant berasal dari URL penyimpanan bebas */
import Link from "next/link";

import type { ThemeBerandaData } from "../../types";

export const realisasiLumbung = (belanja: number, realisasi: number) =>
  belanja > 0 ? Math.max(0, Math.min(100, Math.round((realisasi / belanja) * 100))) : 0;
export function tanggalLumbung(iso: string) {
  const date = new Date(`${iso.slice(0, 10)}T00:00:00Z`);
  return Number.isNaN(date.getTime())
    ? "Tanggal menyusul"
    : new Intl.DateTimeFormat("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }).format(date);
}
const rupiah = (n: number) => `Rp ${n.toLocaleString("id-ID")}`;
const eyebrow = "text-[10px] font-semibold uppercase tracking-[0.2em] text-lum-muted";
const heading = "mt-3 font-lum-display text-3xl leading-tight text-lum-forest sm:text-4xl";
export function BerandaLumbung({
  villageName,
  profil,
  statistik,
  sambutan,
  galeri,
  pengumuman,
  berita,
  agenda = [],
  layananSurat,
  apbdes = null,
  idm,
}: ThemeBerandaData) {
  const online = layananSurat === undefined || layananSurat.online;
  const adaAnggaran = apbdes !== null && (apbdes.pendapatan > 0 || apbdes.belanja > 0);
  const persen = apbdes ? realisasiLumbung(apbdes.belanja, apbdes.realisasiBelanja) : 0;
  return (
    <div
      data-native="lumbung"
      className="mx-auto w-[min(1180px,calc(100%-40px))] max-[700px]:w-[calc(100%-32px)] space-y-20 pb-16"
    >
      <nav
        aria-label="Keperluan warga"
        className="relative z-10 -mt-8 grid gap-px overflow-hidden rounded-2xl border border-lum-line bg-lum-line shadow-[0_24px_50px_-34px_rgb(0_0_0/0.5)] sm:grid-cols-2 lg:grid-cols-4"
      >
        {[
          {
            href: online ? "/layanan/surat" : "/layanan",
            judul: online ? "Ajukan surat" : "Info layanan surat",
            ket: layananSurat?.jamLayanan
              ? `Jam layanan ${layananSurat.jamLayanan}`
              : "Syarat dan jenis surat",
          },
          { href: "/pengaduan", judul: "Sampaikan aspirasi", ket: "Pengaduan dan usulan warga" },
          { href: "/agenda", judul: "Agenda desa", ket: "Jadwal kegiatan terdekat" },
          { href: "/transparansi/apbdes", judul: "Anggaran desa", ket: "APBDes yang terbuka" },
        ].map((l, i) => (
          <a
            key={l.href}
            href={l.href}
            className={`group flex items-center gap-4 p-5 no-underline ${i === 0 ? "bg-lum-forest text-lum-inverse" : "bg-lum-surface text-lum-ink"}`}
          >
            <span className="min-w-0">
              <strong className="block font-lum-display text-lg">{l.judul}</strong>
              <small
                className={`mt-1 block text-xs ${i === 0 ? "text-lum-inverse/80" : "text-lum-muted"}`}
              >
                {l.ket}
              </small>
            </span>
            <span
              aria-hidden="true"
              className="ml-auto transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </a>
        ))}
      </nav>
      <section
        id="lumbung-cerita"
        aria-labelledby="lumbung-cerita-judul"
        className="grid scroll-mt-6 items-start gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"
      >
        <div>
          <p className={eyebrow}>Berakar di tanah sendiri</p>
          <h2 id="lumbung-cerita-judul" className={heading}>
            Satu desa,
            <br />
            <span className="italic">banyak cerita.</span>
          </h2>
          <p className="mt-5 max-w-lg text-sm leading-7 text-lum-muted">{profil.teks}</p>
          <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-lum-line pt-6 sm:grid-cols-4">
            {[
              { label: "Penduduk", n: statistik.penduduk },
              { label: "Keluarga", n: statistik.keluarga },
              { label: "Dusun", n: statistik.dusun },
              { label: "Warga terdata", n: statistik.wargaTerdata },
            ].map((s) => (
              <div key={s.label}>
                <dd className="font-lum-display text-3xl text-lum-forest">
                  {s.n.toLocaleString("id-ID")}
                </dd>
                <dt className="mt-2 text-[10px] text-lum-muted">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
        <figure className="rounded-[2rem] bg-lum-soft p-7 sm:p-9">
          <span
            aria-hidden="true"
            className="font-lum-display text-5xl leading-none text-lum-forest"
          >
            “
          </span>
          <blockquote className="mt-1 font-lum-display text-xl leading-8 text-lum-forest">
            {sambutan.teks}
          </blockquote>
          <figcaption className="mt-6 border-t border-lum-line pt-5">
            <strong className="text-xs">{sambutan.nama ?? "Pemerintah Desa"}</strong>
            <span className="mt-1 block text-[10px] text-lum-muted">
              {sambutan.jabatan ?? "Kepala Desa"}
            </span>
          </figcaption>
        </figure>
      </section>
      <section id="lumbung-album" aria-labelledby="lumbung-album-judul" className="scroll-mt-6">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className={eyebrow}>Album kehidupan desa</p>
            <h2 id="lumbung-album-judul" className={heading}>
              Dekat dengan keseharian.
            </h2>
          </div>
          <p className="max-w-60 text-xs leading-6 text-lum-muted">
            Potret kegiatan, kebersamaan, dan sudut desa yang kita kenal.
          </p>
        </div>
        {galeri.foto.length ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {galeri.foto.slice(0, 4).map((f, i) => (
              <figure
                key={f.id}
                className={`rounded-2xl bg-lum-surface p-2.5 shadow-[0_18px_40px_-28px_rgb(0_0_0/0.45)] ${i % 2 ? "sm:mt-10" : ""}`}
              >
                <img
                  src={f.url}
                  alt={f.judul}
                  width={400}
                  height={500}
                  loading="lazy"
                  className="aspect-[4/5] w-full rounded-xl object-cover"
                />
                <figcaption className="mt-4 flex gap-3 text-xs">
                  <span className="text-lum-muted">0{i + 1}</span>
                  <strong className="font-normal">{f.judul}</strong>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <p className="rounded-3xl border border-lum-line p-7 text-sm text-lum-muted">
            Foto kegiatan desa belum tersedia.
          </p>
        )}
      </section>
      <section id="lumbung-kabar" aria-labelledby="lumbung-kabar-judul" className="scroll-mt-6">
        <p className={eyebrow}>Dari warga, untuk warga</p>
        <h2 id="lumbung-kabar-judul" className={heading}>
          Cerita yang sedang tumbuh.
        </h2>
        {berita.length ? (
          <div className="mt-8 space-y-5">
            {berita.slice(0, 4).map((b, i) => (
              <article
                key={b.id}
                className={
                  i === 0
                    ? "grid overflow-hidden rounded-[2rem] bg-lum-surface md:grid-cols-2"
                    : "grid items-baseline gap-3 border-b border-lum-line py-4 sm:grid-cols-[130px_minmax(0,1fr)]"
                }
              >
                {i === 0 && b.gambarUrl ? (
                  <img
                    src={b.gambarUrl}
                    alt=""
                    width={700}
                    height={450}
                    loading="lazy"
                    className="aspect-[14/9] h-full w-full object-cover"
                  />
                ) : null}
                <div className={i === 0 ? "self-center p-7 sm:p-10" : "contents"}>
                  <p className="text-[10px] text-lum-muted">{b.tanggal}</p>
                  <h3
                    className={
                      i === 0
                        ? "mt-4 font-lum-display text-2xl leading-9 text-lum-forest"
                        : "font-lum-display text-lg leading-7 text-lum-forest"
                    }
                  >
                    <Link href={`/berita/${b.slug}`} className="underline-offset-4 hover:underline">
                      {b.judul}
                    </Link>
                  </h3>
                  {i === 0 ? (
                    <span className="mt-5 inline-block rounded-full bg-lum-soft px-3 py-1 text-[10px] text-lum-forest">
                      Kabar pilihan desa
                    </span>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="mt-6 text-sm text-lum-muted">Belum ada berita yang diterbitkan.</p>
        )}
      </section>
      <section
        id="lumbung-temu"
        aria-labelledby="lumbung-temu-judul"
        className="scroll-mt-6 rounded-[2rem] bg-lum-soft p-6 sm:p-9"
      >
        <div className="mb-7">
          <p className={eyebrow}>Singgah sebentar</p>
          <h2 id="lumbung-temu-judul" className={heading}>
            Ruang temu warga.
          </h2>
        </div>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.1fr)]">
          <div>
            <h3 className="font-lum-display text-xl text-lum-forest">Catatan untuk warga</h3>
            {pengumuman.length ? (
              <ul className="mt-4 divide-y divide-lum-line">
                {pengumuman.slice(0, 3).map((p) => (
                  <li key={p.id} className="py-4">
                    <h4 className="text-sm font-semibold leading-6">
                      <Link href={p.href} className="underline-offset-4 hover:underline">
                        {p.nama}
                      </Link>
                    </h4>
                    {p.keterangan ? (
                      <p className="mt-2 text-xs leading-5 text-lum-muted">{p.keterangan}</p>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-xs text-lum-muted">Belum ada pengumuman.</p>
            )}
          </div>
          <div id="lumbung-agenda" className="scroll-mt-6">
            <h3 className="font-lum-display text-xl text-lum-forest">Mari berkumpul</h3>
            {agenda.length ? (
              <ol className="mt-4 space-y-5">
                {agenda.slice(0, 3).map((a) => (
                  <li key={a.id} className="border-l-2 border-lum-gold pl-4">
                    <p className="text-[10px] text-lum-muted">{tanggalLumbung(a.tanggal)}</p>
                    <h4 className="mt-2 text-sm font-semibold leading-6">
                      <Link href={`/agenda/${a.id}`} className="underline-offset-4 hover:underline">
                        {a.judul}
                      </Link>
                    </h4>
                    <p className="mt-1 text-xs leading-5 text-lum-muted">
                      {[a.jam, a.lokasi].filter(Boolean).join(" · ") || "Waktu dan lokasi menyusul"}
                    </p>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-4 text-xs text-lum-muted">Belum ada agenda yang diumumkan.</p>
            )}
          </div>
          <aside
            id="lumbung-layanan"
            aria-label="Bantuan layanan surat"
            className="scroll-mt-6 rounded-3xl bg-lum-forest p-6 text-lum-inverse"
          >
            <p className="text-[10px] uppercase tracking-widest text-lum-gold">
              Kami siap membantu
            </p>
            <h3 className="mt-3 font-lum-display text-2xl">Perlu mengurus surat?</h3>
            <p className="mt-4 text-xs font-semibold">
              {online ? "Surat online aktif" : "Surat di kantor desa"}
            </p>
            <p className="mt-2 text-xs leading-6 text-lum-inverse/80">
              {layananSurat?.jamLayanan
                ? `Jam layanan ${layananSurat.jamLayanan}`
                : "Jam layanan belum tersedia"}
            </p>
            <p className="mt-3 text-xs leading-6 text-lum-inverse/80">
              {online
                ? "Siapkan dokumen sebelum mengajukan surat mandiri."
                : "Kunjungi kantor desa untuk bantuan pengajuan surat."}
            </p>
            <details className="mt-5 border-t border-lum-inverse/20 pt-4">
              <summary className="cursor-pointer text-xs font-semibold text-lum-gold">
                Jenis surat & persyaratan
              </summary>
              {layananSurat?.jenisSurat.length ? (
                <ul className="mt-4 space-y-4 text-xs">
                  {layananSurat.jenisSurat.map((j) => (
                    <li key={j.nama}>
                      <strong>{j.nama}</strong>
                      <p className="mt-2 leading-5 text-lum-inverse/80">
                        {j.lampiran.length ? j.lampiran.join(", ") : "Persyaratan belum tersedia."}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-xs leading-5">
                  Jenis surat dan persyaratan belum tersedia. Konfirmasi ke kantor desa.
                </p>
              )}
            </details>
            <Link
              href={online ? "/layanan/surat" : "/layanan"}
              className="mt-5 inline-flex min-h-11 items-center rounded-full bg-lum-gold px-5 text-xs font-semibold text-lum-forest"
            >
              {online ? "Ajukan surat" : "Info layanan surat"}
            </Link>
          </aside>
        </div>
      </section>
      <section
        id="lumbung-anggaran"
        aria-labelledby="lumbung-anggaran-judul"
        className="grid scroll-mt-6 gap-8 border-t border-lum-line pt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]"
      >
        <div>
          <p className={eyebrow}>Dikelola bersama</p>
          <h2 id="lumbung-anggaran-judul" className={heading}>
            Bekal untuk
            <br />
            desa kita.
          </h2>
          <p className="mt-4 text-sm leading-7 text-lum-muted">
            Keterbukaan anggaran membantu warga memahami arah pembangunan {villageName ?? "desa"}.
          </p>
          {idm.skor !== null ? (
            <p className="mt-5 text-xs leading-6 text-lum-forest">
              Indeks Desa Membangun {idm.tahun}
              <br />
              <strong className="font-lum-display text-2xl">{idm.skor}</strong> ·{" "}
              {idm.status ?? "Status belum ditetapkan"}
            </p>
          ) : null}
        </div>
        <div className="rounded-3xl border border-lum-line bg-lum-surface p-7">
          {adaAnggaran ? (
            <>
              <h3 className="text-sm font-semibold">APBDes {apbdes.tahun}</h3>
              <dl className="mt-5 grid gap-5 sm:grid-cols-2">
                {[
                  { label: "Pendapatan desa", n: apbdes.pendapatan },
                  { label: "Belanja desa", n: apbdes.belanja },
                ].map((s) => (
                  <div key={s.label}>
                    <dt className="text-xs text-lum-muted">{s.label}</dt>
                    <dd className="mt-2 font-lum-display text-xl text-lum-forest">{rupiah(s.n)}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-7 flex justify-between text-xs">
                <span>Realisasi belanja</span>
                <strong>{persen}%</strong>
              </div>
              <div
                role="progressbar"
                aria-label="Realisasi anggaran Lumbung"
                aria-valuenow={persen}
                aria-valuemin={0}
                aria-valuemax={100}
                className="mt-3 h-3 overflow-hidden rounded-full bg-lum-soft"
              >
                <div
                  className="h-full rounded-full bg-lum-forest"
                  style={{ width: `${persen}%` }}
                />
              </div>
              <p className="mt-3 text-xs text-lum-muted">
                {rupiah(apbdes.realisasiBelanja)} terealisasi
              </p>
            </>
          ) : (
            <p className="text-sm leading-7 text-lum-muted">
              Ringkasan anggaran belum tersedia. Konfirmasi informasi transparansi ke kantor desa.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
