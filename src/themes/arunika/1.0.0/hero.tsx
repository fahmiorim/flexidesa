import Image from "next/image";
import Link from "next/link";

import { inisialNama } from "@/lib/utils";

import type { ThemeHeroProps } from "../../types";

/**
 * Hero beranda `arunika@1.0.0`.
 *
 * Panel ungu bertoken dengan sorotan aksen dan cincin dekoratif, judul dua
 * baris (nama desa memakai warna aksen), dua aksi, dan kartu kaca berisi
 * identitas kepala desa. Tipografi display besar dengan leading rapat;
 * kartu kaca meregang setinggi kolom kiri sehingga sisi kanan terisi penuh.
 * Baris aksi memakai perataan tengah agar tombol sekunder selalu berbentuk
 * pil — tidak pernah meregang setinggi kartu offline. Bila foto kepala desa
 * tidak tersedia, kartu memakai monogram inisial — tidak pernah ada kotak
 * penanda kosong. Bila foto utama tidak tersedia, panel memakai gradasi
 * bertoken sehingga kontras tetap aman. CTA utama adaptif: tombol
 * "Ajukan Surat Online" hanya bila desa melayani surat mandiri
 * (`layananSurat.online`); bila tidak, slot yang sama menjadi kartu info
 * layanan surat (jenis, syarat, jam layanan).
 * Seluruh nilai berasal dari `ThemeHeroProps`, sehingga tidak ada
 * field hero bersama yang hilang.
 */
