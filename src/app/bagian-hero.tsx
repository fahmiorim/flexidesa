import Image from "next/image";
import Link from "next/link";

import { mediaUrl } from "@/lib/media-url";
import { inisialNama } from "@/lib/utils";
import type { InfoLayananSurat } from "@/themes/types";

import { namaLengkap, type DesaPublik, type PerangkatBeranda } from "./bagian-beranda";

/**
 * Hero beranda mengikuti varian desain template tenant.
 *
 * Varian menentukan komposisi (foto di samping, di tengah, atau tanpa foto),
 * sehingga memilih template lain mengubah tampilan beranda, bukan hanya warna.
 * Warna hero mengikuti token tema aktif (`--public-*`); overlay yang dulu
 * biru hardcoded kini gradien dari token primary/secondary.
 */

type Varian = "klasik" | "modern" | "ringkas";

const HERO_INNER: Record<Varian, string> = {
  klasik:
    "relative z-[1] mx-auto grid min-h-[300px] w-[min(1180px,calc(100%-40px))] grid-cols-[250px_1fr] items-center gap-9 px-0 py-[14px] pb-7 max-[900px]:grid-cols-[190px_1fr] max-[900px]:gap-[22px] max-[620px]:min-h-[260px] max-[620px]:w-[calc(100%-24px)] max-[620px]:grid-cols-[105px_1fr] max-[620px]:gap-3 max-[620px]:py-2.5 max-[620px]:pb-5",
  modern:
    "relative z-[1] mx-auto grid min-h-[300px] w-[min(1180px,calc(100%-40px))] grid-cols-1 items-center justify-items-center gap-[14px] px-0 py-[26px] pb-[34px] text-center max-[620px]:min-h-[260px] max-[620px]:w-[calc(100%-24px)]",
  ringkas:
    "relative z-[1] mx-auto grid min-h-[240px] w-[min(1180px,calc(100%-40px))] grid-cols-1 items-center gap-9 px-0 py-6 pb-[30px] max-[900px]:gap-[22px] max-[620px]:w-[calc(100%-24px)] max-[620px]:gap-3",
};

const LEADER_VISUAL: Record<Varian, string> = {
  klasik:
    "relative h-[270px] w-[235px] self-end overflow-visible max-[900px]:h-[235px] max-[900px]:w-[185px] max-[620px]:h-[190px] max-[620px]:w-[105px]",
  modern: "relative order-[-1] h-[168px] w-[150px] self-center overflow-visible",
  ringkas: "hidden",
};

const LEADER_CAPTION: Record<Varian, string> = {
  klasik:
    "absolute bottom-0 left-0 grid min-w-[190px] gap-[3px] rounded-lg bg-[linear-gradient(100deg,var(--public-primary),color-mix(in_srgb,var(--public-secondary)_86%,black))] p-[8px_13px] shadow-[0_5px_14px_rgba(0,0,0,0.33)] max-[620px]:left-[-4px] max-[620px]:min-w-[120px] max-[620px]:p-1.5",
  modern: "hidden",
  ringkas:
    "absolute bottom-0 left-0 grid min-w-[190px] gap-[3px] rounded-lg bg-[linear-gradient(100deg,var(--public-primary),color-mix(in_srgb,var(--public-secondary)_86%,black))] p-[8px_13px] shadow-[0_5px_14px_rgba(0,0,0,0.33)] max-[620px]:left-[-4px] max-[620px]:min-w-[120px] max-[620px]:p-1.5",
};

const HERO_CONTENT: Record<Varian, string> = {
  klasik: "max-w-[650px] pb-3",
  modern: "max-w-[720px] pb-0",
  ringkas: "max-w-[760px] pb-0",
};

const HERO_ACTIONS: Record<Varian, string> = {
  klasik: "mt-4 flex flex-wrap gap-3 max-[620px]:mt-2.5 max-[620px]:gap-1.5",
  modern: "mt-4 flex flex-wrap justify-center gap-3 max-[620px]:mt-2.5 max-[620px]:gap-1.5",
  ringkas: "mt-4 flex flex-wrap gap-3 max-[620px]:mt-2.5 max-[620px]:gap-1.5",
};

