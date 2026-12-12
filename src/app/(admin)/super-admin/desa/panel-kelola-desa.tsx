"use client";

import { useRouter } from "next/navigation";
import {
  useActionState,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { Button } from "@/components/ui/button";
import { ConfirmSubmit } from "@/components/ui/confirm-submit";
import { FormField } from "@/components/ui/form-field";
import type { HasilEkspor } from "@/features/multi-desa/application/lifecycle-desa-use-cases";
import { PesanDialog } from "@/features/multi-desa/presentation/dialog-bagian";
import { ResetAksesAdmin } from "@/features/multi-desa/presentation/reset-akses-admin-tenant";
import { createIdleActionState, type ActionState } from "@/lib/action-state";

type AksiSimpan = (state: ActionState<null>, formData: FormData) => Promise<ActionState<null>>;
type AksiReset = (
  state: ActionState<{ username: string | null; email: string; sandiSementara: string }>,
  formData: FormData,
) => Promise<ActionState<{ username: string | null; email: string; sandiSementara: string }>>;
type AksiEkspor = (
  state: ActionState<HasilEkspor>,
  formData: FormData,
) => Promise<ActionState<HasilEkspor>>;

type Wilayah = { kode: string; nama: string };
type Tingkat = "provinsi" | "kabupaten" | "kecamatan" | "desa";

async function muatWilayah(
  tingkat: Tingkat,
  induk: string | undefined,
  signal: AbortSignal,
): Promise<Wilayah[]> {
  const parameter = new URLSearchParams({ tingkat });
  if (induk) parameter.set("induk", induk);
  const res = await fetch(`/api/wilayah?${parameter.toString()}`, { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const body = (await res.json()) as { data?: Wilayah[] };
  return body.data ?? [];
}

/**
 * Pilihan wilayah bertingkat untuk form desa.
 *
 * Nilai tersimpan tetap dikirim lewat input tersembunyi, jadi menyimpan tanpa
 * memilih ulang tidak mengosongkan nama/kecamatan/kabupaten. Memilih
 * desa/kelurahan mengisi ketiga nilai itu sekaligus.
 */
function PilihWilayah({ desa }: { desa: DesaKelolaRingkas }) {
  const awal = useMemo(() => kodeWilayahAwal(desa.code), [desa.code]);
  const [provinsi, setProvinsi] = useState<Wilayah[]>([]);
  const [kabupaten, setKabupaten] = useState<Wilayah[]>([]);
  const [kecamatan, setKecamatan] = useState<Wilayah[]>([]);
  const [kelurahan, setKelurahan] = useState<Wilayah[]>([]);
  const [kode, setKode] = useState(
    awal ?? { provinsi: "", kabupaten: "", kecamatan: "", desa: "" },
  );
  const [nilai, setNilai] = useState({
    name: desa.name ?? "",
    district: desa.district ?? "",
    regency: desa.regency ?? "",
  });
  const [memuat, setMemuat] = useState<Tingkat | null>("provinsi");
  const [galat, setGalat] = useState(false);
  const pembatal = useRef<AbortController | null>(null);

  // Muat provinsi, lalu turun ke tingkat yang sudah tersimpan di desa.
  useEffect(() => {
    const kontrol = new AbortController();
    pembatal.current = kontrol;

    async function muatSemua() {
      try {
        const daftarProvinsi = await muatWilayah("provinsi", undefined, kontrol.signal);
        if (kontrol.signal.aborted) return;
        setProvinsi(daftarProvinsi);

        if (!awal) return;
        const kodeProvinsi = cocokkanKode(daftarProvinsi, awal.provinsi);
        if (!kodeProvinsi) return;

        const daftarKabupaten = await muatWilayah("kabupaten", kodeProvinsi, kontrol.signal);
        if (kontrol.signal.aborted) return;
        setKabupaten(daftarKabupaten);

        const kodeKabupaten = cocokkanKode(daftarKabupaten, awal.kabupaten, desa.regency);
        if (!kodeKabupaten) {
          setKode({ provinsi: kodeProvinsi, kabupaten: "", kecamatan: "", desa: "" });
          return;
        }

        const daftarKecamatan = await muatWilayah("kecamatan", kodeKabupaten, kontrol.signal);
        if (kontrol.signal.aborted) return;
        setKecamatan(daftarKecamatan);

        const kodeKecamatan = cocokkanKode(daftarKecamatan, awal.kecamatan, desa.district);
        if (!kodeKecamatan) {
          setKode({ provinsi: kodeProvinsi, kabupaten: kodeKabupaten, kecamatan: "", desa: "" });
          return;
        }

        const daftarDesa = await muatWilayah("desa", kodeKecamatan, kontrol.signal);
        if (kontrol.signal.aborted) return;
        setKelurahan(daftarDesa);

        setKode({
          provinsi: kodeProvinsi,
          kabupaten: kodeKabupaten,
          kecamatan: kodeKecamatan,
          desa: cocokkanKode(daftarDesa, awal.desa, desa.name),
        });
      } catch {
        if (!kontrol.signal.aborted) setGalat(true);
      } finally {
        if (!kontrol.signal.aborted) setMemuat(null);
      }
    }

    void muatSemua();
    return () => kontrol.abort();
  }, [awal, desa.name, desa.district, desa.regency]);

  async function isi(tingkat: Tingkat, induk: string, terapkan: (daftar: Wilayah[]) => void) {
    pembatal.current?.abort();
    const kontrol = new AbortController();
    pembatal.current = kontrol;
    setMemuat(tingkat);
    setGalat(false);
    try {
      terapkan(await muatWilayah(tingkat, induk, kontrol.signal));
    } catch {
      if (kontrol.signal.aborted) return;
      terapkan([]);
      setGalat(true);
    } finally {
      if (!kontrol.signal.aborted) setMemuat(null);
    }
  }

  function pilihProvinsi(nilaiKode: string) {
    setKode({ provinsi: nilaiKode, kabupaten: "", kecamatan: "", desa: "" });
    setKabupaten([]);
    setKecamatan([]);
    setKelurahan([]);
    if (nilaiKode) void isi("kabupaten", nilaiKode, setKabupaten);
  }

  function pilihKabupaten(nilaiKode: string) {
    setKode((lama) => ({ ...lama, kabupaten: nilaiKode, kecamatan: "", desa: "" }));
    setKecamatan([]);
    setKelurahan([]);
    if (nilaiKode) void isi("kecamatan", nilaiKode, setKecamatan);
  }

  function pilihKecamatan(nilaiKode: string) {
    setKode((lama) => ({ ...lama, kecamatan: nilaiKode, desa: "" }));
    setKelurahan([]);
    if (nilaiKode) void isi("desa", nilaiKode, setKelurahan);
  }

  function pilihDesa(nilaiKode: string) {
    setKode((lama) => ({ ...lama, desa: nilaiKode }));
    const dipilih = kelurahan.find((item) => item.kode === nilaiKode);
    if (!dipilih) return;
    setNilai({
      name: dipilih.nama,
      district: kecamatan.find((item) => item.kode === kode.kecamatan)?.nama ?? "",
      regency: kabupaten.find((item) => item.kode === kode.kabupaten)?.nama ?? "",
    });
  }

  return (
    <>
      <input type="hidden" name="name" value={nilai.name} />
      <input type="hidden" name="district" value={nilai.district} />
      <input type="hidden" name="regency" value={nilai.regency} />

      <p className="text-xs text-slate-500 sm:col-span-2">
        Tersimpan: {nilai.name || "—"} · {nilai.district || "—"} · {nilai.regency || "—"}
      </p>

      <FormField
        disabled={memuat === "provinsi"}
        id="wilayah-provinsi"
        kind="select"
        label="Provinsi"
        onChange={(event) => pilihProvinsi(event.target.value)}
        options={[
          {
            value: "",
            label: memuat === "provinsi" ? "Memuat…" : "Pilih provinsi",
            disabled: true,
          },
          ...provinsi.map((item) => ({ value: item.kode, label: item.nama })),
        ]}
        value={kode.provinsi}
      />
      <FormField
        disabled={!kode.provinsi || memuat === "kabupaten"}
        id="wilayah-kabupaten"
        kind="select"
        label="Kabupaten/Kota"
        onChange={(event) => pilihKabupaten(event.target.value)}
        options={[
          { value: "", label: "Pilih kabupaten/kota", disabled: true },
          ...kabupaten.map((item) => ({ value: item.kode, label: item.nama })),
        ]}
        value={kode.kabupaten}
      />
      <FormField
        disabled={!kode.kabupaten || memuat === "kecamatan"}
        id="wilayah-kecamatan"
        kind="select"
        label="Kecamatan"
        onChange={(event) => pilihKecamatan(event.target.value)}
        options={[
          { value: "", label: "Pilih kecamatan", disabled: true },
          ...kecamatan.map((item) => ({ value: item.kode, label: item.nama })),
        ]}
        value={kode.kecamatan}
      />
      <FormField
        disabled={!kode.kecamatan || memuat === "desa"}
        id="wilayah-desa"
        kind="select"
        label="Desa/Kelurahan"
        onChange={(event) => pilihDesa(event.target.value)}
        options={[
          { value: "", label: "Pilih desa/kelurahan", disabled: true },
          ...kelurahan.map((item) => ({ value: item.kode, label: item.nama })),
        ]}
        value={kode.desa}
      />

      {galat ? (
        <p className="text-xs font-medium text-red-600 sm:col-span-2" role="alert">
          Data wilayah gagal dimuat. Periksa koneksi lalu pilih ulang.
        </p>
      ) : (
        <p className="text-xs text-slate-500 sm:col-span-2">
          Pilih desa/kelurahan untuk mengisi nama desa, kecamatan, dan kabupaten.
        </p>
      )}
    </>
  );
}

/** Bentuk nama untuk pencocokan longgar: huruf kecil tanpa spasi/tanda baca. */
function normalNama(nama: string) {
  return nama.toLowerCase().replace(/[^a-z0-9]/g, "");
}

/**
 * Pilih kode wilayah yang cocok.
 *
 * Kode diutamakan; bila tidak ada di daftar, nama dipakai sebagai cadangan
 * karena kode desa di database bisa berbeda versi dengan dataset wilayah.
 */
function cocokkanKode(daftar: Wilayah[], kode: string, nama?: string | null) {
  const target = nama ? normalNama(nama) : "";
  if (target.length >= 3) {
    const persis = daftar.find((item) => normalNama(item.nama) === target);
    if (persis) return persis.kode;
  }
  if (kode && daftar.some((item) => item.kode === kode)) return kode;
  if (target.length < 3) return "";
  const mirip = daftar.find((item) => {
    const kandidat = normalNama(item.nama);
    return kandidat.length >= 3 && (kandidat.includes(target) || target.includes(kandidat));
  });
  return mirip?.kode ?? "";
}

/**
 * Pecah kode Kemendagri 10 digit menjadi kode tiap tingkat wilayah.
 * Contoh: 1101012001 → 11, 11.01, 11.01.01, 11.01.01.2001.
 */
function kodeWilayahAwal(code: string | null) {
  if (!code || !/^\d{10}$/.test(code)) return null;
  const provinsi = code.slice(0, 2);
  const kabupaten = `${provinsi}.${code.slice(2, 4)}`;
  const kecamatan = `${kabupaten}.${code.slice(4, 6)}`;
  return { provinsi, kabupaten, kecamatan, desa: `${kecamatan}.${code.slice(6)}` };
}

export interface DesaKelolaRingkas {
  id: number;
  name: string | null;
  slug: string | null;
  code: string | null;
  domain: string | null;
  district: string | null;
  regency: string | null;
  active: boolean;
  kuotaMediaMb: number | null;
  tema: string | null;
}

function Bagian({ judul, children }: { judul: string; children: ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-slate-200 pt-4">
      <h3 className="text-sm font-semibold text-slate-900">{judul}</h3>
      {children}
    </section>
  );
}

function EksporBagian({ desa, aksi }: { desa: DesaKelolaRingkas; aksi: AksiEkspor }) {
  const [state, action, pending] = useActionState(aksi, createIdleActionState<HasilEkspor>());

  return (
    <Bagian judul="Ekspor data">
      <form action={action} className="grid gap-3">
        <input type="hidden" name="villageId" value={desa.id} />
        <p className="text-xs text-slate-500">
          Wajib dibuat sebelum purge. Berkas berlaku 30 hari.
        </p>
        <div>
          <Button disabled={pending} type="submit" variant="secondary">
            {pending ? "Mengekspor..." : "Buat ekspor data"}
          </Button>
        </div>
        <PesanDialog state={state} />
      </form>
    </Bagian>
  );
}

export function PanelKelolaDesa({
  desa,
  tema,
  aksi,
  masukSebagaiAdmin,
}: {
  desa: DesaKelolaRingkas;
  tema: { slug: string; nama: string }[];
  aksi: {
    simpan: AksiSimpan;
    reset: AksiReset;
    ekspor: AksiEkspor;
  };
  masukSebagaiAdmin: (formData: FormData) => Promise<void>;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const id = useId();
  const [terbuka, setTerbuka] = useState(false);
  const [state, action, pending] = useActionState(aksi.simpan, createIdleActionState<null>());
  const selesai = state.status === "success";

  const tutup = useCallback(() => {
    dialogRef.current?.close();
    setTerbuka(false);
  }, []);

  useEffect(() => {
    if (!selesai) return;
    router.refresh();
    dialogRef.current?.close();
    setTerbuka(false);
  }, [selesai, router]);

  return (
    <>
      <Button
        onClick={() => {
          setTerbuka(true);
          dialogRef.current?.showModal();
        }}
        size="sm"
        type="button"
        variant="secondary"
      >
        Kelola
      </Button>

      <dialog
        aria-labelledby={`${id}-judul`}
        className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-0 shadow-xl backdrop:bg-slate-950/40"
        onClick={(event) => {
          if (event.target === dialogRef.current) tutup();
        }}
        ref={dialogRef}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-slate-950" id={`${id}-judul`}>
              Kelola {desa.name ?? "desa"}
            </h2>
            <p className="mt-1 text-sm text-slate-600">Ubah data desa, lalu simpan sekali.</p>
          </div>
          <Button aria-label="Tutup dialog" onClick={tutup} size="sm" type="button" variant="ghost">
            ✕
          </Button>
        </div>

        {terbuka ? (
          <div className="grid gap-5 p-5">
            <form action={action} className="grid gap-4 sm:grid-cols-2">
              <input type="hidden" name="villageId" value={desa.id} />
              <input type="hidden" name="domainLama" value={desa.domain ?? ""} />
              <input type="hidden" name="temaLama" value={desa.tema ?? ""} />

              <PilihWilayah desa={desa} />
              <FormField
                containerClassName="sm:col-span-2"
                defaultValue={desa.domain ?? ""}
                helpText="Dipakai situs publik. Kosongkan bila tidak diubah."
                label="Domain utama"
                name="domain"
                placeholder="desa.flexidesa.id"
              />
              {tema.length > 0 ? (
                <FormField
                  defaultValue={desa.tema ?? ""}
                  kind="select"
                  label="Tema"
                  name="slug"
                  options={[
                    { value: "", label: "— Tidak diubah —" },
                    ...tema.map((item) => ({ value: item.slug, label: item.nama })),
                  ]}
                />
              ) : null}
              <FormField
                defaultValue={String(desa.active)}
                kind="select"
                label="Status"
                name="active"
                options={[
                  { value: "true", label: "Aktif" },
                  { value: "false", label: "Nonaktif" },
                ]}
              />
              <FormField
                containerClassName={tema.length > 0 ? "sm:col-span-2" : undefined}
                defaultValue={desa.kuotaMediaMb ?? ""}
                helpText="Kosongkan untuk tanpa batas."
                label="Kuota media (MB)"
                min={1}
                name="kuotaMediaMb"
                type="number"
              />

              <div className="sm:col-span-2">
                <PesanDialog state={state} />
              </div>

              <div className="flex flex-col-reverse justify-end gap-2 border-t border-slate-200 pt-4 sm:col-span-2 sm:flex-row">
                <Button onClick={tutup} type="button" variant="secondary">
                  Batal
                </Button>
                <Button disabled={pending} type="submit">
                  {pending ? "Menyimpan..." : "Simpan"}
                </Button>
              </div>
            </form>

            <div className="grid gap-5 sm:grid-cols-2">
              <Bagian judul="Akses administrator">
                <ResetAksesAdmin aksi={aksi.reset} villageId={desa.id} />
                <form action={masukSebagaiAdmin} className="grid gap-2">
                  <input type="hidden" name="villageId" value={desa.id} />
                  <ConfirmSubmit
                    message="Masuk sebagai administrator desa ini? Sesi super admin akan beralih ke admin desa sampai keluar dari impersonasi."
                    variant="secondary"
                  >
                    Masuk sebagai admin desa
                  </ConfirmSubmit>
                </form>
              </Bagian>

              <EksporBagian aksi={aksi.ekspor} desa={desa} />
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
