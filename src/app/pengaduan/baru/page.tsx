import type { Metadata } from "next";
import Link from "next/link";

import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import { getNavPublik } from "@/features/info-desa/publik/application/nav-publik";
import { KATEGORI_PENGADUAN } from "@/features/layanan-warga/pengaduan/domain/pengaduan";
import { mediaUrl } from "@/lib/media-url";

import { PublicShell } from "../../public-shell";
import { kirimPengaduanAction } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Kirim Pengaduan" };

export default async function BuatPengaduanPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const [desa, params] = await Promise.all([getIdentitasFromRequest(), searchParams]);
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
      activePath="/pengaduan/baru"
    >
      <section className="relative overflow-hidden border-b border-white/20 bg-[radial-gradient(circle_at_82%_20%,rgb(255_255_255/0.18),transparent_28%),linear-gradient(112deg,var(--public-primary)_0%,color-mix(in_srgb,var(--public-primary)_70%,var(--public-accent))_48%,var(--public-accent)_100%)] pt-[54px] pb-[62px] text-white max-[700px]:pt-10 max-[700px]:pb-[46px]">
        <div className="relative z-[1] mx-auto w-[min(1120px,calc(100%-48px))] max-[700px]:w-[calc(100%-36px)]">
          <div className="flex gap-[10px] text-[10px] text-white/80">
            <Link href="/" className="font-bold text-white">
              Beranda
            </Link>
            <span>/</span>
            <Link href="/pengaduan" className="font-bold text-white">
              Pengaduan
            </Link>
            <span>/</span>
            <span>Kirim</span>
          </div>
          <p className="mt-8 text-[10px] font-extrabold tracking-[0.15em] text-white/85">
            ASPIRASI WARGA
          </p>
          <h1 className="my-3 font-(--public-heading-font) text-[clamp(36px,5vw,56px)] leading-[1.1] font-extrabold tracking-[-0.06em] text-white">
            Sampaikan Pengaduan
          </h1>
          <p className="m-0 max-w-[700px] text-[13px] leading-[1.8] text-white/90">
            Nomor tiket diberikan setelah laporan tersimpan.
          </p>
        </div>
      </section>
      <section className="pt-[62px] pb-[90px] max-[700px]:pt-11 max-[700px]:pb-[66px]">
        <div className="mx-auto w-[min(1120px,calc(100%-48px))] max-[700px]:w-[calc(100%-36px)]">
          <div className="rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-7 shadow-[0_8px_24px_color-mix(in_srgb,var(--public-text)_8%,transparent)] max-[700px]:p-5">
            {params.error ? (
              <p
                role="alert"
                className="rounded-[14px] border border-dashed border-[color-mix(in_srgb,var(--public-text)_20%,transparent)] bg-(--public-surface) px-5 py-[46px] text-center text-[12px] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]"
              >
                {params.error}
              </p>
            ) : null}
            <form action={kirimPengaduanAction} className="modul-form-grid">
              <label className="modul-field">
                Nama lengkap
                <input name="namaPelapor" required maxLength={100} autoComplete="name" />
              </label>
              <label className="modul-field">
                NIK (opsional)
                <input name="nik" inputMode="numeric" maxLength={16} pattern="[0-9]{0,16}" />
              </label>
              <label className="modul-field">
                Nomor WhatsApp/telepon
                <input name="telepon" type="tel" maxLength={30} autoComplete="tel" />
              </label>
              <label className="modul-field">
                Email (opsional)
                <input name="email" type="email" maxLength={100} autoComplete="email" />
              </label>
              <label className="modul-field">
                Alamat
                <input name="alamat" maxLength={255} autoComplete="street-address" />
              </label>
              <p className="modul-muted">
                Isi minimal satu identitas pelapor (NIK, nomor telepon, atau email) agar tiket dapat
                dilacak.
              </p>
              <label className="modul-field">
                Kategori
                <select name="kategori" required defaultValue="umum">
                  {KATEGORI_PENGADUAN.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="modul-field">
                Judul pengaduan
                <input name="judul" required minLength={5} maxLength={200} />
              </label>
              <label className="modul-field">
                Uraian pengaduan
                <textarea name="isi" required minLength={20} maxLength={4000} rows={6} />
              </label>
              <label className="modul-field">
                Lampiran bukti (opsional)
                <input
                  name="lampiran"
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml,application/pdf"
                />
                <small>Gambar maksimal 5 MB atau PDF maksimal 20 MB.</small>
              </label>
              <div className="modul-form-actions">
                <button className="button button-primary" type="submit">
                  Kirim Pengaduan
                </button>
                <Link className="button button-secondary" href="/pengaduan">
                  Kembali
                </Link>
              </div>
            </form>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
