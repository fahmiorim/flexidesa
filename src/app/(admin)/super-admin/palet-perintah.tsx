"use client";

import { ArrowRight, CornerDownLeft, Search, Zap } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

import { AKSI_CEPAT, semuaItemNavigasi } from "./navigasi";

type Hasil = {
  href: string;
  label: string;
  keterangan: string;
  jenis: "Halaman" | "Aksi";
};

const SEMUA_HASIL: Hasil[] = [
  ...semuaItemNavigasi().map((item) => ({
    href: item.href,
    label: item.label,
    keterangan: item.keterangan,
    jenis: "Halaman" as const,
  })),
  ...AKSI_CEPAT.map((item) => ({ ...item, jenis: "Aksi" as const })),
];

function cocok(hasil: Hasil, kueri: string): boolean {
  const kata = kueri.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const teks = `${hasil.label} ${hasil.keterangan} ${hasil.jenis}`.toLowerCase();
  return kata.every((k) => teks.includes(k));
}

/**
 * Palet pencarian halaman dan aksi konsol. Buka lewat tombol atau Ctrl/⌘+K
 * (hanya instance dengan `pintasan`), navigasi dengan panah, Enter untuk memilih.
 */
export function PaletPerintah({
  pintasan = false,
  className = "",
}: {
  pintasan?: boolean;
  className?: string;
}) {
  const router = useRouter();
  const idDaftar = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [kueri, setKueri] = useState("");
  const [sorot, setSorot] = useState(0);

  const hasil = useMemo(
    () => (kueri.trim() ? SEMUA_HASIL.filter((item) => cocok(item, kueri)) : SEMUA_HASIL),
    [kueri],
  );
  const indeks = hasil.length ? Math.min(sorot, hasil.length - 1) : 0;

  function buka() {
    setKueri("");
    setSorot(0);
    dialogRef.current?.showModal();
    requestAnimationFrame(() => inputRef.current?.focus());
  }

  function tutup() {
    dialogRef.current?.close();
  }

  function pilih(item: Hasil | undefined) {
    if (!item) return;
    tutup();
    router.push(item.href);
  }

  useEffect(() => {
    if (!pintasan) return;
    function tangani(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialogRef.current?.open) tutup();
        else buka();
      }
    }
    window.addEventListener("keydown", tangani);
    return () => window.removeEventListener("keydown", tangani);
  }, [pintasan]);

  return (
    <>
      <Button
        aria-haspopup="dialog"
        className={`w-full justify-start border-slate-200 font-normal text-slate-500 shadow-sm sm:w-72 ${className}`}
        onClick={buka}
        type="button"
        variant="secondary"
      >
        <Search aria-hidden="true" className="h-4 w-4 shrink-0" />
        <span className="flex-1 truncate text-left">Cari halaman atau aksi…</span>
        {pintasan ? (
          <kbd className="hidden rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] text-slate-500 sm:inline">
            Ctrl K
          </kbd>
        ) : null}
      </Button>
      <dialog
        aria-label="Cari halaman atau aksi"
        className="m-auto mt-[12vh] w-[calc(100%-2rem)] max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white p-0 shadow-2xl backdrop:bg-slate-950/50 backdrop:backdrop-blur-sm"
        onClick={(event) => {
          if (event.target === event.currentTarget) tutup();
        }}
        ref={dialogRef}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4">
          <Search aria-hidden="true" className="h-5 w-5 text-slate-400" />
          <input
            aria-activedescendant={hasil[indeks] ? `${idDaftar}-${indeks}` : undefined}
            aria-controls={idDaftar}
            aria-label="Kata kunci"
            className="h-14 flex-1 bg-transparent text-base text-slate-900 outline-none placeholder:text-slate-400"
            onChange={(event) => {
              setKueri(event.target.value);
              setSorot(0);
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown") {
                event.preventDefault();
                setSorot((indeks + 1) % Math.max(hasil.length, 1));
              } else if (event.key === "ArrowUp") {
                event.preventDefault();
                setSorot((indeks - 1 + hasil.length) % Math.max(hasil.length, 1));
              } else if (event.key === "Enter") {
                event.preventDefault();
                pilih(hasil[indeks]);
              }
            }}
            placeholder="Ketik: desa, domain, tema, audit…"
            ref={inputRef}
            role="combobox"
            aria-expanded="true"
            value={kueri}
          />
          <kbd className="rounded border border-slate-200 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
            Esc
          </kbd>
        </div>
        <ul className="max-h-[50vh] overflow-y-auto p-2" id={idDaftar} role="listbox">
          {hasil.length === 0 ? (
            <li className="px-3 py-8 text-center text-sm text-slate-500">
              Tidak ada yang cocok dengan “{kueri}”.
            </li>
          ) : (
            hasil.map((item, i) => {
              const aktif = i === indeks;
              const Ikon = item.jenis === "Aksi" ? Zap : ArrowRight;
              return (
                <li
                  aria-selected={aktif}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 ${aktif ? "bg-blue-50 text-blue-900" : "text-slate-700"}`}
                  id={`${idDaftar}-${i}`}
                  key={`${item.jenis}-${item.href}-${item.label}`}
                  onClick={() => pilih(item)}
                  onMouseEnter={() => setSorot(i)}
                  role="option"
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${aktif ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500"}`}
                  >
                    <Ikon aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">{item.label}</span>
                    <span className="block truncate text-xs text-slate-500">{item.keterangan}</span>
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    {item.jenis}
                  </span>
                  {aktif ? (
                    <CornerDownLeft aria-hidden="true" className="h-4 w-4 text-blue-600" />
                  ) : null}
                </li>
              );
            })
          )}
        </ul>
      </dialog>
    </>
  );
}
