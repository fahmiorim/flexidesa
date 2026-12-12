/* eslint-disable @next/next/no-img-element -- foto tenant berasal dari URL penyimpanan bebas */
import {
  ArrowDownToLine,
  ArrowUpRight,
  CalendarDays,
  Check,
  CircleCheck,
  Clock3,
  FileText,
  Info,
  MessageSquare,
  Users,
} from "lucide-react";
import Link from "next/link";

import type { ThemeBerandaData } from "../../types";

const panel = "rounded-3xl border border-cak-border bg-cak-surface p-6";
const angka = (n: number) => n.toLocaleString("id-ID");
export function realisasiAnggaran(belanja: number, realisasi: number) {
  return belanja > 0 ? Math.max(0, Math.min(100, Math.round((realisasi / belanja) * 100))) : 0;
}
const uang = (n: number) =>
  n >= 1e9
    ? `Rp ${(n / 1e9).toLocaleString("id-ID", { maximumFractionDigits: 2 })} M`
    : `Rp ${angka(n)}`;

/** Dasbor layanan: ruang urus surat + status, aktivitas warga, lalu ringkasan desa.
 * Tidak menampilkan hitungan atau progres pengajuan yang tidak disediakan sumber data.
 */
export function BerandaCakrawala({
  layananSurat,
  statistik,
  berita,
  pengumuman,
  agenda = [],
  idm,
  apbdes = null,
  sambutan,
  profil,
  galeri,
}: ThemeBerandaData) {
  const online = layananSurat === undefined || layananSurat.online;
  const jenis = layananSurat?.jenisSurat ?? [];
  const persen = apbdes ? realisasiAnggaran(apbdes.belanja, apbdes.realisasiBelanja) : 0;
  const adaAnggaran = apbdes !== null && (apbdes.pendapatan > 0 || apbdes.belanja > 0);
  return (
    <div
      className="mx-auto w-[min(1180px,calc(100%-40px))] max-[700px]:w-[calc(100%-32px)] mt-8 space-y-7"
      data-native="cakrawala"
    >
      <section
        id="cakrawala-layanan"
        aria-labelledby="cakrawala-layanan-judul"
        className="scroll-mt-6"
      >
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-cak-primary">
              Ruang layanan
            </p>
            <h2 id="cakrawala-layanan-judul" className="mt-1 text-2xl font-bold tracking-tight">
              Apa yang ingin Anda urus?
            </h2>
          </div>
          <span className="text-xs text-cak-muted">Lebih mudah, dari satu halaman.</span>
        </div>
        <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
          <div className={panel}>
            <div className="flex items-start gap-4">
              <span className="rounded-2xl bg-cak-soft p-3 text-cak-primary">
                <FileText size={25} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-bold">Layanan surat desa</h3>
                <p className="mt-1 text-sm leading-6 text-cak-muted">
                  {online
                    ? "Siapkan dokumen sebelum mengajukan surat secara online."
                    : "Pengajuan surat dilayani langsung di kantor desa."}
                </p>
              </div>
            </div>
            <div className="mt-5 grid gap-2 sm:grid-cols-3" aria-label="Tahapan layanan surat">
              {[
                "Pilih jenis surat",
                "Siapkan persyaratan",
                online ? "Ajukan secara online" : "Datang ke kantor desa",
              ].map((s, i) => (
                <div key={s} className="rounded-xl bg-cak-canvas p-3">
                  <span className="text-xs font-bold text-cak-primary">0{i + 1}</span>
                  <p className="mt-2 text-xs font-semibold leading-5">{s}</p>
                </div>
              ))}
            </div>
            <details className="mt-4 border-t border-cak-border pt-4">
              <summary className="cursor-pointer text-sm font-semibold text-cak-primary">
                Lihat jenis surat & persyaratan
              </summary>
              <div className="mt-3 text-sm leading-6 text-cak-muted">
                {jenis.length ? (
                  <ul className="space-y-3">
                    {jenis.map((j) => (
                      <li key={j.nama}>
                        <strong className="text-cak-ink">{j.nama}</strong>
                        <p>
                          {j.lampiran.length
                            ? j.lampiran.join(", ")
                            : "Persyaratan belum tersedia."}
                        </p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>
                    Daftar jenis surat dan persyaratan belum tersedia. Silakan konfirmasi ke kantor
                    desa.
                  </p>
                )}
              </div>
            </details>
          </div>
          <aside
            className="flex flex-col justify-between rounded-3xl border border-cak-mint-border bg-cak-mint p-6"
            aria-labelledby="cakrawala-status"
          >
            <div>
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-widest text-cak-success">
                  Status layanan surat
                </p>
                <CircleCheck size={22} className="text-cak-success" aria-hidden="true" />
              </div>
              <h3 id="cakrawala-status" className="mt-5 text-2xl font-bold text-cak-ink">
                {online ? "Surat online aktif" : "Surat di kantor desa"}
              </h3>
              <p className="mt-2 text-sm leading-6 text-cak-success">
                {online
                  ? "Layanan pengajuan mandiri tersedia untuk warga."
                  : "Petugas desa membantu pengajuan surat di kantor."}
              </p>
            </div>
            <div className="mt-5 border-t border-cak-mint-border pt-4">
              <p className="flex items-center gap-2 text-sm font-semibold">
                <Clock3 size={16} aria-hidden="true" />
                {layananSurat?.jamLayanan
                  ? `Jam layanan ${layananSurat.jamLayanan}`
                  : "Jam layanan belum tersedia"}
              </p>
              <Link
                href={online ? "/layanan/surat" : "/layanan"}
                className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-cak-primary px-5 text-sm font-semibold text-white"
              >
                {online ? "Ajukan surat" : "Info layanan surat"}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {[
            {
              icon: MessageSquare,
              title: "Aspirasi warga",
              text: "Informasi kanal pengaduan",
              to: "#cakrawala-bantuan",
            },
            {
              icon: Users,
              title: "Data desa",
              text: "Penduduk & transparansi",
              to: "#cakrawala-data",
            },
            {
              icon: CalendarDays,
              title: "Agenda desa",
              text: "Jadwal kegiatan terdekat",
              to: "#cakrawala-agenda",
            },
          ].map(({ icon: Icon, title, text, to }) => (
            <a
              key={title}
              href={to}
              className="flex items-center gap-3 rounded-2xl border border-cak-border bg-cak-surface p-4 hover:border-cak-primary"
            >
              <Icon size={20} className="shrink-0 text-cak-primary" aria-hidden="true" />
              <span className="min-w-0 flex-1">
                <strong className="block text-sm">{title}</strong>
                <span className="mt-1 block text-xs text-cak-muted">{text}</span>
              </span>
              <ArrowUpRight size={16} className="shrink-0 text-cak-muted" aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>
      <div className="grid items-start gap-4 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-4">
          {pengumuman.length > 0 ? (
            <section className={panel} aria-labelledby="cakrawala-pengumuman">
              <div className="flex items-center gap-2">
                <Info size={18} className="text-cak-primary" aria-hidden="true" />
                <h2 id="cakrawala-pengumuman" className="text-lg font-bold">
                  Papan informasi
                </h2>
              </div>
              <ul className="mt-4 divide-y divide-cak-border">
                {pengumuman.slice(0, 3).map((p) => (
                  <li key={p.id} className="py-3">
                    <h3 className="text-sm font-semibold leading-6">
                      <Link href={p.href} className="underline-offset-4 hover:underline">
                        {p.nama}
                      </Link>
                    </h3>
                    {p.keterangan ? (
                      <p className="mt-1 text-xs leading-5 text-cak-muted">{p.keterangan}</p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          <section
            id="cakrawala-agenda"
            className={`${panel} scroll-mt-6`}
            aria-labelledby="cakrawala-agenda-judul"
          >
            <h2 id="cakrawala-agenda-judul" className="text-lg font-bold">
              Agenda terdekat
            </h2>
            {agenda.length ? (
              <ul className="mt-4 space-y-4">
                {agenda.slice(0, 3).map((a) => (
                  <li key={a.id} className="flex gap-3">
                    <span className="flex w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-cak-soft p-2 text-cak-primary">
                      <strong className="text-xl">{a.tanggal.slice(8, 10)}</strong>
                      <span className="text-[10px] font-semibold">
                        {new Intl.DateTimeFormat("id-ID", {
                          month: "short",
                          timeZone: "UTC",
                        }).format(new Date(`${a.tanggal}T00:00:00Z`))}
                      </span>
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold leading-6">
                        <Link
                          href={`/agenda/${a.id}`}
                          className="underline-offset-4 hover:underline"
                        >
                          {a.judul}
                        </Link>
                      </h3>
                      <p className="mt-1 text-xs text-cak-muted">
                        {[a.jam, a.lokasi].filter(Boolean).join(" · ") || "Waktu menyusul"}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm text-cak-muted">Belum ada agenda yang diumumkan.</p>
            )}
          </section>
        </div>
        {berita.length ? (
          <section id="cakrawala-kabar" className={panel} aria-labelledby="cakrawala-kabar-judul">
            <p className="text-xs font-semibold uppercase tracking-widest text-cak-primary">
              Dari desa kita
            </p>
            <h2 id="cakrawala-kabar-judul" className="mt-1 text-lg font-bold">
              Kabar & kegiatan
            </h2>
            <div className="mt-4 space-y-3">
              {berita.slice(0, 4).map((b, i) => (
                <article
                  key={b.id}
                  className={
                    i === 0
                      ? "overflow-hidden rounded-2xl bg-cak-canvas"
                      : "border-t border-cak-border pt-3"
                  }
                >
                  {i === 0 && b.gambarUrl ? (
                    <img
                      src={b.gambarUrl}
                      alt=""
                      width={600}
                      height={300}
                      loading="lazy"
                      className="aspect-[2/1] w-full object-cover"
                    />
                  ) : null}
                  <div className={i === 0 ? "p-4" : ""}>
                    <p className="text-xs text-cak-muted">{b.tanggal}</p>
                    <h3
                      className={`mt-1 font-semibold leading-6 ${i === 0 ? "text-base" : "text-sm"}`}
                    >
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
      <section id="cakrawala-data" className="scroll-mt-6" aria-labelledby="cakrawala-data-judul">
        <h2 id="cakrawala-data-judul" className="text-xl font-bold">
          Ringkasan desa
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "Penduduk", value: statistik.penduduk },
            { label: "Kepala keluarga", value: statistik.keluarga },
            { label: "Dusun", value: statistik.dusun },
            { label: "Warga terdata", value: statistik.wargaTerdata },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-cak-border bg-cak-surface p-5">
              <p className="text-xs text-cak-muted">{s.label}</p>
              <strong className="mt-2 block text-2xl font-bold tracking-tight">
                {angka(s.value)}
              </strong>
            </div>
          ))}
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-[1.5fr_1fr]">
          <div className={panel}>
            <h3 className="text-sm font-bold">APBDes {adaAnggaran ? apbdes.tahun : ""}</h3>
            {adaAnggaran ? (
              <>
                <dl className="mt-4 grid grid-cols-2 gap-4">
                  <div>
                    <dt className="text-xs text-cak-muted">Pendapatan</dt>
                    <dd className="mt-1 text-xl font-bold">{uang(apbdes.pendapatan)}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-cak-muted">Belanja</dt>
                    <dd className="mt-1 text-xl font-bold">{uang(apbdes.belanja)}</dd>
                  </div>
                </dl>
                <div className="mt-5 flex justify-between text-xs">
                  <span>Realisasi belanja</span>
                  <strong>{persen}%</strong>
                </div>
                <div
                  role="progressbar"
                  aria-label="Realisasi belanja"
                  aria-valuenow={persen}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="mt-2 h-2 overflow-hidden rounded-full bg-cak-soft"
                >
                  <div
                    style={{ width: `${persen}%` }}
                    className="h-full rounded-full bg-cak-primary"
                  />
                </div>
              </>
            ) : (
              <p className="mt-3 text-sm text-cak-muted">
                Lihat transparansi anggaran melalui informasi resmi kantor desa. Ringkasan anggaran
                belum tersedia.
              </p>
            )}
          </div>
          {idm.skor !== null ? (
            <div className={panel}>
              <p className="text-xs text-cak-muted">Indeks Desa Membangun {idm.tahun}</p>
              <strong className="mt-4 block text-4xl font-bold text-cak-primary">{idm.skor}</strong>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-cak-mint px-3 py-1 text-xs font-semibold text-cak-success">
                <Check size={13} aria-hidden="true" />
                {idm.status ?? "Status belum ditetapkan"}
              </span>
            </div>
          ) : null}
        </div>
      </section>
      <section
        id="cakrawala-tentang"
        className={`${panel} scroll-mt-6`}
        aria-labelledby="cakrawala-tentang-judul"
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-cak-primary">
              Pemerintah desa
            </p>
            <h2 id="cakrawala-tentang-judul" className="mt-1 text-xl font-bold">
              Melayani, bersama warga.
            </h2>
            <p className="mt-3 text-sm leading-7 text-cak-muted">{sambutan.teks}</p>
            <p className="mt-4 text-sm font-bold">{sambutan.nama ?? "Kepala Desa"}</p>
            <p className="mt-1 text-xs text-cak-muted">{sambutan.jabatan ?? "Kepala Desa"}</p>
          </div>
          <div>
            <h3 className="text-sm font-bold">Tentang desa kami</h3>
            <p className="mt-3 text-sm leading-7 text-cak-muted">{profil.teks}</p>
            {galeri.foto.length ? (
              <div className="mt-4 grid grid-cols-3 gap-2">
                {galeri.foto.slice(0, 3).map((f) => (
                  <figure key={f.id}>
                    <img
                      src={f.url}
                      alt={f.judul}
                      width={200}
                      height={160}
                      loading="lazy"
                      className="aspect-[5/4] w-full rounded-xl object-cover"
                    />
                    <figcaption className="mt-1 text-[10px] leading-4 text-cak-muted">
                      {f.judul}
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-cak-muted">Foto kegiatan desa belum tersedia.</p>
            )}
          </div>
        </div>
      </section>
      <aside
        id="cakrawala-bantuan"
        className="flex gap-3 rounded-2xl bg-cak-soft p-5 text-sm"
        aria-label="Bantuan layanan"
      >
        <ArrowDownToLine size={19} className="shrink-0 text-cak-primary" aria-hidden="true" />
        <p className="leading-6 text-cak-muted">
          <strong className="text-cak-ink">Perlu bantuan?</strong> Hubungi kantor desa untuk
          informasi surat atau{" "}
          <Link href="/pengaduan" className="font-semibold text-cak-primary hover:underline">
            sampaikan pengaduan
          </Link>
          .
        </p>
      </aside>
    </div>
  );
}
