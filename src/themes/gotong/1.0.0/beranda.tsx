/* eslint-disable @next/next/no-img-element -- foto tenant berasal dari URL penyimpanan bebas */
import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  FileText,
  MapPin,
  Megaphone,
  MessageCircle,
  MoveRight,
  Users,
} from "lucide-react";
import Link from "next/link";

import type { ThemeBerandaData } from "../../types";

const kartu = "border-2 border-got-ink bg-got-surface shadow-got";
export const realisasiGotong = (belanja: number, realisasi: number) =>
  belanja > 0 ? Math.max(0, Math.min(100, Math.round((realisasi / belanja) * 100))) : 0;
export function tanggalGotong(iso: string) {
  const t = new Date(`${iso.slice(0, 10)}T00:00:00Z`);
  return Number.isNaN(t.getTime())
    ? { hari: "–", bulan: "" }
    : {
        hari: String(t.getUTCDate()),
        bulan: new Intl.DateTimeFormat("id-ID", { month: "short", timeZone: "UTC" }).format(t),
      };
}
const rupiah = (n: number) =>
  n >= 1e9
    ? `Rp ${(n / 1e9).toLocaleString("id-ID", { maximumFractionDigits: 2 })} M`
    : n >= 1e6
      ? `Rp ${(n / 1e6).toLocaleString("id-ID", { maximumFractionDigits: 1 })} jt`
      : `Rp ${n.toLocaleString("id-ID")}`;

