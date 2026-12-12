import Link from "next/link";
import type { ReactNode } from "react";

import type { ThemeBerandaData } from "./types";

/**
 * Blok data bersama untuk beranda Arunika, Bening, Terang, Pesisir, Wastra,
 * Senja, Rimba, dan Kenanga.
 *
 * Blok hanya menyediakan isi (statistik, anggaran, layanan, pengumuman,
 * agenda, berita, profil, galeri). Susunan halaman — urutan bagian, ukuran
 * kartu, dan letak informasi — ditentukan oleh `beranda.tsx` tiap paket,
 * sedangkan warna berasal dari token `--ed-*` yang dibatasi pada
 * `[data-tema="<slug>"]` di `globals.css`.
 */

export function persenAnggaran(belanja: number, realisasi: number): number {
  return belanja > 0 ? Math.max(0, Math.min(100, Math.round((realisasi / belanja) * 100))) : 0;
}

export function tanggalPanjang(iso: string): string {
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

export function rupiah(nilai: number): string {
  if (Math.abs(nilai) >= 1e9)
    return `Rp ${(nilai / 1e9).toLocaleString("id-ID", { maximumFractionDigits: 2 })} M`;
  if (Math.abs(nilai) >= 1e6)
    return `Rp ${(nilai / 1e6).toLocaleString("id-ID", { maximumFractionDigits: 1 })} jt`;
  return `Rp ${Math.round(nilai).toLocaleString("id-ID")}`;
}

const TAUTAN =
  "mt-4 inline-block text-xs font-semibold text-ed-primary underline-offset-4 hover:underline";

export function Section({
  id,
  title,
  kicker,
  className = "",
  children,
}: {
  id: string;
  title: string;
  kicker?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-judul`} className={`min-w-0 scroll-mt-6 ${className}`}>
      {kicker ? <p className="edition-kicker">{kicker}</p> : null}
      <h2 id={`${id}-judul`} className="edition-heading">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function Stats({
  data,
  className = "grid grid-cols-2 gap-4 sm:grid-cols-4",
}: {
  data: ThemeBerandaData;
  className?: string;
}) {
  return (
    <dl className={className}>
      {[
        { label: "Penduduk", n: data.statistik.penduduk },
        { label: "Kepala keluarga", n: data.statistik.keluarga },
        { label: "Dusun", n: data.statistik.dusun },
        { label: "Warga terdata", n: data.statistik.wargaTerdata },
      ].map((s) => (
        <div key={s.label} className="edition-stat">
          <dt className="text-xs text-ed-muted">{s.label}</dt>
          <dd className="mt-2 text-3xl font-semibold tracking-tight">
            {s.n.toLocaleString("id-ID")}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function Budget({
  data,
  name,
  className = "",
}: {
  data: ThemeBerandaData;
  name: string;
  className?: string;
}) {
  const a = data.apbdes;
  if (!a || (a.pendapatan <= 0 && a.belanja <= 0))
    return (
      <div className={className}>
        <p className="text-sm leading-7 text-ed-muted">Ringkasan anggaran belum tersedia.</p>
        <Link href="/transparansi/apbdes" className={TAUTAN}>
          Lihat transparansi anggaran →
        </Link>
      </div>
    );
  const p = persenAnggaran(a.belanja, a.realisasiBelanja);
  return (
    <div className={className}>
      <h3 className="text-sm font-semibold">APBDes {a.tahun}</h3>
      <dl className="my-5 grid gap-4 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-ed-muted">Pendapatan</dt>
          <dd className="mt-2 text-lg font-semibold">{rupiah(a.pendapatan)}</dd>
        </div>
        <div>
          <dt className="text-xs text-ed-muted">Belanja</dt>
          <dd className="mt-2 text-lg font-semibold">{rupiah(a.belanja)}</dd>
        </div>
      </dl>
      <div className="flex justify-between gap-3 text-xs">
        <span>Realisasi belanja</span>
        <strong>{p}%</strong>
      </div>
      <div
        role="progressbar"
        aria-label={`Realisasi anggaran ${name}`}
        aria-valuenow={p}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-3 h-2 overflow-hidden rounded-full bg-ed-line"
      >
        <div className="h-full bg-ed-primary" style={{ width: `${p}%` }} />
      </div>
      <p className="mt-3 text-xs text-ed-muted">{rupiah(a.realisasiBelanja)} terealisasi</p>
      <Link href="/transparansi/apbdes" className={TAUTAN}>
        Rincian APBDes →
      </Link>
    </div>
  );
}

export function IDM({ data }: { data: ThemeBerandaData }) {
  return data.idm.skor !== null ? (
    <div className="mt-6 border-t border-ed-line pt-5">
      <p className="text-xs text-ed-muted">Indeks Desa Membangun {data.idm.tahun}</p>
      <p className="mt-2">
        <strong className="text-2xl">{data.idm.skor}</strong> ·{" "}
        {data.idm.status ?? "Status belum ditetapkan"}
      </p>
    </div>
  ) : null;
}

export function Service({ data }: { data: ThemeBerandaData }) {
  const s = data.layananSurat;
  const online = s === undefined || s.online;
  return (
    <div>
      <h3 className="text-lg font-semibold">Administrasi surat</h3>
      <p className="mt-3 inline-block rounded-full border border-ed-line bg-ed-soft px-3 py-1 text-xs font-semibold text-ed-ink">
        {online ? "Surat online aktif" : "Surat di kantor desa"}
      </p>
      <p className="mt-4 text-sm leading-7 text-ed-muted">
        {online
          ? "Siapkan dokumen sebelum menggunakan layanan pengajuan surat mandiri."
          : "Kunjungi kantor desa untuk bantuan pengajuan surat."}
      </p>
      <p className="mt-2 text-xs text-ed-muted">
        {s?.jamLayanan ? `Jam layanan ${s.jamLayanan}` : "Jam layanan belum tersedia"}
      </p>
      <details className="mt-5 border-t border-ed-line pt-4">
        <summary className="cursor-pointer text-sm font-semibold">
          Jenis surat & persyaratan
        </summary>
        {s?.jenisSurat.length ? (
          <ul className="mt-4 space-y-4 text-sm">
            {s.jenisSurat.map((j) => (
              <li key={j.nama}>
                <strong>{j.nama}</strong>
                <p className="mt-2 text-xs leading-6 text-ed-muted">
                  {j.lampiran.length ? j.lampiran.join(", ") : "Persyaratan belum tersedia."}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-xs leading-6 text-ed-muted">
            Jenis surat dan persyaratan belum tersedia. Konfirmasi ke kantor desa.
          </p>
        )}
      </details>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          href={online ? "/layanan/surat" : "/layanan"}
          className="inline-flex min-h-11 items-center rounded-full bg-ed-primary px-5 text-sm font-semibold text-ed-inverse"
        >
          {online ? "Ajukan surat" : "Info layanan surat"}
        </Link>
        <Link
          href="/pengaduan"
          className="inline-flex min-h-11 items-center rounded-full border border-ed-line px-5 text-sm font-semibold"
        >
          Sampaikan pengaduan
        </Link>
      </div>
    </div>
  );
}

export function Notices({
  data,
  className = "space-y-4",
}: {
  data: ThemeBerandaData;
  className?: string;
}) {
  return data.pengumuman.length ? (
    <ul className={className}>
      {data.pengumuman.slice(0, 3).map((p) => (
        <li key={p.id} className="edition-notice">
          <h3 className="text-sm font-semibold leading-6">
            <Link href={p.href} className="underline-offset-4 hover:underline">
              {p.nama}
            </Link>
          </h3>
          {p.keterangan ? (
            <p className="mt-2 text-xs leading-6 text-ed-muted">{p.keterangan}</p>
          ) : null}
        </li>
      ))}
    </ul>
  ) : (
    <p className="text-sm text-ed-muted">Belum ada pengumuman.</p>
  );
}

export function Agenda({
  data,
  className = "space-y-5",
}: {
  data: ThemeBerandaData;
  className?: string;
}) {
  return data.agenda?.length ? (
    <ol className={className}>
      {data.agenda.slice(0, 3).map((a) => (
        <li key={a.id} className="edition-agenda">
          <p className="text-xs font-semibold text-ed-primary">{tanggalPanjang(a.tanggal)}</p>
          <h3 className="mt-2 text-sm font-semibold leading-6">
            <Link href={`/agenda/${a.id}`} className="underline-offset-4 hover:underline">
              {a.judul}
            </Link>
          </h3>
          <p className="mt-2 text-xs leading-5 text-ed-muted">
            {[a.jam, a.lokasi].filter(Boolean).join(" · ") || "Waktu dan lokasi menyusul"}
          </p>
        </li>
      ))}
    </ol>
  ) : (
    <p className="text-sm text-ed-muted">Belum ada agenda yang diumumkan.</p>
  );
}

export function News({
  data,
  className = "grid gap-5 sm:grid-cols-2",
  feature = false,
}: {
  data: ThemeBerandaData;
  className?: string;
  feature?: boolean;
}) {
  return data.berita.length ? (
    <div className={className}>
      {data.berita.slice(0, 4).map((b, i) => (
        <article
          key={b.id}
          className={`edition-news ${feature && i === 0 ? "edition-news-feature" : ""}`}
        >
          {b.gambarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={b.gambarUrl}
              alt=""
              width={700}
              height={450}
              loading="lazy"
              className="edition-news-image aspect-[14/9] w-full object-cover"
            />
          ) : null}
          <div className="edition-news-copy">
            <p className="text-[11px] text-ed-muted">{b.tanggal}</p>
            <h3 className="mt-3 font-ed-display text-lg leading-7">
              <Link href={`/berita/${b.slug}`} className="underline-offset-4 hover:underline">
                {b.judul}
              </Link>
            </h3>
          </div>
        </article>
      ))}
    </div>
  ) : (
    <p className="text-sm text-ed-muted">Belum ada berita yang diterbitkan.</p>
  );
}

export function Profile({ data, quote = true }: { data: ThemeBerandaData; quote?: boolean }) {
  return (
    <div>
      <p className="text-sm leading-7 text-ed-muted">{data.profil.teks}</p>
      <p className="mt-4 text-xs text-ed-muted">{data.location}</p>
      {quote ? (
        <details className="mt-6 border-t border-ed-line pt-5">
          <summary className="cursor-pointer text-sm font-semibold">Sambutan kepala desa</summary>
          <blockquote className="mt-4 text-sm leading-7 text-ed-muted">
            “{data.sambutan.teks}”
          </blockquote>
          <p className="mt-4 text-xs font-semibold">{data.sambutan.nama ?? "Kepala Desa"}</p>
        </details>
      ) : null}
      <Link href="/profil" className={TAUTAN}>
        Profil lengkap desa →
      </Link>
    </div>
  );
}

export function Gallery({
  data,
  className = "grid grid-cols-2 gap-4 sm:grid-cols-4",
}: {
  data: ThemeBerandaData;
  className?: string;
}) {
  const href = data.galeri.albumSlug ? `/galeri/${data.galeri.albumSlug}` : "/galeri";
  return data.galeri.foto.length ? (
    <div>
      <div className={className}>
        {data.galeri.foto.slice(0, 4).map((f) => (
          <figure key={f.id} className="edition-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={f.url}
              alt={f.judul}
              width={500}
              height={400}
              loading="lazy"
              className="edition-photo-image aspect-[5/4] w-full object-cover"
            />
            <figcaption className="mt-3 text-xs leading-5 text-ed-muted">{f.judul}</figcaption>
          </figure>
        ))}
      </div>
      <Link href={href} className={TAUTAN}>
        Lihat galeri →
      </Link>
    </div>
  ) : (
    <p className="text-sm text-ed-muted">Foto kegiatan desa belum tersedia.</p>
  );
}

/** Pembungkus lebar konten beranda, selaras dengan header dan footer bersama. */
export const WADAH = "mx-auto w-[min(1180px,calc(100%-40px))] max-[700px]:w-[calc(100%-32px)]";
