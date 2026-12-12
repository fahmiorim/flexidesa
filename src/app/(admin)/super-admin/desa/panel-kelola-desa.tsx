"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useCallback, useEffect, useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { ConfirmSubmit } from "@/components/ui/confirm-submit";
import { FormField } from "@/components/ui/form-field";
import type { HasilEkspor } from "@/features/multi-desa/application/lifecycle-desa-use-cases";
import { PesanDialog } from "@/features/multi-desa/presentation/dialog-bagian";
import { ResetAksesAdmin } from "@/features/multi-desa/presentation/reset-akses-admin-tenant";
import { createIdleActionState, type ActionState } from "@/lib/action-state";

type Panel = "menu" | "profil" | "tema" | "status" | "kuota" | "akses" | "ekspor";

type AksiProfil = (
  state: ActionState<{ name: string }>,
  formData: FormData,
) => Promise<ActionState<{ name: string }>>;
type AksiStatus = (
  state: ActionState<{ active: boolean }>,
  formData: FormData,
) => Promise<ActionState<{ active: boolean }>>;
type AksiKuota = (
  state: ActionState<{ kuotaMediaMb: number | null }>,
  formData: FormData,
) => Promise<ActionState<{ kuotaMediaMb: number | null }>>;
type AksiTema = (
  state: ActionState<{ villageId: number }>,
  formData: FormData,
) => Promise<ActionState<{ villageId: number }>>;
type AksiReset = (
  state: ActionState<{ username: string | null; email: string; sandiSementara: string }>,
  formData: FormData,
) => Promise<ActionState<{ username: string | null; email: string; sandiSementara: string }>>;
type AksiEkspor = (
  state: ActionState<HasilEkspor>,
  formData: FormData,
) => Promise<ActionState<HasilEkspor>>;

export interface DesaKelolaRingkas {
  id: number;
  name: string | null;
  slug: string | null;
  active: boolean;
  kuotaMediaMb: number | null;
  district: string | null;
  regency: string | null;
  tema: string | null;
  temaNama: string | null;
}

const angka = new Intl.NumberFormat("id-ID");

function Kembali({ onClick }: { onClick: () => void }) {
  return (
    <Button onClick={onClick} size="sm" type="button" variant="ghost">
      ← Kembali
    </Button>
  );
}

function AksiForm({
  pending,
  label,
  onKembali,
}: {
  pending: boolean;
  label: string;
  onKembali: () => void;
}) {
  return (
    <div className="flex flex-col-reverse justify-end gap-2 border-t border-slate-200 pt-4 sm:flex-row">
      <Button onClick={onKembali} type="button" variant="secondary">
        Batal
      </Button>
      <Button disabled={pending} type="submit">
        {pending ? "Menyimpan..." : label}
      </Button>
    </div>
  );
}

function ProfilForm({
  desa,
  aksi,
  onSelesai,
  onKembali,
}: {
  desa: DesaKelolaRingkas;
  aksi: AksiProfil;
  onSelesai: () => void;
  onKembali: () => void;
}) {
  const [state, action, pending] = useActionState(aksi, createIdleActionState<{ name: string }>());
  useEffect(() => {
    if (state.status === "success") onSelesai();
  }, [state.status, onSelesai]);

  return (
    <form action={action} className="grid gap-4 p-5">
      <input type="hidden" name="villageId" value={desa.id} />
      <FormField defaultValue={desa.name ?? ""} label="Nama desa" name="name" required />
      <FormField defaultValue={desa.district ?? ""} label="Kecamatan" name="district" />
      <FormField defaultValue={desa.regency ?? ""} label="Kabupaten" name="regency" />
      <PesanDialog state={state} />
      <AksiForm label="Simpan profil" onKembali={onKembali} pending={pending} />
    </form>
  );
}

function TemaForm({
  desa,
  tema,
  aksi,
  onSelesai,
  onKembali,
}: {
  desa: DesaKelolaRingkas;
  tema: { slug: string; nama: string }[];
  aksi: AksiTema;
  onSelesai: () => void;
  onKembali: () => void;
}) {
  const [state, action, pending] = useActionState(
    aksi,
    createIdleActionState<{ villageId: number }>(),
  );
  useEffect(() => {
    if (state.status === "success") onSelesai();
  }, [state.status, onSelesai]);

  return (
    <form action={action} className="grid gap-4 p-5">
      <input type="hidden" name="villageId" value={desa.id} />
      <FormField
        defaultValue={desa.tema ?? ""}
        kind="select"
        label="Tema"
        name="slug"
        options={[
          { value: "", label: "— Pilih tema —", disabled: true },
          ...tema.map((item) => ({ value: item.slug, label: item.nama })),
        ]}
        required
      />
      <PesanDialog state={state} />
      <AksiForm label="Terapkan tema" onKembali={onKembali} pending={pending} />
    </form>
  );
}