export function HeroBeranda({
  desa,
  leader,
  heroImage,
  varian = "klasik",
  judulHero,
  subHero,
  layananSurat,
}: {
  desa: DesaPublik;
  leader: PerangkatBeranda | undefined;
  heroImage: string | null;
  varian?: "klasik" | "modern" | "ringkas";
  judulHero?: string;
  subHero?: string;
  /** Status layanan surat; bila tidak diisi, hero memakai CTA online lama. */
  layananSurat?: InfoLayananSurat;
}) {
  const fotoLeader = mediaUrl(leader?.foto, desa.id);
  // CTA adaptif (Lapis 3): tombol online hanya bila desa melayani surat
  // mandiri; bila tidak, slot yang sama menjadi kartu info layanan surat.
  const suratOffline = layananSurat !== undefined && !layananSurat.online;
  const jenisTampil = layananSurat?.jenisSurat.slice(0, 3) ?? [];
  const sisaJenis = (layananSurat?.jenisSurat.length ?? 0) - jenisTampil.length;
  return (
    <section
      className="relative min-h-[300px] overflow-hidden bg-[radial-gradient(circle_at_78%_18%,color-mix(in_srgb,var(--public-accent)_32%,transparent),transparent_55%),linear-gradient(110deg,color-mix(in_srgb,var(--public-secondary)_92%,black),var(--public-primary)_55%,color-mix(in_srgb,var(--public-accent)_40%,var(--public-primary)))] text-white after:pointer-events-none after:absolute after:-inset-x-[5%] after:-bottom-[75px] after:top-auto after:h-[150px] after:rotate-[-3deg] after:rounded-[50%_50%_0_0] after:bg-[linear-gradient(100deg,color-mix(in_srgb,var(--public-primary)_66%,transparent),color-mix(in_srgb,var(--public-accent)_73%,transparent))] after:content-[''] max-[620px]:min-h-[260px]"
      data-varian={varian}
    >
      {heroImage ? (
        <Image
          src={heroImage}
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-[center_42%] opacity-[0.92]"
        />
      ) : null}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,color-mix(in_srgb,var(--public-primary)_90%,black)_0%,color-mix(in_srgb,var(--public-primary)_70%,black)_48%,color-mix(in_srgb,var(--public-primary)_12%,transparent)_100%),linear-gradient(0deg,color-mix(in_srgb,var(--public-secondary)_33%,transparent),transparent_48%)]" />
      <div className={HERO_INNER[varian]} data-varian={varian}>
        <div className={LEADER_VISUAL[varian]}>
          {fotoLeader ? (
            <Image
              src={fotoLeader}
              alt={leader?.nama ?? ""}
              fill
              priority
              unoptimized
              sizes="(max-width: 700px) 40vw, 300px"
              className="object-contain object-bottom drop-shadow-[0_8px_16px_rgba(0,0,0,0.4)]"
            />
          ) : (
            <div className="grid h-[240px] place-content-center rounded-[100px_100px_16px_16px] bg-white/[0.12] text-center max-[620px]:h-[160px]">
              <span
                className="grid size-[110px] place-items-center rounded-full bg-(--public-accent) text-[44px] font-black text-black/85 max-[620px]:size-[72px] max-[620px]:text-[30px]"
                aria-hidden="true"
              >
                {inisialNama(namaLengkap(leader) || desa.namaDesa)}
              </span>
            </div>
          )}
          {leader ? (
            <div className={LEADER_CAPTION[varian]}>
              <strong className="text-[12px]">{namaLengkap(leader)}</strong>
              <span className="text-[10px] max-[620px]:text-[7px]">{leader.jabatan}</span>
            </div>
          ) : null}
        </div>
        <div className={HERO_CONTENT[varian]}>
          <span className="inline-flex items-center rounded-[30px] bg-(--public-accent) px-[11px] py-1.5 text-[10px] font-extrabold text-black/85 max-[620px]:text-[12px]">
            ◉ Portal Resmi {desa.namaDesa ?? "Desa"}
          </span>
          {varian !== "klasik" && leader ? (
            <p className="m-[10px_0_0] inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.02em] text-white/85">
              {namaLengkap(leader)} · {leader.jabatan}
            </p>
          ) : null}
          <h1 className="m-[13px_0_8px] font-(--public-heading-font) text-[clamp(30px,4vw,42px)] font-[850] leading-[1.06] tracking-[-0.045em] max-[620px]:text-[25px]">
            {judulHero || "Sistem Informasi Desa"}
            <br />
            {desa.namaDesa ?? "Desa Kami"}
          </h1>
          <p className="m-0 max-w-[510px] text-[14px] leading-[1.55] text-white/90 max-[620px]:text-[12px]">
            {subHero || (
              <>
                Media informasi, layanan publik, dan keterbukaan data untuk masyarakat{" "}
                {desa.namaDesa ?? "desa"}.
              </>
            )}
          </p>
          <div className={HERO_ACTIONS[varian]}>
            {suratOffline ? (
              <div className="grid max-w-[440px] content-start gap-1.5 rounded-[14px] border border-white/35 bg-black/25 p-3.5 text-left backdrop-blur-[8px]">
                <strong className="text-[12px]">Layanan Surat di Kantor Desa</strong>
                <span className="text-[11px] leading-[1.5] text-white/85">
                  Surat dilayani langsung di kantor desa
                  {layananSurat?.jamLayanan ? ` · jam layanan ${layananSurat.jamLayanan}` : ""}.
                </span>
                {jenisTampil.length ? (
                  <span className="text-[11px] leading-[1.5] text-white/85">
                    {jenisTampil.map((item) => item.nama).join(" · ")}
                    {sisaJenis > 0 ? ` +${sisaJenis} lainnya` : ""}
                  </span>
                ) : null}
                <Link href="/layanan" className="text-[11px] font-extrabold text-white underline">
                  Lihat Layanan →
                </Link>
              </div>
            ) : (
              <Link
                className="inline-flex min-h-11 items-center justify-center rounded-[10px] bg-(--public-accent) px-4 text-[11px] font-[850] text-black/85 max-[620px]:px-2 max-[620px]:text-[12px]"
                href="/layanan/surat"
              >
                ▤　Ajukan Surat Online
              </Link>
            )}
            <Link
              className="inline-flex min-h-11 items-center justify-center rounded-[10px] border border-white/75 bg-black/25 px-4 text-[11px] font-[850] text-white max-[620px]:px-2 max-[620px]:text-[12px]"
              href="/profil"
            >
              ▷　Lihat Profil Desa
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