export function HeroArunika({
  villageName,
  location,
  leaderName,
  leaderRole,
  leaderPhotoUrl,
  heroImageUrl,
  judulHero,
  subHero,
  ctaUtama,
  ctaSekunder,
  layananSurat,
}: ThemeHeroProps) {
  // CTA adaptif (Lapis 3): tombol online hanya bila desa melayani surat
  // mandiri; bila tidak, slot yang sama menjadi kartu info layanan surat
  // (jenis + syarat lampiran + jam layanan) dengan tautan ke halaman layanan.
  const suratOffline = layananSurat !== undefined && !layananSurat.online;
  const jenisTampil = layananSurat?.jenisSurat.slice(0, 3) ?? [];
  const sisaJenis = (layananSurat?.jenisSurat.length ?? 0) - jenisTampil.length;
  return (
    <section
      className="relative isolate overflow-hidden bg-[linear-gradient(120deg,var(--public-secondary)_0%,var(--public-primary)_55%,color-mix(in_srgb,var(--public-primary)_72%,var(--public-accent)_28%)_100%)] text-white"
      data-hero="arunika"
      data-native="arunika"
      aria-label="Sambutan beranda"
    >
      <span
        className="pointer-events-none absolute -top-[80px] right-[8%] z-0 size-[300px] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--public-accent)_50%,transparent)_0%,transparent_70%)] opacity-70"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute -top-[140px] -right-[140px] z-0 size-[440px] rounded-full border border-white/15"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute -top-[60px] -right-[60px] z-0 size-[280px] rounded-full border border-white/10"
        aria-hidden="true"
      />
      {heroImageUrl ? (
        <Image
          src={heroImageUrl}
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
          className="absolute inset-0 z-0 h-full w-full object-cover opacity-25"
        />
      ) : null}
      {heroImageUrl ? (
        <span
          className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(100deg,color-mix(in_srgb,var(--public-secondary)_78%,transparent)_0%,color-mix(in_srgb,var(--public-primary)_45%,transparent)_55%,transparent_100%)]"
          aria-hidden="true"
        />
      ) : null}

      <div className="relative z-[2] mx-auto grid w-[min(1180px,calc(100%-40px))] grid-cols-[minmax(0,1.12fr)_minmax(300px,0.88fr)] items-stretch gap-10 py-[clamp(44px,5vw,64px)] max-[900px]:grid-cols-1 max-[900px]:gap-8">
        <div className="flex flex-col items-start gap-[18px]">
          <p className="m-0 inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/[0.12] px-[14px] py-2 text-[13px] font-bold shadow-[0_4px_16px_rgba(0,0,0,0.18)]">
            <i className="size-2 rounded-full bg-(--public-accent)" aria-hidden="true" />
            <span>
              Portal Resmi {villageName ?? "Desa"}
              {location ? ` · ${location}` : null}
            </span>
          </p>

          <h1 className="m-0 font-(--public-heading-font) text-[clamp(40px,5.5vw,64px)] leading-[1.02] tracking-[-0.02em] font-extrabold text-balance">
            {judulHero}
            {villageName ? (
              <>
                <br />
                <span className="text-(--public-accent)">{villageName}</span>
              </>
            ) : null}
          </h1>

          <p className="m-0 max-w-[560px] text-[17px] leading-[1.6] text-white/85 max-[620px]:text-[15px]">
            {subHero}
          </p>

          <div className="mt-1.5 flex flex-wrap items-center gap-3">
            {suratOffline ? (
              <div className="grid max-w-[440px] content-start gap-2 rounded-[18px] border border-white/35 bg-white/[0.12] p-4 backdrop-blur-[8px]">
                <strong className="text-[15px]">Layanan Surat di Kantor Desa</strong>
                <p className="m-0 text-[13px] leading-[1.55] text-white/85">
                  Surat dilayani langsung di kantor desa
                  {layananSurat?.jamLayanan ? ` · jam layanan ${layananSurat.jamLayanan}` : ""}.
                </p>
                {jenisTampil.length ? (
                  <ul className="m-0 grid list-none gap-1 p-0 text-[13px] leading-[1.5] text-white/85">
                    {jenisTampil.map((item) => (
                      <li key={item.nama}>
                        ▤　{item.nama}
                        {item.lampiran.length
                          ? ` — syarat: ${item.lampiran.slice(0, 2).join(", ")}${item.lampiran.length > 2 ? ` +${item.lampiran.length - 2} lagi` : ""}`
                          : ""}
                      </li>
                    ))}
                    {sisaJenis > 0 ? <li>+{sisaJenis} jenis surat lainnya</li> : null}
                  </ul>
                ) : null}
                <Link
                  href="/layanan"
                  className="font-semibold text-white no-underline hover:underline"
                >
                  Lihat Layanan →
                </Link>
              </div>
            ) : (
              <Link
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-(--public-accent) px-[22px] py-[13px] text-[15px] font-bold text-black/85 no-underline shadow-[0_14px_30px_-12px_rgb(0_0_0/0.45)] transition duration-150 hover:-translate-y-px"
                href={ctaUtama.href}
              >
                {ctaUtama.label}
                <span aria-hidden="true">→</span>
              </Link>
            )}
            <Link
              className="inline-flex min-h-12 items-center gap-2 self-center rounded-full border border-white/55 bg-white/10 px-[22px] py-[13px] text-[15px] font-semibold text-white no-underline backdrop-blur-[8px] transition duration-150 hover:-translate-y-px hover:bg-white/20"
              href={ctaSekunder.href}
            >
              {ctaSekunder.label}
            </Link>
          </div>
        </div>

        <aside
          className="flex flex-col justify-between gap-[18px] rounded-[22px] border border-white/35 bg-white/[0.12] p-[22px] shadow-[0_24px_48px_-24px_rgb(0_0_0/0.35)] backdrop-blur-[8px]"
          aria-label="Pemerintah desa"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="text-[12px] font-bold uppercase tracking-[0.12em]">
              Pemerintah desa
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.14] px-2.5 py-[5px] text-[12px] font-semibold">
              <i aria-hidden="true" className="size-[7px] rounded-full bg-[#86efac]" />
              Aktif melayani
            </span>
          </div>

          <div className="flex items-center gap-[14px]">
            {leaderPhotoUrl ? (
              <span className="relative h-[80px] w-[80px] shrink-0 overflow-hidden rounded-full border-2 border-white/70">
                <Image
                  src={leaderPhotoUrl}
                  alt={leaderName ?? "Kepala desa"}
                  fill
                  unoptimized
                  sizes="96px"
                  className="object-cover"
                />
              </span>
            ) : (
              <span
                className="grid h-[80px] w-[80px] shrink-0 place-items-center rounded-full bg-(--public-accent) text-[28px] font-extrabold text-black/85"
                aria-hidden="true"
              >
                {inisialNama(leaderName ?? villageName)}
              </span>
            )}

            <span className="flex min-w-0 flex-col gap-[3px]">
              <small className="text-[12px] font-semibold uppercase tracking-[0.08em] text-white/75">
                {leaderRole ?? "Kepala Desa"}
              </small>
              <strong className="text-[20px] leading-[1.25]">
                {leaderName ?? "Pemerintah Desa"}
              </strong>
              {location ? <span className="text-[13px] text-white/80">{location}</span> : null}
            </span>
          </div>

          <div className="flex gap-5 border-t border-white/25 pt-[14px] text-[14px]">
            <Link href="/profil" className="font-semibold text-white no-underline hover:underline">
              Profil lengkap <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/pemerintahan"
              className="font-semibold text-white no-underline hover:underline"
            >
              Struktur perangkat
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
