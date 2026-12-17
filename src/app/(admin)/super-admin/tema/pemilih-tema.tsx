"use client";

import { ArrowRight, Building2, Check, Palette, Search } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import type { DesaTemaRow, TemaPlatform } from "@/features/multi-desa/application/tema-use-cases";
import { SaInisial, SaPanel } from "@/features/multi-desa/presentation/platform-blocks";
import { createIdleActionState, type ActionState } from "@/lib/action-state";

type AksiTema = (
  state: ActionState<{ villageId: number }>,
  formData: FormData,
) => Promise<ActionState<{ villageId: number }>>;

const LABEL_KATEGORI: Record<string, string> = {
  umum: "Umum",
  pemerintahan: "Pemerintahan",
  pedesaan: "Pedesaan",
  layanan: "Layanan",
  wisata: "Wisata",
  budaya: "Budaya",
  sosial: "Sosial",
};

function labelKategori(kategori: string): string {
  return LABEL_KATEGORI[kategori] ?? kategori.charAt(0).toUpperCase() + kategori.slice(1);
}

const kelasPil = (aktif: boolean) =>
  `inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition ${
    aktif
      ? "border-blue-600 bg-blue-600 text-white shadow-sm"
      : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700"
  }`;

/**
 * Pemilihan tema dua langkah: pilih desa di kiri, pilih tema di kanan, lalu
 * terapkan dari bilah ringkasan yang memperlihatkan perubahan (lama → baru).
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
  const [cariDesa, setCariDesa] = useState("");
  const [belumSaja, setBelumSaja] = useState(false);
  const [kategori, setKategori] = useState("semua");

  useEffect(() => {
    if (state.status === "success") router.refresh();
  }, [router, state]);

  function pilihDesa(nilai: string) {
    setDesaId(nilai);
    const dipilih = desa.find((item) => String(item.id) === nilai);
    if (dipilih?.temaSlug) setSlug(dipilih.temaSlug);
  }

  const desaTampil = useMemo(() => {
    const jarum = cariDesa.trim().toLowerCase();
    return desa.filter(
      (item) =>
        (!belumSaja || !item.temaSlug || String(item.id) === desaId) &&
        (!jarum || (item.namaDesa ?? `Desa #${item.id}`).toLowerCase().includes(jarum)),
    );
  }, [belumSaja, cariDesa, desa, desaId]);

  const daftarKategori = useMemo(
    () => [...new Set(tema.map((item) => item.kategori))].sort((a, b) => a.localeCompare(b, "id")),
    [tema],
  );
  const temaTampil = tema.filter((item) => kategori === "semua" || item.kategori === kategori);
  const temaBaru = tema.find((item) => item.slug === slug) ?? null;
  const temaLama = desaTerpilih?.temaSlug ?? null;
  const tidakBerubah = Boolean(temaLama && temaLama === slug);
  const jumlahBelum = desa.filter((item) => !item.temaSlug).length;

  return (
    <form action={formAction} className="grid gap-6 pb-24">
      <input name="villageId" type="hidden" value={desaId} />

      <div className="grid items-start gap-6 lg:grid-cols-[19rem_minmax(0,1fr)]">
        <SaPanel
          ikon={Building2}
          judul="1. Pilih desa"
          keterangan={`${desa.length} desa · ${jumlahBelum} belum bertema`}
          nada="hijau"
          rapat
        >
          {desa.length === 0 ? (
            <p className="p-5 text-sm text-slate-600">Belum ada desa.</p>
          ) : (
            <>
              <div className="grid gap-2 border-b border-slate-100 p-4">
                <label className="relative block">
                  <span className="sr-only">Cari desa</span>
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    className="block w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    onChange={(event) => setCariDesa(event.target.value)}
                    placeholder="Cari desa..."
                    type="search"
                    value={cariDesa}
                  />
                </label>
                {jumlahBelum > 0 ? (
                  <label className="flex items-center gap-2 text-xs font-medium text-slate-600">
                    <input
                      checked={belumSaja}
                      className="h-4 w-4 rounded border-slate-300 text-blue-600"
                      onChange={(event) => setBelumSaja(event.target.checked)}
                      type="checkbox"
                    />
                    Hanya yang belum bertema
                  </label>
                ) : null}
              </div>
              <ul
                aria-label="Daftar desa"
                className="max-h-[28rem] overflow-y-auto p-2"
                role="radiogroup"
              >
                {desaTampil.map((item) => {
                  const aktif = String(item.id) === desaId;
                  const nama = item.namaDesa ?? `Desa #${item.id}`;
                  return (
                    <li key={item.id}>
                      <label
                        className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left transition focus-within:ring-2 focus-within:ring-blue-200 ${
                          aktif ? "bg-blue-50 ring-1 ring-blue-200" : "hover:bg-slate-50"
                        }`}
                      >
                        <input
                          checked={aktif}
                          className="sr-only"
                          name="pilih-desa"
                          onChange={() => pilihDesa(String(item.id))}
                          type="radio"
                          value={item.id}
                        />
                        <SaInisial nama={nama} />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold text-slate-900">
                            {nama}
                          </span>
                          {item.temaNama ? (
                            <span className="block truncate text-xs text-slate-500">
                              Tema: {item.temaNama}
                            </span>
                          ) : (
                            <span className="text-xs font-semibold text-amber-700">
                              Belum ada tema
                            </span>
                          )}
                        </span>
                        {aktif ? (
                          <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-blue-600" />
                        ) : null}
                      </label>
                    </li>
                  );
                })}
                {desaTampil.length === 0 ? (
                  <li className="px-3 py-6 text-center text-sm text-slate-500">
                    Tidak ada desa yang cocok.
                  </li>
                ) : null}
              </ul>
            </>
          )}
        </SaPanel>

        <SaPanel
          ikon={Palette}
          judul="2. Pilih tema"
          keterangan="Tema berlabel wisata, wilayah, budaya, atau komunitas paling pas untuk jenis desa tertentu."
          nada="ungu"
        >
          <div aria-label="Kategori tema" className="mb-5 flex flex-wrap gap-2" role="radiogroup">
            {["semua", ...daftarKategori].map((item) => (
              <label
                className={`cursor-pointer focus-within:ring-2 focus-within:ring-blue-200 ${kelasPil(kategori === item)}`}
                key={item}
              >
                <input
                  checked={kategori === item}
                  className="sr-only"
                  name="kategori-tema"
                  onChange={() => setKategori(item)}
                  type="radio"
                  value={item}
                />
                {item === "semua" ? "Semua" : labelKategori(item)}
                <span className="text-xs opacity-75">
                  {item === "semua" ? tema.length : tema.filter((t) => t.kategori === item).length}
                </span>
              </label>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
            {temaTampil.map((item) => {
              const dipilih = item.slug === slug;
              const dipakai = item.slug === temaLama;
              return (
                <label
                  className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border bg-white transition ${
                    dipilih
                      ? "border-blue-500 shadow-md ring-2 ring-blue-100"
                      : "border-slate-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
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
                  <span className="relative block">
                    {item.preview ? (
                      <Image
                        alt={`Pratinjau tema ${item.nama}`}
                        className="h-36 w-full object-cover"
                        height={180}
                        src={item.preview}
                        unoptimized
                        width={320}
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="block h-36 w-full"
                        style={{
                          background: `linear-gradient(135deg, ${item.tokens.primary}, ${item.tokens.secondary})`,
                        }}
                      />
                    )}
                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-semibold text-slate-700 shadow-sm">
                      {labelKategori(item.kategori)}
                    </span>
                    {dipakai ? (
                      <span className="absolute right-3 top-3 rounded-full bg-emerald-600 px-2 py-0.5 text-[11px] font-semibold text-white shadow-sm">
                        Dipakai desa ini
                      </span>
                    ) : null}
                    {dipilih ? (
                      <span className="absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-white shadow">
                        <Check aria-hidden="true" className="h-4 w-4" />
                      </span>
                    ) : null}
                  </span>
                  <span className="flex flex-1 flex-col gap-2.5 p-4">
                    <span className="flex items-center justify-between gap-2">
                      <strong className="text-slate-900">{item.nama}</strong>
                      <span aria-hidden="true" className="flex -space-x-1">
                        {[item.tokens.primary, item.tokens.secondary, item.tokens.accent].map(
                          (warna, indeks) => (
                            <span
                              className="h-4 w-4 rounded-full border-2 border-white shadow-sm"
                              key={`${indeks}-${warna}`}
                              style={{ background: warna }}
                            />
                          ),
                        )}
                      </span>
                    </span>
                    <span className="line-clamp-2 text-sm text-slate-600">{item.deskripsi}</span>
                    {item.peruntukan ? (
                      <span className="grid gap-0.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                        <strong className="font-semibold">{item.peruntukan.label}</strong>
                        <span>Cocok untuk: {item.peruntukan.cocokUntuk}</span>
                      </span>
                    ) : (
                      <span className="w-fit rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                        Cocok untuk semua desa
                      </span>
                    )}
                    <span className="mt-auto flex items-center justify-between pt-1 text-xs">
                      <span className="text-slate-500">{item.jumlahDesa} desa memakai</span>
                      <span className="font-semibold text-blue-700">
                        {dipilih ? "✓ Dipilih" : "Pilih tema ini"}
                      </span>
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </SaPanel>
      </div>

      <div className="sticky bottom-4 z-10 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-lg shadow-slate-300/40 backdrop-blur">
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
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 text-sm">
            <p className="truncate font-semibold text-slate-900">
              {desaTerpilih ? (desaTerpilih.namaDesa ?? `Desa #${desaTerpilih.id}`) : "Pilih desa"}
            </p>
            <p className="mt-0.5 flex flex-wrap items-center gap-1.5 text-slate-500">
              <span>{desaTerpilih?.temaNama ?? "Belum ada tema"}</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
              <span className="font-semibold text-blue-700">{temaBaru?.nama ?? "—"}</span>
              {tidakBerubah ? <span className="text-xs">(sudah dipakai)</span> : null}
            </p>
          </div>
          <Button disabled={!desaId || !slug || tidakBerubah} loading={pending} type="submit">
            {pending ? "Menerapkan..." : "Terapkan tema"}
          </Button>
        </div>
      </div>
    </form>
  );
}
