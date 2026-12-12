import Image from "next/image";
import Link from "next/link";

import { mediaUrl } from "@/lib/media-url";

import {
  FotoPerangkat,
  namaLengkap,
  tugasJabatan,
  type LembagaPemerintahan,
  type PerangkatPemerintahan,
} from "./bagian-pemerintahan";

export function PerangkatDesaSection({
  perangkat,
  desaId,
}: {
  perangkat: PerangkatPemerintahan[];
  desaId: number;
}) {
  return (
    <section
      className="mt-[13px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-(--public-surface) p-[14px_15px] shadow-[0_5px_16px_rgb(0_0_0/0.06)] max-[640px]:p-[11px]"
      id="perangkat"
    >
      <div className="mb-[13px] flex items-center justify-between gap-3 max-[640px]:items-start">
        <div>
          <h2 className="m-0 flex items-center gap-[10px] font-(--public-heading-font) text-[19px] font-black tracking-[-0.035em] max-[640px]:text-[15px]">
            <span className="text-[25px] leading-none text-(--public-primary) max-[640px]:text-[21px]">
              ♧
            </span>{" "}
            Perangkat Desa
          </h2>
          <p className="ml-9 mt-[3px] text-[11px] text-[color-mix(in_srgb,var(--public-text)_72%,transparent)] max-[640px]:text-[12px]">
            Daftar perangkat desa beserta jabatan dan tugasnya.
          </p>
        </div>
        <Link
          href="/perangkat"
          className="whitespace-nowrap rounded-[9px] border border-[color-mix(in_srgb,var(--public-primary)_55%,transparent)] px-[11px] py-2 text-[10px] font-[850] text-(--public-primary) max-[640px]:p-[7px] max-[640px]:text-[12px]"
        >
          Lihat Detail Perangkat <b className="ml-[6px] text-[16px]">→</b>
        </Link>
      </div>
      {perangkat.length ? (
        <div className="pmr-grid grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[10px] max-[900px]:grid-cols-[repeat(2,minmax(0,1fr))] max-[640px]:grid-cols-1 max-[640px]:gap-[7px]">
          {perangkat.map((item) => (
            <Link
              href={`/perangkat/${item.id}`}
              className="pmr-kartu flex min-h-[92px] min-w-0 items-center gap-3 rounded-[12px] border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-(--public-surface) p-2 shadow-[0_2px_5px_rgb(0_0_0/0.04)] max-[640px]:min-h-[82px]"
              key={item.id}
            >
              <FotoPerangkat
                item={item}
                desaId={desaId}
                className="pmr-foto relative grid h-[76px] w-[82px] flex-none place-items-center overflow-hidden rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] text-[24px] font-black text-(--public-primary) max-[640px]:h-[66px] max-[640px]:w-[70px]"
              />
              <div className="min-w-0">
                <h3 className="mb-1 text-[12px] font-black leading-[1.3]">{namaLengkap(item)}</h3>
                <span className="inline-block max-w-full overflow-hidden text-ellipsis whitespace-nowrap rounded-[20px] bg-[color-mix(in_srgb,var(--public-accent)_14%,transparent)] px-[9px] py-1 text-[9px] font-[850] text-(--public-accent)">
                  {item.jabatan ?? "Perangkat Desa"}
                </span>
                <p className="mt-[5px] text-[10px] leading-[1.35] text-[color-mix(in_srgb,var(--public-text)_75%,transparent)]">
                  {tugasJabatan(item.jabatan)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="grid min-h-[110px] content-center justify-items-center rounded-[11px] border border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,transparent)] p-[18px] text-center">
          <strong className="text-[12px]">Data perangkat desa belum dipublikasikan</strong>
          <p className="m-0 mt-[5px] max-w-[500px] text-[10px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
            Informasi aparatur akan muncul setelah pemerintah desa mempublikasikan data perangkat.
          </p>
        </div>
      )}
    </section>
  );
}

export function BpdSection({
  lembaga,
  desaId,
}: {
  lembaga: LembagaPemerintahan[];
  desaId: number;
}) {
  const bpd = lembaga.filter((item) => item.jenis === "bpd");
  return (
    <section
      className="mt-[13px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-(--public-surface) p-[14px_15px] shadow-[0_5px_16px_rgb(0_0_0/0.06)] max-[640px]:p-[11px]"
      id="bpd"
    >
      <div className="mb-[13px] flex items-center justify-between gap-3 max-[640px]:items-start">
        <div>
          <h2 className="m-0 flex items-center gap-[10px] font-(--public-heading-font) text-[19px] font-black tracking-[-0.035em] max-[640px]:text-[15px]">
            <span className="text-[25px] leading-none text-(--public-primary) max-[640px]:text-[21px]">
              ♧
            </span>{" "}
            Badan Permusyawaratan Desa (BPD)
          </h2>
          <p className="ml-9 mt-[3px] text-[11px] text-[color-mix(in_srgb,var(--public-text)_72%,transparent)] max-[640px]:text-[12px]">
            Lembaga permusyawaratan desa yang menyalurkan aspirasi masyarakat.
          </p>
        </div>
        <span className="whitespace-nowrap text-[10px] font-[750] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)] max-[640px]:text-[12px]">
          Informasi BPD
        </span>
      </div>
      {bpd.length ? (
        bpd.map((item) => (
          <article
            className="grid grid-cols-[245px_minmax(160px,0.8fr)_minmax(220px,1fr)] items-stretch gap-3 max-[900px]:grid-cols-[200px_minmax(0,1fr)] max-[640px]:grid-cols-1"
            key={item.id}
          >
            <div>
              {mediaUrl(item.logo, desaId) ? (
                <div className="pmr-foto relative grid h-[76px] w-[82px] flex-none place-items-center overflow-hidden rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] text-[24px] font-black text-(--public-primary) max-[640px]:h-[66px] max-[640px]:w-[70px]">
                  <Image
                    src={mediaUrl(item.logo, desaId)!}
                    alt={item.nama}
                    fill
                    unoptimized
                    sizes="100px"
                    className="object-cover object-top"
                  />
                </div>
              ) : null}
              <h3>{item.nama}</h3>
              {item.deskripsi ? (
                <p className="m-0 self-center text-[11px] leading-[1.55] text-[color-mix(in_srgb,var(--public-text)_85%,transparent)]">
                  {item.deskripsi}
                </p>
              ) : null}
              {item.tugasFungsi ? <p>{item.tugasFungsi}</p> : null}
              {item.dasarHukum ? <small>Dasar hukum: {item.dasarHukum}</small> : null}
              {item.dokumen.length ? (
                <ul>
                  {item.dokumen.map((doc) => (
                    <li key={doc.id}>
                      <a href={`/api/pemerintahan/dokumen/${doc.id}`}>{doc.judul}</a>
                    </li>
                  ))}
                </ul>
              ) : null}
              <p>
                Masa bakti: {item.masaBaktiMulai ?? "—"} – {item.masaBaktiSelesai ?? "—"}
              </p>
            </div>
            {item.anggota.length ? (
              <div className="pmr-grid grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[10px] max-[900px]:grid-cols-[repeat(2,minmax(0,1fr))] max-[640px]:grid-cols-1 max-[640px]:gap-[7px]">
                {item.anggota.map((person) => (
                  <article
                    className="pmr-kartu flex min-h-[92px] min-w-0 items-center gap-3 rounded-[12px] border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-(--public-surface) p-2 shadow-[0_2px_5px_rgb(0_0_0/0.04)] max-[640px]:min-h-[82px]"
                    key={person.id}
                  >
                    <div className="pmr-foto relative grid h-[76px] w-[82px] flex-none place-items-center overflow-hidden rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] text-[24px] font-black text-(--public-primary) max-[640px]:h-[66px] max-[640px]:w-[70px]">
                      {mediaUrl(person.foto, desaId) ? (
                        <Image
                          src={mediaUrl(person.foto, desaId)!}
                          alt={person.nama}
                          fill
                          unoptimized
                          sizes="100px"
                          className="object-cover object-top"
                        />
                      ) : (
                        <span>{person.nama.slice(0, 1)}</span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3 className="mb-1 text-[12px] font-black leading-[1.3]">{person.nama}</h3>
                      <span className="inline-block max-w-full overflow-hidden text-ellipsis whitespace-nowrap rounded-[20px] bg-[color-mix(in_srgb,var(--public-accent)_14%,transparent)] px-[9px] py-1 text-[9px] font-[850] text-(--public-accent)">
                        {person.jabatan ?? "Anggota"}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="grid min-h-[110px] content-center justify-items-center rounded-[11px] border border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,transparent)] p-[18px] text-center">
                Susunan anggota belum dipublikasikan.
              </p>
            )}
          </article>
        ))
      ) : (
        <div className="grid min-h-[110px] content-center justify-items-center rounded-[11px] border border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,transparent)] p-[18px] text-center">
          <strong className="text-[12px]">Data BPD belum dipublikasikan</strong>
          <p className="m-0 mt-[5px] max-w-[500px] text-[10px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
            Informasi BPD akan muncul setelah pemerintah desa mengaktifkan publikasi lembaga dan
            anggotanya.
          </p>
        </div>
      )}
    </section>
  );
}

export function LembagaDesaSection({
  lembaga,
  desaId,
}: {
  lembaga: LembagaPemerintahan[];
  desaId: number;
}) {
  const lainnya = lembaga.filter((item) => item.jenis !== "bpd");
  return (
    <section
      className="mt-[13px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-(--public-surface) p-[14px_15px] shadow-[0_5px_16px_rgb(0_0_0/0.06)] max-[640px]:p-[11px]"
      id="lembaga"
    >
      <div className="mb-[13px] flex items-center justify-between gap-3 max-[640px]:items-start">
        <div>
          <h2 className="m-0 flex items-center gap-[10px] font-(--public-heading-font) text-[19px] font-black tracking-[-0.035em] max-[640px]:text-[15px]">
            <span className="text-[25px] leading-none text-(--public-primary) max-[640px]:text-[21px]">
              ♧
            </span>{" "}
            Lembaga Desa
          </h2>
          <p className="ml-9 mt-[3px] text-[11px] text-[color-mix(in_srgb,var(--public-text)_72%,transparent)] max-[640px]:text-[12px]">
            Informasi kelembagaan yang mendukung penyelenggaraan pemerintahan desa.
          </p>
        </div>
      </div>
      {lainnya.length ? (
        <div className="pmr-grid grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[10px] max-[900px]:grid-cols-[repeat(2,minmax(0,1fr))] max-[640px]:grid-cols-1 max-[640px]:gap-[7px]">
          {lainnya.map((item) => (
            <article
              className="pmr-kartu flex min-h-[92px] min-w-0 items-center gap-3 rounded-[12px] border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-(--public-surface) p-2 shadow-[0_2px_5px_rgb(0_0_0/0.04)] max-[640px]:min-h-[82px]"
              key={item.id}
            >
              {mediaUrl(item.logo, desaId) ? (
                <div className="pmr-foto relative grid h-[76px] w-[82px] flex-none place-items-center overflow-hidden rounded-[10px] bg-[color-mix(in_srgb,var(--public-primary)_10%,transparent)] text-[24px] font-black text-(--public-primary) max-[640px]:h-[66px] max-[640px]:w-[70px]">
                  <Image
                    src={mediaUrl(item.logo, desaId)!}
                    alt={item.nama}
                    fill
                    unoptimized
                    sizes="100px"
                    className="object-cover object-top"
                  />
                </div>
              ) : null}
              <div className="min-w-0">
                <h3 className="mb-1 text-[12px] font-black leading-[1.3]">{item.nama}</h3>
                <span className="inline-block max-w-full overflow-hidden text-ellipsis whitespace-nowrap rounded-[20px] bg-[color-mix(in_srgb,var(--public-accent)_14%,transparent)] px-[9px] py-1 text-[9px] font-[850] text-(--public-accent)">
                  {item.jenis.toUpperCase()}
                </span>
                {item.deskripsi ? (
                  <p className="mt-[5px] text-[10px] leading-[1.35] text-[color-mix(in_srgb,var(--public-text)_75%,transparent)]">
                    {item.deskripsi}
                  </p>
                ) : null}
                {item.tugasFungsi ? (
                  <p className="mt-[5px] text-[10px] leading-[1.35] text-[color-mix(in_srgb,var(--public-text)_75%,transparent)]">
                    {item.tugasFungsi}
                  </p>
                ) : null}
                <small>
                  Masa bakti: {item.masaBaktiMulai ?? "—"} – {item.masaBaktiSelesai ?? "—"}
                </small>
                {item.anggota.length ? (
                  <ul>
                    {item.anggota.map((person) => (
                      <li key={person.id}>
                        {person.nama}
                        {person.jabatan ? ` — ${person.jabatan}` : ""}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {item.dokumen.length ? (
                  <ul>
                    {item.dokumen.map((doc) => (
                      <li key={doc.id}>
                        <a href={`/api/pemerintahan/dokumen/${doc.id}`}>{doc.judul}</a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="grid min-h-[110px] content-center justify-items-center rounded-[11px] border border-dashed border-[color-mix(in_srgb,var(--public-primary)_25%,transparent)] bg-[color-mix(in_srgb,var(--public-primary)_4%,transparent)] p-[18px] text-center">
          <strong className="text-[12px]">Belum ada lembaga yang dipublikasikan</strong>
          <p className="m-0 mt-[5px] max-w-[500px] text-[10px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_60%,transparent)]">
            Data lembaga akan tampil setelah status publikasi diaktifkan oleh administrator desa.
          </p>
        </div>
      )}
    </section>
  );
}