function StatusForm({
  desa,
  aksi,
  onSelesai,
  onKembali,
}: {
  desa: DesaKelolaRingkas;
  aksi: AksiStatus;
  onSelesai: () => void;
  onKembali: () => void;
}) {
  const [state, action, pending] = useActionState(
    aksi,
    createIdleActionState<{ active: boolean }>(),
  );
  useEffect(() => {
    if (state.status === "success") onSelesai();
  }, [state.status, onSelesai]);

  return (
    <form
      action={action}
      className="grid gap-4 p-5"
      onSubmit={(event) => {
        const aktif = new FormData(event.currentTarget).get("active") === "true";
        if (
          !aktif &&
          !window.confirm(
            "Nonaktifkan desa ini? Masa tenggang retensi 90 hari akan dimulai dan layanan publik desa dapat terdampak.",
          )
        ) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="villageId" value={desa.id} />
      <FormField
        defaultValue={String(desa.active)}
        kind="select"
        label="Status desa"
        name="active"
        options={[
          { value: "true", label: "Aktif" },
          { value: "false", label: "Nonaktif" },
        ]}
      />
      <PesanDialog state={state} />
      <AksiForm label="Simpan status" onKembali={onKembali} pending={pending} />
    </form>
  );
}

function KuotaForm({
  desa,
  aksi,
  onSelesai,
  onKembali,
}: {
  desa: DesaKelolaRingkas;
  aksi: AksiKuota;
  onSelesai: () => void;
  onKembali: () => void;
}) {
  const [state, action, pending] = useActionState(
    aksi,
    createIdleActionState<{ kuotaMediaMb: number | null }>(),
  );
  useEffect(() => {
    if (state.status === "success") onSelesai();
  }, [state.status, onSelesai]);

  return (
    <form action={action} className="grid gap-4 p-5">
      <input type="hidden" name="villageId" value={desa.id} />
      <FormField
        defaultValue={desa.kuotaMediaMb ?? ""}
        label="Kuota media (MB)"
        min={1}
        name="kuotaMediaMb"
        placeholder="Kosongkan untuk tanpa batas"
        type="number"
      />
      <PesanDialog state={state} />
      <AksiForm label="Simpan kuota" onKembali={onKembali} pending={pending} />
    </form>
  );
}

function EksporForm({
  desa,
  aksi,
  onKembali,
}: {
  desa: DesaKelolaRingkas;
  aksi: AksiEkspor;
  onKembali: () => void;
}) {
  const [state, action, pending] = useActionState(aksi, createIdleActionState<HasilEkspor>());

  return (
    <form action={action} className="grid gap-4 p-5">
      <input type="hidden" name="villageId" value={desa.id} />
      <p className="text-sm text-slate-600">
        Ekspor seluruh data desa ke berkas JSON. Ekspor wajib dibuat sebelum purge dan berlaku 30
        hari.
      </p>
      <PesanDialog state={state} />
      {pending ? (
        <span className="text-sm text-slate-500">Mengekspor...</span>
      ) : (
        <div className="flex justify-end">
          <Button type="submit" variant="secondary">
            Buat ekspor data
          </Button>
        </div>
      )}
      <div className="border-t border-slate-200 pt-4">
        <Kembali onClick={onKembali} />
      </div>
    </form>
  );
}

function AksesPanel({
  desa,
  aksiReset,
  aksiMasuk,
  onKembali,
}: {
  desa: DesaKelolaRingkas;
  aksiReset: AksiReset;
  aksiMasuk: (formData: FormData) => Promise<void>;
  onKembali: () => void;
}) {
  return (
    <div className="grid gap-5 p-5">
      <ResetAksesAdmin aksi={aksiReset} villageId={desa.id} />
      <form action={aksiMasuk} className="grid gap-2 border-t border-slate-200 pt-4">
        <input type="hidden" name="villageId" value={desa.id} />
        <ConfirmSubmit
          message="Masuk sebagai administrator desa ini? Sesi super admin akan beralih ke admin desa sampai keluar dari impersonasi."
          variant="secondary"
        >
          Masuk sebagai admin desa
        </ConfirmSubmit>
        <span className="text-xs text-slate-500">
          Dipakai untuk membantu desa dari dalam akun administratornya.
        </span>
      </form>
      <div className="border-t border-slate-200 pt-4">
        <Kembali onClick={onKembali} />
      </div>
    </div>
  );
}

function BarisMenu({
  label,
  nilai,
  onClick,
  disabled = false,
}: {
  label: string;
  nilai?: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <Button
      block
      className="justify-between text-left"
      disabled={disabled}
      onClick={onClick}
      type="button"
      variant="secondary"
    >
      <span className="font-medium text-slate-800">{label}</span>
      <span className="truncate font-normal text-slate-500">{nilai ?? "Ubah"}</span>
    </Button>
  );
}

function BarisTautan({
  label,
  keterangan,
  href,
}: {
  label: string;
  keterangan: string;
  href: string;
}) {
  return (
    <Link
      className="flex w-full items-center justify-between gap-3 rounded-lg border border-slate-200 px-4 py-3 text-sm hover:bg-slate-50"
      href={href}
    >
      <span className="font-medium text-slate-800">{label}</span>
      <span className="text-slate-500">{keterangan} →</span>
    </Link>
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
    profil: AksiProfil;
    tema: AksiTema;
    status: AksiStatus;
    kuota: AksiKuota;
    reset: AksiReset;
    ekspor: AksiEkspor;
  };
  masukSebagaiAdmin: (formData: FormData) => Promise<void>;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const id = useId();
  const [panel, setPanel] = useState<Panel>("menu");

  const tutup = useCallback(() => {
    dialogRef.current?.close();
    setPanel("menu");
  }, []);

  const selesai = useCallback(() => {
    router.refresh();
    dialogRef.current?.close();
    setPanel("menu");
  }, [router]);

  const kembali = useCallback(() => setPanel("menu"), []);

  const judul: Record<Panel, string> = {
    menu: `Kelola ${desa.name ?? "desa"}`,
    profil: "Ubah profil desa",
    tema: "Ganti tema",
    status: "Ubah status desa",
    kuota: "Ubah kuota media",
    akses: "Akses administrator",
    ekspor: "Ekspor data desa",
  };

  return (
    <>
      <Button
        onClick={() => dialogRef.current?.showModal()}
        size="sm"
        type="button"
        variant="secondary"
      >
        Kelola
      </Button>

      <dialog
        aria-labelledby={`${id}-judul`}
        className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-xl border border-slate-200 bg-white p-0 shadow-xl backdrop:bg-slate-950/40"
        onClick={(event) => {
          if (event.target === dialogRef.current) tutup();
        }}
        ref={dialogRef}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4">
          <h2 className="text-lg font-semibold tracking-tight text-slate-950" id={`${id}-judul`}>
            {judul[panel]}
          </h2>
          <Button aria-label="Tutup dialog" onClick={tutup} size="sm" type="button" variant="ghost">
            ✕
          </Button>
        </div>

        {panel === "menu" ? (
          <div className="grid gap-2 p-5">
            <BarisMenu
              label="Ubah profil"
              nilai={desa.name ?? "—"}
              onClick={() => setPanel("profil")}
            />
            <BarisMenu
              disabled={tema.length === 0}
              label="Ganti tema"
              nilai={desa.temaNama ?? "Belum ada tema"}
              onClick={() => setPanel("tema")}
            />
            <BarisMenu
              label="Ubah status"
              nilai={desa.active ? "Aktif" : "Nonaktif"}
              onClick={() => setPanel("status")}
            />
            <BarisMenu
              label="Ubah kuota media"
              nilai={
                desa.kuotaMediaMb === null ? "Tanpa batas" : `${angka.format(desa.kuotaMediaMb)} MB`
              }
              onClick={() => setPanel("kuota")}
            />
            <BarisMenu label="Akses administrator" onClick={() => setPanel("akses")} />
            <BarisMenu label="Ekspor data" onClick={() => setPanel("ekspor")} />
            <BarisTautan
              href="/super-admin/domain"
              keterangan="Buka menu domain"
              label="Ubah domain"
            />
            <BarisTautan
              href="/super-admin/pengguna"
              keterangan="Buka menu pengguna"
              label="Kelola pengguna"
            />
          </div>
        ) : null}

        {panel === "profil" ? (
          <div className="p-0">
            <div className="px-5 pt-4">
              <Kembali onClick={kembali} />
            </div>
            <ProfilForm aksi={aksi.profil} desa={desa} onKembali={kembali} onSelesai={selesai} />
          </div>
        ) : null}

        {panel === "tema" ? (
          <div className="p-0">
            <div className="px-5 pt-4">
              <Kembali onClick={kembali} />
            </div>
            <TemaForm
              aksi={aksi.tema}
              desa={desa}
              onKembali={kembali}
              onSelesai={selesai}
              tema={tema}
            />
          </div>
        ) : null}

        {panel === "status" ? (
          <div className="p-0">
            <div className="px-5 pt-4">
              <Kembali onClick={kembali} />
            </div>
            <StatusForm aksi={aksi.status} desa={desa} onKembali={kembali} onSelesai={selesai} />
          </div>
        ) : null}

        {panel === "kuota" ? (
          <div className="p-0">
            <div className="px-5 pt-4">
              <Kembali onClick={kembali} />
            </div>
            <KuotaForm aksi={aksi.kuota} desa={desa} onKembali={kembali} onSelesai={selesai} />
          </div>
        ) : null}

        {panel === "akses" ? (
          <AksesPanel
            aksiMasuk={masukSebagaiAdmin}
            aksiReset={aksi.reset}
            desa={desa}
            onKembali={kembali}
          />
        ) : null}

        {panel === "ekspor" ? (
          <EksporForm aksi={aksi.ekspor} desa={desa} onKembali={kembali} />
        ) : null}
      </dialog>
    </>
  );
}