/** Gotong is a community activity board, not Cakrawala's service workspace. */
export function BerandaGotong({
  villageName,
  location,
  layananSurat,
  statistik,
  agenda = [],
  berita,
  pengumuman,
  apbdes = null,
  idm,
  profil,
  sambutan,
  galeri,
}: ThemeBerandaData) {
  const online = layananSurat === undefined || layananSurat.online;
  const utama = agenda[0];
  const adaAnggaran = apbdes !== null && (apbdes.pendapatan > 0 || apbdes.belanja > 0);
  const persen = apbdes ? realisasiGotong(apbdes.belanja, apbdes.realisasiBelanja) : 0;
  return (
    <div
      data-native="gotong"
      className="mx-auto w-[min(1180px,calc(100%-40px))] max-[700px]:w-[calc(100%-32px)] space-y-8 pb-10"
    >
      <section
        aria-label="Ringkasan warga"
        className="grid grid-cols-2 border-2 border-got-ink bg-got-surface md:grid-cols-4"
      >
        {[
          { label: "Penduduk", nilai: statistik.penduduk },
          { label: "Kepala keluarga", nilai: statistik.keluarga },
          { label: "Dusun", nilai: statistik.dusun },
          { label: "Warga terdata", nilai: statistik.wargaTerdata },
        ].map((s, i) => (
          <div
            key={s.label}
            className={`flex items-center justify-between gap-2 p-4 sm:p-5 ${i > 0 ? "md:border-l-2 md:border-got-ink" : ""} ${i % 2 ? "border-l-2 border-got-ink" : ""} ${i > 1 ? "border-t-2 border-got-ink md:border-t-0" : ""}`}
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-got-muted">
                {s.label}
              </p>
              <strong className="mt-1 block text-2xl font-extrabold">
                {s.nilai.toLocaleString("id-ID")}
              </strong>
            </div>
            {i === 0 ? (
              <Users
                size={22}
                className="hidden shrink-0 text-got-primary sm:block"
                aria-hidden="true"
              />
            ) : null}
          </div>
        ))}
      </section>
      <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-8">
          <section id="gotong-agenda" aria-labelledby="gotong-agenda-judul" className="scroll-mt-6">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-got-primary">
                  01 / Bergerak bareng
                </p>
                <h2
                  id="gotong-agenda-judul"
                  className="mt-1 text-2xl font-extrabold tracking-tight"
                >
                  Papan kegiatan warga
                </h2>
              </div>
              <span className="-rotate-2 border-2 border-got-ink bg-got-pink px-3 py-1 text-xs font-bold">
                Ayo ikut meramaikan!
              </span>
            </div>
            {utama ? (
              <div className={`${kartu} grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]`}>
                <article className="flex flex-col justify-between bg-got-primary p-6 text-got-inverse">
                  <div>
                    <span className="inline-block border border-got-inverse/40 px-2 py-1 text-[10px] font-bold uppercase tracking-wider">
                      Agenda pilihan
                    </span>
                    <h3 className="mt-5 text-2xl font-extrabold leading-tight">
                      <Link
                        href={`/agenda/${utama.id}`}
                        className="underline-offset-4 hover:underline"
                      >
                        {utama.judul}
                      </Link>
                    </h3>
                    <p className="mt-4 flex items-center gap-2 text-xs">
                      <MapPin size={15} aria-hidden="true" />
                      {utama.lokasi ?? "Lokasi menyusul"}
                    </p>
                  </div>
                  <div className="mt-8 flex items-end justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <strong className="text-5xl font-extrabold leading-none">
                        {tanggalGotong(utama.tanggal).hari}
                      </strong>
                      <span className="text-xs font-bold uppercase">
                        {tanggalGotong(utama.tanggal).bulan}
                        <br />
                        {utama.jam ?? "Jam menyusul"}
                      </span>
                    </div>
                    <a
                      href="#gotong-rincian-agenda"
                      className="grid size-10 shrink-0 place-items-center border-2 border-got-ink bg-got-yellow text-got-ink"
                      aria-label="Lihat rincian agenda"
                    >
                      <ArrowUpRight size={22} aria-hidden="true" />
                    </a>
                  </div>
                </article>
                <div id="gotong-rincian-agenda" className="scroll-mt-6 p-5">
                  <p className="mb-3 text-xs font-extrabold uppercase tracking-wide">
                    Catat tanggalnya
                  </p>
                  <ol className="divide-y-2 divide-got-line">
                    {agenda.slice(0, 3).map((a) => (
                      <li key={a.id} className="flex gap-3 py-4">
                        <span className="flex w-10 shrink-0 flex-col items-center">
                          <strong className="text-2xl font-extrabold text-got-primary">
                            {tanggalGotong(a.tanggal).hari}
                          </strong>
                          <small className="text-[10px] font-bold uppercase">
                            {tanggalGotong(a.tanggal).bulan}
                          </small>
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-sm font-bold leading-5">
                            <Link
                              href={`/agenda/${a.id}`}
                              className="underline-offset-4 hover:underline"
                            >
                              {a.judul}
                            </Link>
                          </h3>
                          <p className="mt-2 text-[11px] leading-4 text-got-muted">
                            {[a.jam, a.lokasi].filter(Boolean).join(" · ") ||
                              "Waktu & lokasi menyusul"}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            ) : (
              <p className={`${kartu} p-6 text-sm text-got-muted`}>
                Belum ada agenda yang diumumkan.
              </p>
            )}
          </section>
          {berita.length ? (
            <section id="gotong-kabar" aria-labelledby="gotong-kabar-judul" className="scroll-mt-6">
              <p className="text-xs font-bold uppercase tracking-widest text-got-primary">
                02 / Cerita dari sekitar
              </p>
              <h2
                id="gotong-kabar-judul"
                className="mt-1 mb-4 text-2xl font-extrabold tracking-tight"
              >
                Kabar yang bikin dekat
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {berita.slice(0, 4).map((b, i) => (
                  <article key={b.id} className={`${kartu} flex flex-col`}>
                    {b.gambarUrl ? (
                      <img
                        src={b.gambarUrl}
                        alt=""
                        width={600}
                        height={320}
                        loading="lazy"
                        className="aspect-[2/1] w-full border-b-2 border-got-ink object-cover"
                      />
                    ) : (
                      <div
                        className={`flex items-center justify-between border-b-2 border-got-ink px-4 py-3 ${i % 2 ? "bg-got-pink" : "bg-got-yellow"}`}
                      >
                        <span className="text-xs font-extrabold uppercase">Catatan warga</span>
                        <MessageCircle size={20} aria-hidden="true" />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-4">
                      <p className="text-[10px] font-bold uppercase tracking-wide text-got-muted">
                        {b.tanggal}
                      </p>
                      <h3 className="mt-2 text-base font-extrabold leading-6">
                        <Link
                          href={`/berita/${b.slug}`}
                          className="underline-offset-4 hover:underline"
                        >
                          {b.judul}
                        </Link>
                      </h3>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ) : null}
        </div>
        <aside className="min-w-0 space-y-6" aria-label="Pojok warga">
          <section
            id="gotong-layanan"
            className={`${kartu} scroll-mt-6`}
            aria-labelledby="gotong-layanan-judul"
          >
            <div className="flex items-center justify-between border-b-2 border-got-ink bg-got-yellow p-4">
              <h2 id="gotong-layanan-judul" className="text-base font-extrabold">
                Urusan warga
              </h2>
              <FileText size={21} aria-hidden="true" />
            </div>
            <div className="p-5">
              <p className="text-xs font-bold text-got-primary">
                {online ? "Surat online aktif" : "Surat di kantor desa"}
              </p>
              <h3 className="mt-2 text-xl font-extrabold leading-tight">
                Surat beres,
                <br />
                aktivitas lanjut.
              </h3>
              <p className="mt-3 text-xs leading-6 text-got-muted">
                {online
                  ? "Siapkan dokumen untuk pengajuan surat secara mandiri."
                  : "Kunjungi kantor desa untuk mengajukan surat."}
              </p>
              <p className="mt-3 flex items-start gap-2 text-xs font-semibold">
                <Clock3 size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                {layananSurat?.jamLayanan
                  ? `Jam layanan ${layananSurat.jamLayanan}`
                  : "Jam layanan belum tersedia"}
              </p>
              <details className="mt-5 border-t-2 border-got-line pt-3">
                <summary className="cursor-pointer text-xs font-bold text-got-primary">
                  Jenis surat & persyaratan
                </summary>
                {layananSurat?.jenisSurat.length ? (
                  <ul className="mt-3 space-y-3">
                    {layananSurat.jenisSurat.map((j) => (
                      <li key={j.nama} className="text-xs leading-5">
                        <strong>{j.nama}</strong>
                        <p className="text-got-muted">
                          {j.lampiran.length
                            ? j.lampiran.join(", ")
                            : "Persyaratan belum tersedia."}
                        </p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-xs leading-5 text-got-muted">
                    Daftar persyaratan belum tersedia. Konfirmasi ke kantor desa.
                  </p>
                )}
              </details>
            </div>
            <Link
              href={online ? "/layanan/surat" : "/layanan"}
              className="flex items-center justify-between border-t-2 border-got-ink px-5 py-3 text-sm font-extrabold"
            >
              {online ? "Ajukan surat" : "Info layanan surat"}
              <MoveRight size={18} aria-hidden="true" />
            </Link>
          </section>
          {pengumuman.length ? (
            <section className={`${kartu} bg-got-pink`} aria-labelledby="gotong-pengumuman">
              <div className="flex items-center gap-2 border-b-2 border-got-ink p-4">
                <Megaphone size={20} aria-hidden="true" />
                <h2 id="gotong-pengumuman" className="text-base font-extrabold">
                  Jangan terlewat!
                </h2>
              </div>
              <ul className="divide-y-2 divide-got-ink/20 px-5">
                {pengumuman.slice(0, 3).map((p) => (
                  <li key={p.id} className="py-4">
                    <h3 className="text-sm font-bold leading-5">
                      <Link href={p.href} className="underline-offset-4 hover:underline">
                        {p.nama}
                      </Link>
                    </h3>
                    {p.keterangan ? <p className="mt-2 text-xs leading-5">{p.keterangan}</p> : null}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          <a
            href="#gotong-tentang"
            className={`${kartu} flex items-center justify-between gap-3 p-4 text-sm font-bold`}
          >
            Kenali desa kita
            <MoveRight size={20} className="shrink-0" aria-hidden="true" />
          </a>
        </aside>
      </div>
      <section id="gotong-data" aria-labelledby="gotong-data-judul" className="scroll-mt-6">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-got-primary">
              03 / Terbuka untuk semua
            </p>
            <h2 id="gotong-data-judul" className="mt-1 text-2xl font-extrabold">
              Uang desa, untuk warga.
            </h2>
          </div>
          {idm.skor !== null ? (
            <p className="border-2 border-got-ink bg-got-mint px-3 py-2 text-xs">
              <strong>Indeks Desa Membangun {idm.tahun}</strong> · {idm.skor} ·{" "}
              {idm.status ?? "Status belum ditetapkan"}
            </p>
          ) : null}
        </div>
        <div className={`${kartu} grid gap-5 p-6 md:grid-cols-[1fr_1fr_1.3fr]`}>
          <h3 className="text-lg font-extrabold">
            APBDes {adaAnggaran ? apbdes.tahun : ""}
            <span className="mt-2 block text-xs font-normal text-got-muted">
              Ringkasan anggaran desa
            </span>
          </h3>
          {adaAnggaran ? (
            <>
              <dl className="grid grid-cols-2 gap-4 md:grid-cols-1">
                <div>
                  <dt className="text-xs text-got-muted">Pendapatan</dt>
                  <dd className="mt-1 font-extrabold">{rupiah(apbdes.pendapatan)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-got-muted">Belanja</dt>
                  <dd className="mt-1 font-extrabold">{rupiah(apbdes.belanja)}</dd>
                </div>
              </dl>
              <div className="self-center">
                <div className="flex items-end justify-between gap-3">
                  <span className="text-xs font-bold">Realisasi belanja</span>
                  <strong className="text-3xl font-extrabold text-got-primary">{persen}%</strong>
                </div>
                <div
                  role="progressbar"
                  aria-label="Realisasi anggaran Gotong"
                  aria-valuenow={persen}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="mt-3 h-5 border-2 border-got-ink bg-got-yellow"
                >
                  <div className="h-full bg-got-primary" style={{ width: `${persen}%` }} />
                </div>
              </div>
            </>
          ) : (
            <p className="text-sm leading-6 text-got-muted md:col-span-2">
              Ringkasan anggaran belum tersedia. Lihat transparansi anggaran melalui informasi resmi
              kantor desa.
            </p>
          )}
        </div>
      </section>
      <section
        id="gotong-tentang"
        aria-labelledby="gotong-tentang-judul"
        className={`${kartu} scroll-mt-6`}
      >
        <div className="grid md:grid-cols-[1fr_1.3fr]">
          <div className="border-b-2 border-got-ink bg-got-yellow p-6 md:border-r-2 md:border-b-0">
            <p className="text-xs font-bold uppercase tracking-widest">Desa kita</p>
            <h2 id="gotong-tentang-judul" className="mt-3 text-3xl font-extrabold">
              Guyub warganya.
              <br />
              Maju desanya.
            </h2>
            <p className="mt-4 text-sm leading-7">{profil.teks}</p>
            <p className="mt-4 flex items-start gap-2 text-xs font-bold">
              <MapPin size={15} className="shrink-0" aria-hidden="true" />
              {location}
            </p>
          </div>
          <figure className="p-6">
            <p className="text-xs font-bold text-got-primary">DARI KEPALA DESA</p>
            <blockquote className="mt-4 text-sm leading-7">“{sambutan.teks}”</blockquote>
            <figcaption className="mt-5 text-sm font-extrabold">
              {sambutan.nama ?? "Kepala Desa"}
              <span className="mt-1 block text-xs font-normal text-got-muted">
                {sambutan.jabatan ?? `Pemerintah Desa ${villageName ?? ""}`}
              </span>
            </figcaption>
          </figure>
        </div>
      </section>
      <section aria-labelledby="gotong-galeri">
        <div className="mb-4 flex items-center justify-between">
          <h2 id="gotong-galeri" className="text-2xl font-extrabold">
            Momen bareng warga
          </h2>
          <CalendarDays size={24} aria-hidden="true" />
        </div>
        {galeri.foto.length ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {galeri.foto.slice(0, 4).map((f) => (
              <figure key={f.id} className={`${kartu} p-2`}>
                <img
                  src={f.url}
                  alt={f.judul}
                  width={400}
                  height={300}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="px-1 pt-3 pb-2 text-xs font-bold leading-5">
                  {f.judul}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <p className={`${kartu} p-6 text-sm text-got-muted`}>
            Foto kegiatan desa belum tersedia.
          </p>
        )}
      </section>
    </div>
  );
}
