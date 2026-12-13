import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getIdentitasFromRequest } from "@/features/info-desa/desa/application/resolve-village";
import { detailPerangkatPemerintahanPublik } from "@/features/info-desa/pemerintahan/application/publik";
import { daftarPerangkatPublik } from "@/features/info-desa/publik/application/konten-publik";
import { muatTemaPublik } from "@/features/info-desa/publik/application/website-admin";
import { mediaUrl } from "@/lib/media-url";
import { resepTata } from "@/themes/tata-halaman";

import { PublicSiteFooter, PublicSiteHeader } from "../../public-site-layout";
import { PublicThemeSurface } from "../../public-theme-surface";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

function fullName(item: { gelarDepan: string | null; nama: string; gelarBelakang: string | null }) {
  return [item.gelarDepan, item.nama, item.gelarBelakang].filter(Boolean).join(" ");
}

function dateLabel(value: string | null) {
  if (!value) return null;
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function roleDescription(role: string | null) {
  const name = (role ?? "").toLocaleLowerCase("id-ID");
  if (name.includes("kepala desa"))
    return "Memimpin penyelenggaraan pemerintahan desa, pembangunan, pembinaan kemasyarakatan, dan pemberdayaan masyarakat.";
  if (name.includes("sekretaris"))
    return "Mengoordinasikan administrasi pemerintahan desa, tata usaha, perencanaan, dan pelaporan.";
  if (name.includes("keuangan"))
    return "Membantu pengelolaan administrasi keuangan dan penatausahaan keuangan desa.";
  if (name.includes("perencanaan"))
    return "Mendukung penyusunan rencana program dan kegiatan pembangunan desa.";
  if (name.includes("pemerintahan"))
    return "Membantu pelaksanaan administrasi pemerintahan dan urusan kewilayahan desa.";
  if (name.includes("kesejahteraan"))
    return "Mendukung pelaksanaan kegiatan pembangunan dan pemberdayaan masyarakat.";
  if (name.includes("pelayanan"))
    return "Mendukung pelayanan administrasi dan pemenuhan kebutuhan masyarakat.";
  if (name.includes("umum") || name.includes("tata usaha"))
    return "Mendukung administrasi umum, persuratan, tata usaha, dan kearsipan.";
  return "Melaksanakan tugas sesuai jabatan dan ketentuan penyelenggaraan pemerintahan desa.";
}

export async function generateMetadata({ params }: Props) {
  const [{ id }, desa] = await Promise.all([params, getIdentitasFromRequest()]);
  const perangkat = await daftarPerangkatPublik(desa.id);
  const item = perangkat.find((entry) => entry.id === Number(id));
  return {
    title: item
      ? `${fullName(item)} | ${desa.namaDesa ?? "Perangkat Desa"}`
      : "Perangkat desa tidak ditemukan",
  };
}

export default async function DetailPerangkatPage({ params }: Props) {
  const [{ id }, desa] = await Promise.all([params, getIdentitasFromRequest()]);
  const tema = await muatTemaPublik(desa.id);
  const numericId = Number(id);
  if (!Number.isSafeInteger(numericId) || numericId < 1) notFound();
  const perangkat = await daftarPerangkatPublik(desa.id);
  const item = perangkat.find((entry) => entry.id === numericId);
  if (!item) notFound();
  const detailPemerintahan = await detailPerangkatPemerintahanPublik(desa.id, item.id);

  const location = [desa.namaKecamatan, desa.namaKabupaten, desa.namaPropinsi]
    .filter(Boolean)
    .join(", ");
  const logoUrl = mediaUrl(desa.logo, desa.id);
  const photo = mediaUrl(item.foto, desa.id);
  const name = fullName(item);
  const others = perangkat.filter((entry) => entry.id !== item.id).slice(0, 6);
  const birthPlace = [item.tempatLahir, dateLabel(item.tanggalLahir)].filter(Boolean).join(", ");

  return (
    <main
      className="min-h-screen bg-(--public-background) text-(--public-text)"
      data-tema={tema?.slug}
    >
      <PublicSiteHeader
        desa={desa}
        location={location}
        logoUrl={logoUrl}
        activePath="/pemerintahan"
      />
      <PublicThemeSurface
        villageId={desa.id}
        villageName={desa.namaDesa}
        location={location}
        activePath="/perangkat"
        surface="profil"
      >
        <section className="relative overflow-hidden bg-[linear-gradient(110deg,var(--public-primary),var(--public-secondary)_58%,var(--public-accent))] text-white after:absolute after:-right-[4%] after:-bottom-[80px] after:-left-[4%] after:h-[115px] after:rotate-[-2deg] after:rounded-[50%_50%_0_0] after:bg-[linear-gradient(100deg,color-mix(in_srgb,var(--public-primary)_72%,transparent),color-mix(in_srgb,var(--public-accent)_79%,transparent))] after:content-['']">
          <div className="relative z-[1] mx-auto w-[min(1180px,calc(100%_-_84px))] pt-[15px] pb-[27px] max-[700px]:w-[calc(100%_-_32px)] max-[700px]:pt-[13px] max-[700px]:pb-[23px]">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-[11px] text-white/85"
            >
              <Link href="/" className="text-inherit no-underline">
                Beranda
              </Link>
              <span>›</span>
              <Link href="/pemerintahan" className="text-inherit no-underline">
                Pemerintahan Desa
              </Link>
              <span>›</span>
              <Link href="/pemerintahan#perangkat" className="text-inherit no-underline">
                Perangkat Desa
              </Link>
              <span>›</span>
              <span>Detail Perangkat</span>
            </nav>
            <h1 className="mt-[10px] mb-[5px] text-[32px] font-black tracking-[-0.04em] max-[700px]:text-[26px]">
              Detail Perangkat Desa
            </h1>
            <p className="m-0 max-w-[520px] text-[13px] leading-[1.5] text-white/90 max-[700px]:text-[12px]">
              Tugas, fungsi, dan jabatan perangkat desa.
            </p>
          </div>
        </section>

        <div className="mx-auto w-[min(1180px,calc(100%_-_48px))] max-[700px]:w-[calc(100%_-_24px)]">
          <nav
            className="relative z-[2] mt-[14px] mb-[12px] grid grid-cols-5 gap-[5px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) p-2 shadow-[0_4px_14px_#24457910] max-[700px]:grid-cols-2"
            aria-label="Navigasi pemerintahan"
          >
            <Link
              href="/profil"
              className="flex min-h-[43px] items-center justify-center gap-[9px] rounded-[10px] border-r border-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] text-[12px] font-extrabold text-(--public-text) no-underline max-[700px]:min-h-[44px]"
            >
              ♧ <span className="whitespace-nowrap">Profil Desa</span>
            </Link>
            <Link
              href="/pemerintahan#struktur"
              className="flex min-h-[43px] items-center justify-center gap-[9px] rounded-[10px] border-r border-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] text-[12px] font-extrabold text-(--public-text) no-underline max-[700px]:min-h-[44px]"
            >
              ⌘ <span className="whitespace-nowrap">Struktur Organisasi</span>
            </Link>
            <Link
              href="/pemerintahan#perangkat"
              className="flex min-h-[43px] items-center justify-center gap-[9px] rounded-[10px] border-r border-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] bg-[linear-gradient(105deg,var(--public-primary),var(--public-secondary))] text-[12px] font-extrabold text-white no-underline max-[700px]:min-h-[44px]"
            >
              ♙ <span className="whitespace-nowrap">Perangkat Desa</span>
            </Link>
            <Link
              href="/pemerintahan#bpd"
              className="flex min-h-[43px] items-center justify-center gap-[9px] rounded-[10px] border-r border-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] text-[12px] font-extrabold text-(--public-text) no-underline max-[700px]:min-h-[44px]"
            >
              ▧ <span className="whitespace-nowrap">Lembaga Desa</span>
            </Link>
            <Link
              href="/statistik"
              className="flex min-h-[43px] items-center justify-center gap-[9px] rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_8%,transparent)] text-[12px] font-extrabold text-(--public-text) no-underline max-[700px]:col-span-full max-[700px]:min-h-[44px]"
            >
              ♧ <span className="whitespace-nowrap">Demografi</span>
            </Link>
          </nav>

          <div
            data-tata={resepTata(tema?.slug).detail}
            className="dtl dtl-perangkat grid grid-cols-[290px_minmax(0,1fr)] gap-3 max-[1000px]:grid-cols-[245px_minmax(0,1fr)] max-[700px]:grid-cols-1"
          >
            <aside className="dtl-samping self-start rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) p-[13px] shadow-[0_4px_14px_#2445790c] max-[700px]:p-[10px]">
              <h2 className="mb-[10px] flex items-center gap-[9px] text-[16px] font-black max-[700px]:text-[14px]">
                <span className="text-[23px] text-(--public-accent)">♧</span> Daftar Perangkat Desa
              </h2>
              <div className="mb-[9px] flex items-center gap-[9px] rounded-[9px] border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] px-[10px] py-2 text-[11px] text-(--public-text)/70">
                ⌕ <span>Daftar perangkat aktif</span>
              </div>
              <div className="grid gap-[5px] max-[700px]:grid-cols-2">
                {perangkat.map((entry) => (
                  <Link
                    key={entry.id}
                    href={`/perangkat/${entry.id}`}
                    className={
                      entry.id === item.id
                        ? "flex min-w-0 items-center gap-[9px] rounded-[10px] border border-[color-mix(in_srgb,var(--public-primary)_45%,transparent)] bg-[linear-gradient(105deg,color-mix(in_srgb,var(--public-primary)_14%,transparent),color-mix(in_srgb,var(--public-accent)_14%,transparent))] p-[7px] text-(--public-accent) no-underline max-[700px]:gap-[6px] max-[700px]:p-[5px]"
                        : "flex min-w-0 items-center gap-[9px] rounded-[10px] border border-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_6%,transparent)] p-[7px] text-(--public-text) no-underline max-[700px]:gap-[6px] max-[700px]:p-[5px]"
                    }
                  >
                    <span className="relative grid h-12 w-12 flex-none place-items-center overflow-hidden rounded-[9px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] font-black text-(--public-accent) max-[700px]:h-[42px] max-[700px]:w-[38px]">
                      {mediaUrl(entry.foto, desa.id) ? (
                        <Image
                          src={mediaUrl(entry.foto, desa.id)!}
                          alt=""
                          fill
                          unoptimized
                          sizes="52px"
                          className="object-cover object-top"
                        />
                      ) : (
                        entry.nama.slice(0, 1).toUpperCase()
                      )}
                    </span>
                    <span className="grid min-w-0 flex-1 gap-[3px]">
                      <strong className="overflow-hidden text-[11px] font-black text-ellipsis whitespace-nowrap max-[700px]:text-[12px]">
                        {fullName(entry)}
                      </strong>
                      <small
                        className={
                          entry.id === item.id
                            ? "overflow-hidden text-[10px] text-(--public-accent) text-ellipsis whitespace-nowrap max-[700px]:text-[12px]"
                            : "overflow-hidden text-[10px] text-(--public-text)/70 text-ellipsis whitespace-nowrap max-[700px]:text-[12px]"
                        }
                      >
                        {entry.jabatan ?? "Perangkat Desa"}
                      </small>
                    </span>
                    <b className="text-[22px] max-[700px]:text-[16px]">›</b>
                  </Link>
                ))}
              </div>
            </aside>

            <div className="dtl-utama grid min-w-0 gap-[10px]">
              <section className="grid grid-cols-[210px_minmax(0,1fr)] gap-[15px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) p-[13px] shadow-[0_4px_14px_#2445790c] max-[1000px]:grid-cols-[170px_minmax(0,1fr)] max-[700px]:grid-cols-[120px_minmax(0,1fr)] max-[700px]:gap-[10px] max-[700px]:p-[9px]">
                <div className="relative grid min-h-[210px] place-items-center overflow-hidden rounded-[12px] bg-[linear-gradient(145deg,color-mix(in_srgb,var(--public-primary)_14%,transparent),color-mix(in_srgb,var(--public-accent)_14%,transparent))] text-[54px] font-black text-(--public-accent) max-[1000px]:min-h-[190px] max-[700px]:min-h-[160px]">
                  {photo ? (
                    <Image
                      src={photo}
                      alt={`Foto ${name}`}
                      fill
                      priority
                      unoptimized
                      sizes="220px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <span>{item.nama.slice(0, 1).toUpperCase()}</span>
                  )}
                </div>
                <div className="min-w-0 px-1 py-[5px]">
                  <h2 className="mb-[6px] text-[25px] font-black tracking-[-0.04em] max-[700px]:text-[17px]">
                    {name}
                  </h2>
                  <span className="inline-block rounded-[9px] bg-[linear-gradient(100deg,var(--public-primary),var(--public-secondary))] px-[14px] py-[6px] text-[12px] font-extrabold text-white max-[700px]:px-2 max-[700px]:py-[5px]">
                    {item.jabatan ?? "Perangkat Desa"}
                  </span>
                  <blockquote className="mt-3 mb-[15px] flex gap-[7px] text-[13px] leading-[1.5] font-semibold italic text-(--public-text) max-[700px]:my-2 max-[700px]:text-[12px]">
                    <span className="text-[34px] leading-[0.8] font-black not-italic text-(--public-accent)">
                      “
                    </span>
                    {roleDescription(item.jabatan)}
                  </blockquote>
                  <div className="grid grid-cols-2 gap-2 max-[700px]:grid-cols-1 max-[700px]:gap-[5px]">
                    <div className="flex min-h-[50px] items-center gap-[10px] rounded-[10px] border border-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_6%,transparent)] p-2 max-[700px]:min-h-[36px] max-[700px]:p-[5px]">
                      <b className="text-[23px] text-(--public-accent) max-[700px]:text-[17px]">
                        ▦
                      </b>
                      <span className="grid gap-[2px]">
                        <small className="text-[9px] text-(--public-text)/70">
                          Periode Jabatan
                        </small>
                        <strong className="text-[11px]">
                          {item.periode || "Belum dicantumkan"}
                        </strong>
                      </span>
                    </div>
                    <div className="flex min-h-[50px] items-center gap-[10px] rounded-[10px] border border-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_6%,transparent)] p-2 max-[700px]:min-h-[36px] max-[700px]:p-[5px]">
                      <b className="text-[23px] text-(--public-accent) max-[700px]:text-[17px]">
                        ♙
                      </b>
                      <span className="grid gap-[2px]">
                        <small className="text-[9px] text-(--public-text)/70">Status</small>
                        <strong className="text-[11px] text-[#098a36]">● Aktif</strong>
                      </span>
                    </div>
                  </div>
                </div>
              </section>

              <div className="grid grid-cols-2 gap-[9px] max-[700px]:grid-cols-1">
                <section className="min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) p-3 shadow-[0_4px_14px_#2445790c] max-[700px]:p-[10px]">
                  <h2 className="mb-[9px] flex items-center gap-2 text-[16px] font-black first-letter:text-(--public-accent) max-[700px]:text-[14px]">
                    ♙ Biodata Perangkat
                  </h2>
                  <dl className="m-0 grid gap-0">
                    <div className="grid grid-cols-[minmax(112px,0.9fr)_minmax(0,1fr)] gap-2 border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-[2px] py-[5px] text-[10px] leading-[1.35] last:border-b-0">
                      <dt className="font-extrabold">Nama Lengkap</dt>
                      <dd className="m-0 [overflow-wrap:anywhere]">{name}</dd>
                    </div>
                    <div className="grid grid-cols-[minmax(112px,0.9fr)_minmax(0,1fr)] gap-2 border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-[2px] py-[5px] text-[10px] leading-[1.35] last:border-b-0">
                      <dt className="font-extrabold">Jabatan</dt>
                      <dd className="m-0 [overflow-wrap:anywhere]">{item.jabatan ?? "—"}</dd>
                    </div>
                    <div className="grid grid-cols-[minmax(112px,0.9fr)_minmax(0,1fr)] gap-2 border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-[2px] py-[5px] text-[10px] leading-[1.35] last:border-b-0">
                      <dt className="font-extrabold">Tempat, Tanggal Lahir</dt>
                      <dd className="m-0 [overflow-wrap:anywhere]">
                        {birthPlace || "Belum dicantumkan"}
                      </dd>
                    </div>
                    <div className="grid grid-cols-[minmax(112px,0.9fr)_minmax(0,1fr)] gap-2 border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-[2px] py-[5px] text-[10px] leading-[1.35] last:border-b-0">
                      <dt className="font-extrabold">Jenis Kelamin</dt>
                      <dd className="m-0 [overflow-wrap:anywhere]">
                        {item.jenisKelamin === "male"
                          ? "Laki-laki"
                          : item.jenisKelamin === "female"
                            ? "Perempuan"
                            : "Belum dicantumkan"}
                      </dd>
                    </div>
                    <div className="grid grid-cols-[minmax(112px,0.9fr)_minmax(0,1fr)] gap-2 border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-[2px] py-[5px] text-[10px] leading-[1.35] last:border-b-0">
                      <dt className="font-extrabold">Pendidikan</dt>
                      <dd className="m-0 [overflow-wrap:anywhere]">
                        {item.pendidikan || "Belum dicantumkan"}
                      </dd>
                    </div>
                    <div className="grid grid-cols-[minmax(112px,0.9fr)_minmax(0,1fr)] gap-2 border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-[2px] py-[5px] text-[10px] leading-[1.35] last:border-b-0">
                      <dt className="font-extrabold">NIP</dt>
                      <dd className="m-0 [overflow-wrap:anywhere]">
                        {item.nip || "Belum dicantumkan"}
                      </dd>
                    </div>
                    <div className="grid grid-cols-[minmax(112px,0.9fr)_minmax(0,1fr)] gap-2 border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-[2px] py-[5px] text-[10px] leading-[1.35] last:border-b-0">
                      <dt className="font-extrabold">Periode Jabatan</dt>
                      <dd className="m-0 [overflow-wrap:anywhere]">
                        {item.periode || "Belum dicantumkan"}
                      </dd>
                    </div>
                  </dl>
                </section>
                <section className="min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) p-3 shadow-[0_4px_14px_#2445790c] max-[700px]:p-[10px]">
                  <h2 className="mb-[9px] flex items-center gap-2 text-[16px] font-black first-letter:text-(--public-accent) max-[700px]:text-[14px]">
                    ▤ Tugas dan Wewenang
                  </h2>
                  <p className="mb-[7px] text-[10px] text-(--public-text)/70">
                    Ruang lingkup tugas sesuai jabatan yang diemban.
                  </p>
                  <ul className="m-0 grid list-none gap-[7px] p-0">
                    <li className="relative border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] py-[7px] pr-2 pl-[25px] text-[10px] leading-[1.4] before:absolute before:top-[6px] before:left-[2px] before:grid before:h-4 before:w-4 before:place-items-center before:rounded-full before:bg-[#0db34b] before:text-[10px] before:font-black before:text-white before:content-['✓']">
                      {roleDescription(item.jabatan)}
                    </li>
                    <li className="relative border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] py-[7px] pr-2 pl-[25px] text-[10px] leading-[1.4] before:absolute before:top-[6px] before:left-[2px] before:grid before:h-4 before:w-4 before:place-items-center before:rounded-full before:bg-[#0db34b] before:text-[10px] before:font-black before:text-white before:content-['✓']">
                      Melaksanakan tugas sesuai ketentuan peraturan yang berlaku.
                    </li>
                    <li className="relative border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] py-[7px] pr-2 pl-[25px] text-[10px] leading-[1.4] before:absolute before:top-[6px] before:left-[2px] before:grid before:h-4 before:w-4 before:place-items-center before:rounded-full before:bg-[#0db34b] before:text-[10px] before:font-black before:text-white before:content-['✓']">
                      Berkoordinasi dengan unsur pemerintahan desa dan masyarakat sesuai bidang
                      tugas.
                    </li>
                  </ul>
                </section>
                <section className="min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) p-3 shadow-[0_4px_14px_#2445790c] max-[700px]:p-[10px]">
                  <h2 className="mb-[9px] flex items-center gap-2 text-[16px] font-black first-letter:text-(--public-accent) max-[700px]:text-[14px]">
                    ☎ Kontak Desa
                  </h2>
                  <div className="flex items-center gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-[3px] py-2">
                    <b className="grid h-7 w-7 flex-none place-items-center rounded-lg bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[17px] text-(--public-accent)">
                      ☎
                    </b>
                    <span className="grid min-w-0 gap-[2px]">
                      <small className="text-[9px] text-(--public-text)/70">
                        Telepon kantor desa
                      </small>
                      <strong className="text-[10px] [overflow-wrap:anywhere]">
                        {desa.telepon || "Belum tersedia"}
                      </strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-[3px] py-2">
                    <b className="grid h-7 w-7 flex-none place-items-center rounded-lg bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[17px] text-(--public-accent)">
                      ✉
                    </b>
                    <span className="grid min-w-0 gap-[2px]">
                      <small className="text-[9px] text-(--public-text)/70">Email desa</small>
                      <strong className="text-[10px] [overflow-wrap:anywhere]">
                        {desa.emailDesa || "Belum tersedia"}
                      </strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-[10px] border-b border-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] px-[3px] py-2">
                    <b className="grid h-7 w-7 flex-none place-items-center rounded-lg bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] text-[17px] text-(--public-accent)">
                      ⌖
                    </b>
                    <span className="grid min-w-0 gap-[2px]">
                      <small className="text-[9px] text-(--public-text)/70">Alamat kantor</small>
                      <strong className="text-[10px] [overflow-wrap:anywhere]">
                        {desa.alamatKantor || location || "Belum tersedia"}
                      </strong>
                    </span>
                  </div>
                </section>
                <section className="min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) p-3 shadow-[0_4px_14px_#2445790c] max-[700px]:p-[10px]">
                  <h2 className="mb-[9px] flex items-center gap-2 text-[16px] font-black first-letter:text-(--public-accent) max-[700px]:text-[14px]">
                    ▣ Dokumen Terkait
                  </h2>
                  {detailPemerintahan.dokumen.length ? (
                    <ul>
                      {detailPemerintahan.dokumen.map((doc) => (
                        <li key={doc.id}>
                          <a href={`/api/pemerintahan/dokumen/${doc.id}`}>
                            {doc.judul}
                            {doc.nomor ? ` · ${doc.nomor}` : ""}
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="rounded-[9px] border border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,transparent)] p-[15px] text-[10px] leading-[1.5] text-(--public-text)/70">
                      Belum ada dokumen jabatan yang dipublikasikan.
                    </div>
                  )}
                </section>
                <section className="min-w-0 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) p-3 shadow-[0_4px_14px_#2445790c] max-[700px]:p-[10px]">
                  <h2 className="mb-[9px] flex items-center gap-2 text-[16px] font-black first-letter:text-(--public-accent) max-[700px]:text-[14px]">
                    ▦ Riwayat Jabatan
                  </h2>
                  {detailPemerintahan.riwayat.length ? (
                    <ul>
                      {detailPemerintahan.riwayat.map((history) => (
                        <li key={history.id}>
                          <strong>{history.jabatan}</strong>
                          <br />
                          {history.mulai ?? "—"} – {history.selesai ?? "Sekarang"}
                          {history.nomorSk ? ` · SK ${history.nomorSk}` : ""}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="rounded-[9px] border border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,transparent)] p-[15px] text-[10px] leading-[1.5] text-(--public-text)/70">
                      Riwayat jabatan belum dipublikasikan.
                    </div>
                  )}
                </section>
              </div>
            </div>
          </div>

          <section className="mt-3 rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-(--public-surface) p-[14px] shadow-[0_4px_14px_#2445790c]">
            <div className="mb-[10px] flex items-center justify-between gap-3 max-[700px]:items-start">
              <div>
                <h2 className="m-0 text-[19px] font-black max-[700px]:text-[15px]">
                  ♧ Perangkat Desa Lainnya
                </h2>
                <p className="mt-[3px] text-[10px] text-(--public-text)/80 max-[700px]:text-[12px]">
                  Kenali perangkat desa lainnya yang turut mendukung penyelenggaraan pemerintahan.
                </p>
              </div>
              <Link
                href="/pemerintahan#perangkat"
                className="text-[10px] font-extrabold whitespace-nowrap text-(--public-accent) no-underline max-[700px]:text-[12px]"
              >
                Lihat Semua Perangkat →
              </Link>
            </div>
            {others.length ? (
              <div className="grid grid-cols-6 gap-[9px] max-[1000px]:grid-cols-3 max-[700px]:grid-cols-3">
                {others.map((entry) => (
                  <Link
                    href={`/perangkat/${entry.id}`}
                    className="flex min-w-0 flex-col items-center overflow-hidden rounded-[11px] border border-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] bg-(--public-surface) p-[7px] text-center text-(--public-text) no-underline"
                    key={entry.id}
                  >
                    <span className="relative grid h-[105px] w-full place-items-center overflow-hidden rounded-lg bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] text-[24px] font-black text-(--public-accent) max-[700px]:h-[85px]">
                      {mediaUrl(entry.foto, desa.id) ? (
                        <Image
                          src={mediaUrl(entry.foto, desa.id)!}
                          alt=""
                          fill
                          unoptimized
                          sizes="150px"
                          className="object-cover object-top"
                        />
                      ) : (
                        entry.nama.slice(0, 1).toUpperCase()
                      )}
                    </span>
                    <strong className="mt-[6px] w-full overflow-hidden text-[10px] font-black text-ellipsis whitespace-nowrap">
                      {fullName(entry)}
                    </strong>
                    <small className="mt-[3px] w-full overflow-hidden text-[9px] text-(--public-text)/70 text-ellipsis whitespace-nowrap">
                      {entry.jabatan ?? "Perangkat Desa"}
                    </small>
                    <b className="mt-[7px] text-[9px] text-(--public-accent)">Lihat Profil →</b>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="rounded-[9px] border border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,transparent)] p-[15px] text-[10px] leading-[1.5] text-(--public-text)/70">
                Belum ada perangkat desa lain yang dipublikasikan.
              </div>
            )}
          </section>

          <section className="my-3 grid grid-cols-[70px_minmax(0,1fr)_auto] items-center gap-[13px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_18%,transparent)] bg-[linear-gradient(110deg,color-mix(in_srgb,var(--public-primary)_14%,transparent),color-mix(in_srgb,var(--public-primary)_4%,transparent),color-mix(in_srgb,var(--public-accent)_12%,transparent))] px-[18px] py-[13px] shadow-[0_4px_14px_#2445790c] max-[700px]:grid-cols-[40px_minmax(0,1fr)] max-[700px]:gap-2 max-[700px]:p-[10px]">
            <span className="text-center text-[50px] text-(--public-accent) max-[700px]:text-[33px]">
              ♧
            </span>
            <div>
              <h2 className="m-0 text-[17px] font-black max-[700px]:text-[13px]">
                Kenali Seluruh Perangkat Desa
              </h2>
              <p className="mt-[3px] text-[11px] max-[700px]:text-[12px]">
                Lihat susunan organisasi dan informasi perangkat Pemerintah{" "}
                {desa.namaDesa ?? "Desa"}.
              </p>
            </div>
            <Link
              href="/pemerintahan"
              className="rounded-[24px] bg-[linear-gradient(100deg,var(--public-primary),var(--public-secondary))] px-[17px] py-[11px] text-[10px] font-black whitespace-nowrap text-white no-underline max-[700px]:col-start-2 max-[700px]:justify-self-start max-[700px]:px-3 max-[700px]:py-2 max-[700px]:text-[12px]"
            >
              Lihat Struktur Organisasi →
            </Link>
          </section>
        </div>
      </PublicThemeSurface>
      <PublicSiteFooter desa={desa} location={location} logoUrl={logoUrl} />
    </main>
  );
}
