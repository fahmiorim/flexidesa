"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

type Props = {
  label: string;
  pemicuKelas: string;
  /** Halaman yang sedang dibuka berada di dalam grup ini. */
  aktif?: boolean;
  panelKelas: string;
  children: ReactNode;
};

/**
 * Grup dropdown navbar desktop. Di perangkat berkursor panel juga terbuka saat
 * diarahkan (CSS `@media (hover: hover)`); ketuk/klik/Enter membuka-menutup
 * lewat state ini sehingga tablet sentuh dan keyboard ikut terlayani.
 * Esc, klik di luar, atau memilih tautan menutup panel.
 */
export function NavGrup({ label, pemicuKelas, panelKelas, aktif = false, children }: Props) {
  const [buka, setBuka] = useState(false);
  const akar = useRef<HTMLDivElement>(null);
  const pemicu = useRef<HTMLButtonElement>(null);
  const idPanel = useId();

  useEffect(() => {
    if (!buka) return;
    const diLuar = (e: PointerEvent) => {
      if (!akar.current?.contains(e.target as Node)) setBuka(false);
    };
    const tombol = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setBuka(false);
        pemicu.current?.focus();
      }
    };
    document.addEventListener("pointerdown", diLuar);
    document.addEventListener("keydown", tombol);
    return () => {
      document.removeEventListener("pointerdown", diLuar);
      document.removeEventListener("keydown", tombol);
    };
  }, [buka]);

  return (
    <div
      ref={akar}
      className="nav-grup relative h-full"
      data-buka={buka ? "ya" : undefined}
      // Panel juga terbuka saat diarahkan kursor (CSS); state ikut diset agar
      // pemicu mendapat penanda "terbuka" yang sama dengan saat diklik.
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setBuka(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setBuka(false);
      }}
      onBlur={(e) => {
        if (!akar.current?.contains(e.relatedTarget as Node | null)) setBuka(false);
      }}
    >
      <button
        ref={pemicu}
        type="button"
        aria-haspopup="true"
        aria-expanded={buka}
        aria-controls={idPanel}
        className={pemicuKelas}
        data-aktif={aktif ? "ya" : undefined}
        onClick={() => setBuka((v) => !v)}
      >
        {label}
        <span className="nav-panah" aria-hidden="true">
          ⌄
        </span>
      </button>
      <div id={idPanel} className={`nav-panel ${panelKelas}`} onClick={() => setBuka(false)}>
        {children}
      </div>
    </div>
  );
}
