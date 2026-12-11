"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";

import { SecondaryText } from "@/components/ui/secondary-text";
import { Cell, HeaderCell, Row, Table, TableScroll, TBody, THead } from "@/components/ui/table";
import type { StatusTemplate } from "@/features/multi-desa/domain/template-website";
import { createIdleActionState, type ActionState } from "@/lib/action-state";

interface PenggunaanTemplateTampil {
  villageId: number;
  namaDesa: string | null;
  domain: string | null;
  themeNama: string;
  versi: string;
  diperbaruiPada: string;
}

type AksiStatus = (
  state: ActionState<{ status: StatusTemplate }>,
  formData: FormData,
) => Promise<ActionState<{ status: StatusTemplate }>>;

type AksiDistribusi = (
  state: ActionState<{ jumlah: number }>,
  formData: FormData,
) => Promise<ActionState<{ jumlah: number }>>;

export function AksiStatusTemplate({
  aksi,
  id,
  status,
  versiTertinggal,
}: {
  aksi: AksiStatus;
  id: number;
  status: StatusTemplate;
  versiTertinggal: number;
}) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(
    aksi,
    createIdleActionState<{ status: StatusTemplate }>(),
  );

  useEffect(() => {
    if (state.status === "success") router.refresh();
  }, [router, state]);

  const berikutnya: { status: StatusTemplate; label: string }[] =
    status === "published"
      ? [{ status: "archived", label: "Arsipkan" }]
      : [{ status: "published", label: status === "archived" ? "Terbitkan ulang" : "Terbitkan" }];

  return (
    <div className="flex flex-wrap items-center gap-3">
      {berikutnya.map((item) => (
        <form action={formAction} key={item.status}>
          <input name="id" type="hidden" value={id} />
          <input name="status" type="hidden" value={item.status} />
          <button
            className="inline-flex min-h-9 items-center justify-center rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={pending}
            onClick={(event) => {
              if (
                !window.confirm(
                  item.status === "archived"
                    ? "Arsipkan tema ini? Tema tidak lagi tersedia untuk dipilih desa baru."
                    : "Terbitkan tema ini agar tersedia untuk dipakai desa?",
                )
              )
                event.preventDefault();
            }}
            type="submit"
          >
            {pending ? "Menyimpan..." : item.label}
          </button>
        </form>
      ))}
      {status === "published" && versiTertinggal > 0 ? (
        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800">
          {versiTertinggal} tenant tertinggal versi
        </span>
      ) : null}
      {state.status === "error" ? (
        <span
          className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800"
          role="alert"
        >
          {state.message}
        </span>
      ) : null}
      {state.status === "success" ? (
        <span
          className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm text-blue-800"
          role="status"
        >
          {state.message}
        </span>
      ) : null}
    </div>
  );
}

