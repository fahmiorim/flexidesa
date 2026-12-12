/* eslint-disable @next/next/no-img-element -- foto tenant berasal dari URL penyimpanan bebas */
import {
  ArrowRight,
  Building2,
  CalendarDays,
  Clock3,
  FileText,
  MapPin,
  Megaphone,
} from "lucide-react";
import Link from "next/link";

import type { ThemeBerandaData } from "../../types";

const panel = "border border-bal-border bg-bal-surface";
export const realisasiBalai = (belanja: number, realisasi: number) =>
  belanja > 0 ? Math.max(0, Math.min(100, Math.round((realisasi / belanja) * 100))) : 0;
export function tanggalBalai(iso: string) {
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
const rupiah = (n: number) =>
  n >= 1e9
    ? `Rp ${(n / 1e9).toLocaleString("id-ID", { maximumFractionDigits: 2 })} M`
    : n >= 1e6
      ? `Rp ${(n / 1e6).toLocaleString("id-ID", { maximumFractionDigits: 1 })} jt`
      : `Rp ${n.toLocaleString("id-ID")}`;
function Judul({ nomor, judul, id }: { nomor: string; judul: string; id: string }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center border border-bal-border text-xs font-semibold text-bal-primary">
        {nomor}
      </span>
      <h2 id={id} className="text-xl font-bold tracking-tight">
        {judul}
      </h2>
      <span className="h-px flex-1 bg-bal-border" aria-hidden="true" />
    </div>
  );
}
/** Formal civic portal: notices → institutional profile/finance → service directory → news register/agenda → documentation. */
export function BerandaBalai({
  villageName,
  location,
  pengumuman,
  sambutan,
  profil,
  statistik,
  idm,
  apbdes = null,
  layananSurat,
  berita,
  agenda = [],
  galeri,
}: ThemeBerandaData) {
  const online = layananSurat === undefined || layananSurat.online;
  const adaAnggaran = apbdes !== null && (apbdes.pendapatan > 0 || apbdes.belanja > 0);
  const persen = apbdes ? realisasiBalai(apbdes.belanja, apbdes.realisasiBelanja) : 0;
  return (
    <div
      data-native="balai"
      className="mx-auto w-[min(1180px,calc(100%-40px))] max-[700px]:w-[calc(100%-32px)] space-y-10 pb-12"
    >
      {pengumuman.length ? (
        <section
          aria-labelledby="balai-maklumat"
          className={`${panel} border-l-4 border-l-bal-gold`}
        >
          <div className="grid md:grid-cols-[180px_minmax(0,1fr)]">
            <div className="flex items-center gap-2 border-b border-bal-border bg-bal-soft p-5 md:border-r md:border-b-0">
              <Megaphone size={20} className="shrink-0 text-bal-primary" aria-hidden="true" />
              <h2 id="balai-maklumat" className="text-xs font-bold uppercase tracking-widest">
                Maklumat resmi
              </h2>
            </div>
            <ul className="grid divide-y divide-bal-border md:grid-cols-3 md:divide-x md:divide-y-0">
              {pengumuman.slice(0, 3).map((p) => (
                <li key={p.id} className="p-4">
                  <h3 className="text-sm font-semibold leading-5">
                    <Link href={p.href} className="underline-offset-4 hover:underline">
                      {p.nama}
                    </Link>
                  </h3>
                  {p.keterangan ? (
                    <p className="mt-2 text-xs leading-5 text-bal-muted">{p.keterangan}</p>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
      <section
        id="balai-pemerintahan"
        aria-labelledby="balai-pemerintahan-judul"
        className="scroll-mt-6"
      >
        <Judul nomor="01" judul="Pemerintahan & keterbukaan" id="balai-pemerintahan-judul" />
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <article className={panel}>
            <div className="grid sm:grid-cols-[minmax(0,1fr)_150px]">
              <div className="p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-bal-primary">
                  Pemerintah Desa {villageName ?? ""}
                </p>
                <h3 className="mt-3 text-2xl font-bold leading-tight">
                  Melayani dengan amanah.
                  <br />
                  Membangun dengan terbuka.
                </h3>
                <p className="mt-4 text-sm leading-7 text-bal-muted">{profil.teks}</p>
                <p className="mt-4 flex items-start gap-2 text-xs text-bal-muted">
                  <MapPin size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                  {location}
                </p>
              </div>
              <dl className="grid grid-cols-2 border-t border-bal-border bg-bal-soft sm:grid-cols-1 sm:border-t-0 sm:border-l">
                {[
                  { label: "Penduduk", n: statistik.penduduk },
                  { label: "Kepala keluarga", n: statistik.keluarga },
                  { label: "Dusun", n: statistik.dusun },
                  { label: "Warga terdata", n: statistik.wargaTerdata },
                ].map((s) => (
                  <div key={s.label} className="border-b border-bal-border p-4 last:border-b-0">
                    <dt className="text-[10px] uppercase tracking-wide text-bal-muted">
                      {s.label}
                    </dt>
                    <dd className="mt-1 text-xl font-bold text-bal-primary">
                      {s.n.toLocaleString("id-ID")}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <details className="border-t border-bal-border p-6">
              <summary className="cursor-pointer text-sm font-semibold text-bal-primary">
                Baca sambutan kepala desa
              </summary>
              <blockquote className="mt-4 text-sm leading-7 text-bal-muted">
                “{sambutan.teks}”
              </blockquote>
              <p className="mt-4 text-sm font-bold">
                {sambutan.nama ?? "Kepala Desa"}
                <span className="mt-1 block text-xs font-normal text-bal-muted">
                  {sambutan.jabatan ?? "Kepala Desa"}
                </span>
              </p>
            </details>
          </article>
          <aside
            aria-label="Transparansi desa"
            className="border-t-4 border-bal-gold bg-bal-navy p-6 text-bal-inverse"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-bal-gold">
              Akuntabilitas publik
            </p>
            <h3 className="mt-2 text-xl font-bold">APBDes {adaAnggaran ? apbdes.tahun : ""}</h3>
            {adaAnggaran ? (
              <>
                <dl className="mt-5 divide-y divide-bal-inverse/20">
                  {[
                    { label: "Pendapatan", n: apbdes.pendapatan },
                    { label: "Belanja", n: apbdes.belanja },
                  ].map((s) => (
                    <div
                      key={s.label}
                      className="flex flex-wrap items-baseline justify-between gap-2 py-3"
                    >
                      <dt className="text-xs text-bal-inverse/75">{s.label}</dt>
                      <dd className="text-xl font-bold">{rupiah(s.n)}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-5 flex justify-between text-xs">
                  <span>Realisasi belanja</span>
                  <strong>{persen}%</strong>
                </div>
                <div
                  role="progressbar"
                  aria-label="Realisasi anggaran Balai"
                  aria-valuenow={persen}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="mt-2 h-2 bg-bal-inverse/20"
                >
                  <div className="h-full bg-bal-gold" style={{ width: `${persen}%` }} />
                </div>
              </>
            ) : (
              <p className="mt-5 text-sm leading-6 text-bal-inverse/80">
                Ringkasan anggaran belum tersedia. Lihat transparansi anggaran melalui informasi
                resmi kantor desa.
              </p>
            )}
            {idm.skor !== null ? (
              <div className="mt-6 border-t border-bal-inverse/20 pt-5">
                <p className="text-xs text-bal-inverse/75">Indeks Desa Membangun {idm.tahun}</p>
                <div className="mt-2 flex items-end justify-between gap-3">
                  <strong className="text-3xl font-bold">{idm.skor}</strong>
                  <span className="border border-bal-gold px-3 py-1 text-xs text-bal-gold">
                    {idm.status ?? "Status belum ditetapkan"}
                  </span>
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      </section>
      <section id="balai-layanan" aria-labelledby="balai-layanan-judul" className="scroll-mt-6">
        <Judul nomor="02" judul="Direktori pelayanan publik" id="balai-layanan-judul" />
        <div className={`${panel} grid md:grid-cols-[230px_minmax(0,1fr)]`}>
          <div className="border-b border-bal-border bg-bal-soft p-6 md:border-r md:border-b-0">
            <FileText size={27} className="text-bal-primary" aria-hidden="true" />
            <h3 className="mt-4 text-lg font-bold">Administrasi surat</h3>
            <p className="mt-2 text-xs font-semibold text-bal-primary">
              {online ? "Surat online aktif" : "Surat di kantor desa"}
            </p>
            <p className="mt-3 flex items-start gap-2 text-xs leading-5 text-bal-muted">
              <Clock3 size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
              {layananSurat?.jamLayanan
                ? `Jam layanan ${layananSurat.jamLayanan}`
                : "Jam layanan belum tersedia"}
            </p>
          </div>
          <div className="p-6">
            <p className="text-sm leading-6 text-bal-muted">
              {online
                ? "Layanan pengajuan surat mandiri tersedia. Siapkan dokumen sesuai jenis surat yang dibutuhkan."
                : "Pengajuan surat dilayani langsung di kantor desa. Petugas membantu pemeriksaan persyaratan."}
            </p>
            <details className="mt-4">
              <summary className="cursor-pointer text-sm font-semibold text-bal-primary">
                Lihat jenis surat dan persyaratan
              </summary>
              {layananSurat?.jenisSurat.length ? (
                <ul className="mt-4 divide-y divide-bal-border">
                  {layananSurat.jenisSurat.map((j) => (
                    <li key={j.nama} className="py-3 text-sm">
                      <strong>{j.nama}</strong>
                      <p className="mt-1 text-xs text-bal-muted">
                        {j.lampiran.length ? j.lampiran.join(", ") : "Persyaratan belum tersedia."}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-bal-muted">
                  Jenis surat dan persyaratan belum tersedia. Konfirmasi ke kantor desa.
                </p>
              )}
            </details>
            <Link
              href={online ? "/layanan/surat" : "/layanan"}
              className="mt-4 inline-flex min-h-11 items-center gap-2 border-t border-bal-border pt-3 text-sm font-bold text-bal-primary hover:underline"
            >
              {online ? "Ajukan surat" : "Info layanan surat"}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="mt-4 grid border border-bal-border bg-bal-surface sm:grid-cols-3">
          {[
            {
              label: "Informasi pemerintahan",
              text: "Profil desa dan sambutan",
              href: "#balai-pemerintahan",
              Ikon: Megaphone,
            },
            {
              label: "Jadwal pemerintah desa",
              text: "Agenda yang diumumkan",
              href: "#balai-agenda",
              Ikon: CalendarDays,
            },
            {
              label: "Informasi kantor desa",
              text: "Bantuan surat dan aspirasi",
              href: "#balai-kontak",
              Ikon: Building2,
            },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="flex items-center gap-3 border-b border-bal-border p-4 last:border-b-0 hover:bg-bal-soft sm:border-r sm:border-b-0 sm:last:border-r-0"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-md bg-bal-soft text-bal-primary">
                <s.Ikon size={18} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <strong className="block text-xs">{s.label}</strong>
                <small className="mt-1 block text-[11px] text-bal-muted">{s.text}</small>
              </span>
              <ArrowRight size={15} className="shrink-0 text-bal-primary" aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>
      <section aria-labelledby="balai-publikasi-judul">
        <Judul nomor="03" judul="Publikasi & agenda pemerintahan" id="balai-publikasi-judul" />
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          {berita.length ? (
            <div id="balai-kabar" className={`${panel} scroll-mt-6`}>
              <h3 className="border-b border-bal-border bg-bal-soft px-5 py-3 text-xs font-bold uppercase tracking-wider">
                Register kabar desa
              </h3>
              <ol className="divide-y divide-bal-border">
                {berita.slice(0, 4).map((b, i) => (
                  <li key={b.id}>
                    <article className="grid gap-4 p-5 sm:grid-cols-[32px_minmax(0,1fr)_100px]">
                      <span className="text-xs font-semibold text-bal-muted">0{i + 1}</span>
                      <div>
                        <p className="text-[10px] text-bal-muted">{b.tanggal}</p>
                        <h4 className="mt-2 text-sm font-semibold leading-6">
                          <Link
                            href={`/berita/${b.slug}`}
                            className="underline-offset-4 hover:underline"
                          >
                            {b.judul}
                          </Link>
                        </h4>
                      </div>
                      {b.gambarUrl ? (
                        <img
                          src={b.gambarUrl}
                          alt=""
                          width={200}
                          height={150}
                          loading="lazy"
                          className="aspect-[4/3] w-24 object-cover"
                        />
                      ) : null}
                    </article>
                  </li>
                ))}
              </ol>
            </div>
          ) : (
            <p className={`${panel} p-5 text-sm text-bal-muted`}>
              Belum ada berita yang diterbitkan.
            </p>
          )}
          <div id="balai-agenda" className={`${panel} scroll-mt-6`}>
            <h3 className="border-b border-bal-border bg-bal-soft px-5 py-3 text-xs font-bold uppercase tracking-wider">
              Agenda pemerintah desa
            </h3>
            {agenda.length ? (
              <ol className="space-y-5 p-5">
                {agenda.slice(0, 3).map((a) => (
                  <li key={a.id} className="border-l-2 border-bal-gold pl-4">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-bal-primary">
                      {tanggalBalai(a.tanggal)}
                    </p>
                    <h4 className="mt-2 text-sm font-semibold leading-5">
                      <Link href={`/agenda/${a.id}`} className="underline-offset-4 hover:underline">
                        {a.judul}
                      </Link>
                    </h4>
                    <p className="mt-2 text-xs leading-5 text-bal-muted">
                      {[a.jam, a.lokasi].filter(Boolean).join(" · ") || "Waktu dan lokasi menyusul"}
                    </p>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="p-5 text-sm text-bal-muted">Belum ada agenda yang diumumkan.</p>
            )}
          </div>
        </div>
      </section>
      <section aria-labelledby="balai-dokumentasi">
        <Judul nomor="04" judul="Dokumentasi desa" id="balai-dokumentasi" />
        {galeri.foto.length ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {galeri.foto.slice(0, 5).map((f, i) => (
              <figure
                key={f.id}
                className={`${panel} flex flex-col ${i === 0 ? "col-span-2 sm:row-span-2" : ""}`}
              >
                <img
                  src={f.url}
                  alt={f.judul}
                  width={400}
                  height={260}
                  loading="lazy"
                  className={`w-full object-cover ${i === 0 ? "aspect-[20/13] sm:aspect-auto sm:min-h-0 sm:flex-1" : "aspect-[20/13]"}`}
                />
                <figcaption className="p-3 text-xs leading-5 text-bal-muted">{f.judul}</figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <p className={`${panel} p-6 text-sm text-bal-muted`}>
            Foto kegiatan desa belum tersedia.
          </p>
        )}
      </section>
      <aside
        id="balai-kontak"
        aria-label="Informasi kantor desa"
        className="flex gap-4 border-t border-bal-border pt-6"
      >
        <Building2 size={24} className="shrink-0 text-bal-primary" aria-hidden="true" />
        <div>
          <h2 className="text-sm font-bold">Kantor Pemerintah Desa {villageName ?? ""}</h2>
          <p className="mt-2 text-xs leading-6 text-bal-muted">
            {location} · Hubungi kantor desa untuk bantuan layanan, atau{" "}
            <Link href="/pengaduan" className="font-semibold text-bal-primary hover:underline">
              sampaikan pengaduan
            </Link>
            .
          </p>
        </div>
      </aside>
    </div>
  );
}
