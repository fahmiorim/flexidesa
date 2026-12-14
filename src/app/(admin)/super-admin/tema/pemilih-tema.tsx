"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import type { DesaTemaRow, TemaPlatform } from "@/features/multi-desa/application/tema-use-cases";
import { PlatformCard } from "@/features/multi-desa/presentation/platform-ui";
import { createIdleActionState, type ActionState } from "@/lib/action-state";

type AksiTema = (
  state: ActionState<{ villageId: number }>,
  formData: FormData,
) => Promise<ActionState<{ villageId: number }>>;

/**
 * Pemilihan tema sederhana: pilih desa, pilih satu tema, terapkan.
 * Tidak ada versi, status terbit, atau penyuntingan warna.
 */
export function PemilihTema({
  aksi,
  desa,
  desaAwal,
  tema,
}: {
  aksi: AksiTema;
  desa: DesaTemaRow[];
  /** ID desa dari tautan `?desa=` (mis. setelah tambah desa) agar langsung terpilih. */
  desaAwal?: string;
  tema: TemaPlatform[];
}) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(
    aksi,
    createIdleActionState<{ villageId: number }>(),
  );
  const [desaId, setDesaId] = useState(() => {
    if (desaAwal && desa.some((item) => String(item.id) === desaAwal)) return desaAwal;
    return desa[0] ? String(desa[0].id) : "";
  });
  const desaTerpilih = desa.find((item) => String(item.id) === desaId) ?? null;
  const [slug, setSlug] = useState(desaTerpilih?.temaSlug ?? tema[0]?.slug ?? "");

  useEffect(() => {
    if (state.status === "success") router.refresh();
  }, [router, state]);

  function pilihDesa(nilai: string) {
    setDesaId(nilai);
    const dipilih = desa.find((item) => String(item.id) === nilai);
    if (dipilih?.temaSlug) setSlug(dipilih.temaSlug);
  }

  return (
    <form action={formAction} className="grid gap-5">
      <PlatformCard
        description="Pilih desa, lalu pilih tema yang sudah ada di folder tema aplikasi."
        title="Terapkan tema"
      >
        {desa.length === 0 ? (
          <p className="text-sm text-slate-600">Belum ada desa.</p>
        ) : (
          <label className="grid max-w-md gap-1.5">
            <span className="text-sm font-medium text-slate-700">Desa</span>
            <select
              className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              name="villageId"
              onChange={(event) => pilihDesa(event.target.value)}
              required
              value={desaId}
            >
              {desa.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.namaDesa ?? `Desa #${item.id}`}
                  {item.temaNama ? ` — sekarang: ${item.temaNama}` : " — belum ada tema"}
                </option>
              ))}
            </select>
          </label>
        )}
      </PlatformCard>

      <PlatformCard
        description="Klik satu tema, lalu tekan Terapkan tema. Tema berlabel wisata, wilayah, budaya, atau komunitas paling pas untuk jenis desa tertentu."
        title="Tema tersedia"
      >
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {tema.map((item) => {
            const dipilih = item.slug === slug;
            return (
              <label
                className={`flex cursor-pointer flex-col gap-3 rounded-xl border bg-white p-4 transition ${
                  dipilih
                    ? "border-blue-500 ring-2 ring-blue-100"
                    : "border-slate-200 hover:border-slate-300"
                }`}
                key={item.slug}
              >
                <input
                  checked={dipilih}
                  className="sr-only"
                  name="slug"
                  onChange={() => setSlug(item.slug)}
                  type="radio"
                  value={item.slug}
                />
                {item.preview ? (
                  <Image
                    alt={`Pratinjau tema ${item.nama}`}
                    className="h-32 w-full rounded-lg border border-slate-200 object-cover"
                    height={180}
                    src={item.preview}
                    unoptimized
                    width={320}
                  />
                ) : null}
                <span className="flex items-baseline justify-between gap-2">
                  <strong className="text-slate-900">{item.nama}</strong>
                  <span className="text-xs text-slate-500">{item.jumlahDesa} desa</span>
                </span>
                {item.peruntukan ? (
                  <span className="grid gap-1 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                    <strong className="font-semibold">{item.peruntukan.label}</strong>
                    <span>Cocok untuk: {item.peruntukan.cocokUntuk}</span>
                  </span>
                ) : (
                  <span className="w-fit rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                    Cocok untuk semua desa
                  </span>
                )}
                <span className="text-sm text-slate-600">{item.deskripsi}</span>
                <span className="mt-auto text-xs font-semibold text-blue-700">
                  {dipilih ? "✓ Dipilih" : "Pilih tema ini"}
                </span>
              </label>
            );
          })}
        </div>
      </PlatformCard>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        {state.status === "error" ? (
          <p
            className="mb-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
            role="alert"
          >
            {state.message}
          </p>
        ) : null}
        {state.status === "success" ? (
          <p
            className="mb-3 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800"
            role="status"
          >
            {state.message}
          </p>
        ) : null}
        <Button disabled={!desaId || !slug} loading={pending} type="submit">
          {pending ? "Menerapkan..." : "Terapkan tema"}
        </Button>
      </div>
    </form>
  );
}