export function FormDistribusiTemplate({
  aksi,
  id,
  penggunaan,
  versi,
}: {
  aksi: AksiDistribusi;
  id: number;
  penggunaan: PenggunaanTemplateTampil[];
  versi: string;
}) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(
    aksi,
    createIdleActionState<{ jumlah: number }>(),
  );
  const [dipilih, setDipilih] = useState<number[]>([]);

  useEffect(() => {
    if (state.status === "success") router.refresh();
  }, [router, state]);

  const tertinggal = penggunaan.filter((item) => item.versi !== versi);

  if (penggunaan.length === 0) {
    return (
      <p className="text-sm text-slate-500">
        Belum ada tenant yang memakai template ini. Distribusi versi hanya tersedia untuk tenant
        dengan tema aktif yang sama.
      </p>
    );
  }

  return (
    <form
      action={formAction}
      className="grid gap-4"
      onSubmit={(event) => {
        if (
          !window.confirm(`Kirim pembaruan tema versi ${versi} ke ${dipilih.length} desa terpilih?`)
        )
          event.preventDefault();
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <strong>Kirim pembaruan versi {versi}</strong>
          <p>
            {tertinggal.length > 0
              ? `${tertinggal.length} tenant masih memakai versi lama.`
              : "Semua tenant sudah memakai versi ini."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            className="inline-flex min-h-9 items-center justify-center rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={pending}
            onClick={() =>
              setDipilih(
                tertinggal.length > 0
                  ? tertinggal.map((item) => item.villageId)
                  : penggunaan.map((item) => item.villageId),
              )
            }
            type="button"
          >
            Pilih semua
          </button>
          <button
            className="inline-flex min-h-9 items-center justify-center rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={pending}
            onClick={() => setDipilih([])}
            type="button"
          >
            Kosongkan
          </button>
        </div>
      </div>

      <TableScroll frame>
        <Table>
          <THead>
            <Row>
              <HeaderCell scope="col">
                <span className="sr-only">Pilih</span>
              </HeaderCell>
              <HeaderCell scope="col">Desa</HeaderCell>
              <HeaderCell scope="col">Domain</HeaderCell>
              <HeaderCell scope="col">Tema</HeaderCell>
              <HeaderCell scope="col">Versi</HeaderCell>
              <HeaderCell scope="col">Diperbarui</HeaderCell>
            </Row>
          </THead>
          <TBody>
            {penggunaan.map((item) => (
              <Row key={item.villageId}>
                <Cell>
                  <input
                    aria-label={`Pilih ${item.namaDesa ?? "desa"}`}
                    checked={dipilih.includes(item.villageId)}
                    disabled={pending}
                    name="villageIds"
                    onChange={(event) =>
                      setDipilih((sebelum) =>
                        event.target.checked
                          ? [...sebelum, item.villageId]
                          : sebelum.filter((id) => id !== item.villageId),
                      )
                    }
                    type="checkbox"
                    value={item.villageId}
                  />
                </Cell>
                <Cell>
                  <strong>{item.namaDesa ?? "Tanpa nama"}</strong>
                </Cell>
                <Cell>{item.domain ?? <SecondaryText>Belum ada domain</SecondaryText>}</Cell>
                <Cell>{item.themeNama}</Cell>
                <Cell>
                  <span
                    className={`inline-flex rounded-md px-2 py-1 text-xs font-semibold ${item.versi === versi ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800"}`}
                  >
                    v{item.versi}
                  </span>
                </Cell>
                <Cell>{item.diperbaruiPada}</Cell>
              </Row>
            ))}
          </TBody>
        </Table>
      </TableScroll>

      <input name="id" type="hidden" value={id} />
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 text-sm text-slate-600">
        <span>{dipilih.length} tenant dipilih</span>
        <button
          className="inline-flex min-h-10 items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={pending || dipilih.length === 0}
          type="submit"
        >
          {pending ? "Mengirim..." : "Kirim pembaruan"}
        </button>
      </div>

      {state.status === "error" ? (
        <p
          className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800"
          role="alert"
        >
          {state.message}
        </p>
      ) : null}
      {state.status === "success" ? (
        <p
          className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm text-blue-800"
          role="status"
        >
          {state.message}
        </p>
      ) : null}
    </form>
  );
}

/** Ganti template aktif satu desa (mis. Kwala Gunung) dari Super Admin. */
export function FormGantiTemplateDesa({
  aksi,
  id,
  desa,
}: {
  aksi: AksiDistribusi;
  id: number;
  desa: { id: number; namaDesa: string | null }[];
}) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(
    aksi,
    createIdleActionState<{ jumlah: number }>(),
  );

  useEffect(() => {
    if (state.status === "success") router.refresh();
  }, [router, state]);

  return (
    <form
      action={formAction}
      className="grid gap-4"
      onSubmit={(event) => {
        if (
          !window.confirm(
            "Terapkan tema ini ke desa yang dipilih? Tampilan website publik desa akan berubah.",
          )
        )
          event.preventDefault();
      }}
    >
      <p className="text-sm text-slate-500">
        Terapkan template ini sebagai tema aktif satu desa. Situs publik desa langsung memakai token
        template ini.
      </p>
      <label className="grid gap-1.5">
        <span className="text-sm font-medium text-slate-700">Desa</span>
        <select
          className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-100"
          disabled={pending}
          name="villageId"
          required
          defaultValue=""
        >
          <option value="" disabled>
            — Pilih desa —
          </option>
          {desa.map((item) => (
            <option key={item.id} value={item.id}>
              {item.namaDesa ?? `Desa #${item.id}`}
            </option>
          ))}
        </select>
      </label>
      <input name="id" type="hidden" value={id} />
      <button
        className="inline-flex min-h-10 items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={pending}
        type="submit"
      >
        {pending ? "Menerapkan..." : "Terapkan ke desa"}
      </button>
      {state.status === "error" ? (
        <p
          className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800"
          role="alert"
        >
          {state.message}
        </p>
      ) : null}
      {state.status === "success" ? (
        <p
          className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm text-blue-800"
          role="status"
        >
          {state.message}
        </p>
      ) : null}
    </form>
  );
}

type AksiTambahPaket = (
  state: ActionState<{ id: number; status: StatusTemplate }>,
  formData: FormData,
) => Promise<ActionState<{ id: number; status: StatusTemplate }>>;

export interface PaketSiapTampil {
  paket: string;
  slug: string;
  version: string;
  nama: string;
  deskripsi: string;
  preview: string | null;
  lengkap: boolean;
}

/**
 * Satu paket berkode yang belum ada di katalog. Super Admin menambahkannya
 * sebagai draf atau langsung menerbitkannya; isian katalog berasal dari
 * manifest paket, jadi tidak perlu skrip di server.
 */
export function KartuPaketSiap({ aksi, paket }: { aksi: AksiTambahPaket; paket: PaketSiapTampil }) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(
    aksi,
    createIdleActionState<{ id: number; status: StatusTemplate }>(),
  );

  useEffect(() => {
    if (state.status === "success") router.push(`/super-admin/tema/${state.data.id}`);
  }, [router, state]);

  return (
    <li className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-start">
      {paket.preview ? (
        // eslint-disable-next-line @next/next/no-img-element -- pratinjau SVG statis paket
        <img
          alt={`Pratinjau tema ${paket.nama}`}
          className="h-28 w-full shrink-0 rounded-lg border border-slate-200 object-cover sm:w-44"
          src={paket.preview}
        />
      ) : null}
      <div className="grid min-w-0 flex-1 gap-2">
        <div className="flex flex-wrap items-baseline gap-2">
          <h3 className="font-semibold text-slate-900">{paket.nama}</h3>
          <code className="text-xs text-slate-600">
            {paket.slug} v{paket.version}
          </code>
        </div>
        {paket.deskripsi ? <p className="text-sm text-slate-600">{paket.deskripsi}</p> : null}
        {paket.lengkap ? (
          <form action={formAction} className="flex flex-wrap items-center gap-2">
            <input name="paket" type="hidden" value={paket.paket} />
            <button
              className="inline-flex min-h-9 items-center justify-center rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={pending}
              name="terbitkan"
              onClick={(event) => {
                if (
                  !window.confirm(
                    `Tambahkan ${paket.nama} ke katalog dan langsung terbitkan? Semua desa dapat memilihnya setelah ini.`,
                  )
                )
                  event.preventDefault();
              }}
              type="submit"
              value="1"
            >
              {pending ? "Menyimpan..." : "Tambah & terbitkan"}
            </button>
            <button
              className="inline-flex min-h-9 items-center justify-center rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={pending}
              name="terbitkan"
              type="submit"
              value="0"
            >
              Tambah sebagai draf
            </button>
          </form>
        ) : (
          <p className="text-sm text-slate-600">
            Manifest paket belum memuat isian katalog. Tambahkan lewat{" "}
            <Link className="font-semibold text-blue-700 underline" href="/super-admin/tema/baru">
              form Tambah tema
            </Link>
            .
          </p>
        )}
        {state.status === "error" ? (
          <p
            className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800"
            role="alert"
          >
            {state.message}
          </p>
        ) : null}
        {state.status === "success" ? (
          <p
            className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm text-blue-800"
            role="status"
          >
            {state.message}
          </p>
        ) : null}
      </div>
    </li>
  );
}
