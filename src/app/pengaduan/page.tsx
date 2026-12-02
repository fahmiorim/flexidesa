import type { Metadata } from "next";
import Link from "next/link";

import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import { getNavPublik } from "@/features/info-desa/publik/application/nav-publik";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { listPengaduanPublikData } from "@/features/layanan-warga/pengaduan/application/use-cases";
import { labelKategori, labelStatus } from "@/features/layanan-warga/pengaduan/domain/pengaduan";
import { mediaUrl } from "@/lib/media-url";
import { plainText } from "@/lib/plain-text";
import { resolveTema } from "@/themes/registry";
import { opsiAngka, validasiOpsiTenant } from "@/themes/types";

import { PublicShell } from "../public-shell";

export const metadata: Metadata = {
  title: "Pengaduan & Aspirasi",
  description: "Sampaikan pengaduan dan aspirasi kepada pemerintah desa.",
};
export const dynamic = "force-dynamic";

export default async function PengaduanPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const desa = await getIdentitasFromRequest();
  const params = await searchParams;
  const [allItems, tema] = await Promise.all([
    listPengaduanPublikData(desa.id),
    muatTemaPublik(desa.id),
  ]);
  const opsiTema = tema
    ? validasiOpsiTenant(resolveTema(tema.slug, tema.versi)?.opsi ?? [], tema.templateOptions)
    : {};
  const perHalaman = opsiAngka(opsiTema, "jumlah_pengaduan_perhalaman", 10);
  // `jumlah_pengaduan_perhalaman` adalah batas per halaman, bukan potongan
  // total: halaman berikutnya tetap dapat dibuka lewat `?page=`.
  const totalHalaman = Math.max(1, Math.ceil(allItems.length / perHalaman));
  const halamanDiminta = Number(params.page);
  const halaman =
    Number.isInteger(halamanDiminta) && halamanDiminta > 0
      ? Math.min(halamanDiminta, totalHalaman)
      : 1;
  const items = allItems.slice((halaman - 1) * perHalaman, halaman * perHalaman);
  const tautanHalaman = (n: number) => (n > 1 ? `/pengaduan?page=${n}` : "/pengaduan");
  return (
    <PublicShell
      villageName={desa.namaDesa ?? "Pemerintah Desa"}
      villageId={desa.id}
      surface="layanan"
      brandLabel="Pengaduan Masyarakat"
      navigation={await getNavPublik(desa.id)}
      location={[desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi]
        .filter(Boolean)
        .join(", ")}
      logoUrl={mediaUrl(desa.logo, desa.id)}
      alamat={desa.alamatKantor}
      telepon={desa.telepon}
      email={desa.emailDesa}
      activePath="/pengaduan"
    >
      <section className="relative overflow-hidden border-b border-white/20 bg-[radial-gradient(circle_at_82%_20%,rgb(255_255_255/0.18),transparent_28%),linear-gradient(112deg,var(--public-primary)_0%,color-mix(in_srgb,var(--public-primary)_70%,var(--public-accent))_48%,var(--public-accent)_100%)] pt-[54px] pb-[62px] text-white max-[700px]:pt-10 max-[700px]:pb-[46px]">
        <div className="relative z-[1] mx-auto w-[min(1120px,calc(100%-48px))] max-[700px]:w-[calc(100%-36px)]">
          <div className="flex gap-[10px] text-[10px] text-white/80">
            <Link href="/" className="font-bold text-white">
              Beranda
            </Link>
            <span>/</span>
            <span>Pengaduan</span>
          </div>
          <p className="mt-8 text-[10px] font-extrabold tracking-[0.15em] text-white/85">
            ASPIRASI & TRANSPARANSI
          </p>
          <h1 className="my-3 font-(--public-heading-font) text-[clamp(36px,5vw,56px)] leading-[1.1] font-extrabold tracking-[-0.06em] text-white">
            Pengaduan {desa.namaDesa ?? "Desa"}
          </h1>
          <p className="m-0 max-w-[700px] text-[13px] leading-[1.8] text-white/90">
            Kirim laporan, lacak tiket, atau lihat tindak lanjutnya.
          </p>
          <div className="modul-form-actions">
            <Link className="button button-primary" href="/pengaduan/baru">
              Kirim Pengaduan
            </Link>
            <Link className="button button-secondary" href="/pengaduan/lacak">
              Lacak Tiket
            </Link>
          </div>
        </div>
      </section>
      <section className="pt-[62px] pb-[90px] max-[700px]:pt-11 max-[700px]:pb-[66px]">
        <div className="mx-auto w-[min(1120px,calc(100%-48px))] max-[700px]:w-[calc(100%-36px)]">
          {items.length ? (
            <div className="grid gap-3">
              {items.map((item) => (
                <article
                  className="rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-7 shadow-[0_8px_24px_color-mix(in_srgb,var(--public-text)_8%,transparent)] max-[700px]:p-5"
                  key={item.id}
                >
                  <p className="m-0 text-[10px] font-extrabold tracking-[0.15em] text-(--public-accent)">
                    {labelKategori(item.kategori)} · {labelStatus(item.status)}
                  </p>
                  <h2 className="mt-2 mb-4 font-(--public-heading-font) text-[23px] font-extrabold tracking-[-0.04em] text-(--public-text)">
                    {item.judul}
                  </h2>
                  <p className="text-[14px] leading-[2] whitespace-pre-line text-(--public-text)">
                    {plainText(item.isi)}
                  </p>
                  <p className="text-[12px] leading-[1.8] text-[color-mix(in_srgb,var(--public-text)_55%,transparent)]">
                    Tiket {item.nomorTiket} · Disampaikan oleh {item.namaPelapor}
                  </p>
                  {item.tanggapan ? (
                    <div>
                      <strong>Tanggapan pemerintah desa</strong>
                      <p className="text-[14px] leading-[2] whitespace-pre-line text-(--public-text)">
                        {plainText(item.tanggapan)}
                      </p>
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-[14px] border border-dashed border-[color-mix(in_srgb,var(--public-text)_20%,transparent)] bg-(--public-surface) px-5 py-[46px] text-center">
              <strong className="mb-[7px] block text-[15px] text-(--public-text)">
                Belum ada pengaduan yang dipublikasikan
              </strong>
              <p className="m-0 text-[12px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
                Pengaduan hanya ditampilkan di sini setelah petugas menyetujui publikasinya.
              </p>
            </div>
          )}
          {totalHalaman > 1 ? (
            <nav
              aria-label="Navigasi halaman pengaduan"
              className="mt-6 flex items-center justify-between gap-4 border-t border-[color-mix(in_srgb,currentColor_12%,transparent)] pt-4 text-[0.9rem]"
            >
              {halaman > 1 ? (
                <Link href={tautanHalaman(halaman - 1)} className="font-semibold">
                  ← Sebelumnya
                </Link>
              ) : (
                <span />
              )}
              <span>
                Halaman {halaman} dari {totalHalaman}
              </span>
              {halaman < totalHalaman ? (
                <Link href={tautanHalaman(halaman + 1)} className="font-semibold">
                  Berikutnya →
                </Link>
              ) : (
                <span />
              )}
            </nav>
          ) : null}
        </div>
      </section>
    </PublicShell>
  );
}
