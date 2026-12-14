"use client";

import { ChevronRight, LogOut, Menu, Plus, ShieldCheck, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Fragment, useState, type ReactNode } from "react";

import { authClient } from "@/lib/auth-client";

import { MENU_SUPER_ADMIN, navigasiAktif, remahRoti } from "./navigasi";
import { PaletPerintah } from "./palet-perintah";

export function SuperAdminShell({ children, name }: { children: ReactNode; name: string }) {
  const pathname = usePathname() ?? "/super-admin";
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const initials = (name ?? "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
  const remah = remahRoti(pathname);

  async function keluar() {
    setSigningOut(true);
    try {
      await authClient.signOut();
      router.replace("/masuk-admin");
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  }

  const sidebar = (
    <aside className="sa-sidebar flex h-full w-72 shrink-0 flex-col text-slate-300">
      <div className="flex h-20 items-center gap-3 px-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-lg font-bold text-white shadow-lg shadow-blue-900/40">
          F
        </div>
        <div className="min-w-0">
          <p className="text-base font-bold leading-5 text-white">FlexiDesa</p>
          <p className="flex items-center gap-1 text-xs text-slate-400">
            <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 text-emerald-400" />
            Super Admin
          </p>
        </div>
      </div>
      <div className="px-4">
        <Link
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/30 transition hover:bg-blue-500"
          href="/super-admin/desa/tambah"
          onClick={() => setDrawerOpen(false)}
        >
          <Plus aria-hidden="true" className="h-4 w-4" />
          Tambah desa
        </Link>
      </div>
      <nav
        aria-label="Navigasi Super Admin"
        className="mt-4 flex-1 space-y-6 overflow-y-auto px-3 py-3"
      >
        {MENU_SUPER_ADMIN.map((group) => (
          <div key={group.label}>
            <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              {group.label}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const selected = navigasiAktif(pathname, item.href);
                const Ikon = item.icon;
                return (
                  <Link
                    aria-current={selected ? "page" : undefined}
                    className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                      selected
                        ? "bg-white/10 text-white"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }`}
                    href={item.href}
                    key={item.href}
                    onClick={() => setDrawerOpen(false)}
                  >
                    {selected ? (
                      <span
                        aria-hidden="true"
                        className="absolute -left-3 top-2 bottom-2 w-1 rounded-r-full bg-blue-400"
                      />
                    ) : null}
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                        selected
                          ? "bg-blue-500 text-white"
                          : "bg-white/5 text-slate-400 group-hover:text-white"
                      }`}
                    >
                      <Ikon aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium">{item.label}</span>
                      <span className="block truncate text-[11px] text-slate-500 group-hover:text-slate-400">
                        {item.keterangan}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
      <div className="m-3 flex items-center gap-3 rounded-xl border border-white/5 bg-white/5 p-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 text-sm font-bold text-white">
          {initials || "SA"}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-white">{name}</p>
          <p className="text-[11px] text-slate-400">Administrator platform</p>
        </div>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-900">
      <div className="flex min-h-screen">
        <div className="sticky top-0 hidden h-screen lg:block">{sidebar}</div>
        {drawerOpen ? (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button
              aria-label="Tutup navigasi"
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
              onClick={() => setDrawerOpen(false)}
              type="button"
            />
            <div className="relative h-full w-72 max-w-[85vw] shadow-2xl">
              {sidebar}
              <X aria-hidden="true" className="absolute right-4 top-7 h-5 w-5 text-slate-400" />
            </div>
          </div>
        ) : null}
        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur">
            <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
              <div className="flex min-w-0 items-center gap-3">
                <button
                  aria-label="Buka navigasi"
                  className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
                  onClick={() => setDrawerOpen(true)}
                  type="button"
                >
                  <Menu aria-hidden="true" className="h-5 w-5" />
                </button>
                <span className="text-sm font-semibold text-slate-800 lg:hidden">
                  Konsol Super Admin
                </span>
                <nav aria-label="Lokasi halaman" className="hidden min-w-0 lg:block">
                  <ol className="flex items-center gap-1.5 text-sm">
                    {remah.map((item, i) => {
                      const terakhir = i === remah.length - 1;
                      return (
                        <Fragment key={`${item.href}-${i}`}>
                          {i > 0 ? (
                            <ChevronRight
                              aria-hidden="true"
                              className="h-3.5 w-3.5 text-slate-300"
                            />
                          ) : null}
                          <li className="truncate">
                            {terakhir ? (
                              <span aria-current="page" className="font-semibold text-slate-900">
                                {item.label}
                              </span>
                            ) : (
                              <Link
                                className="text-slate-500 hover:text-slate-900"
                                href={item.href}
                              >
                                {item.label}
                              </Link>
                            )}
                          </li>
                        </Fragment>
                      );
                    })}
                  </ol>
                </nav>
              </div>
              <div className="flex items-center gap-2">
                <div className="hidden sm:block">
                  <PaletPerintah pintasan />
                </div>
                <button
                  aria-label="Keluar"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                  disabled={signingOut}
                  onClick={keluar}
                  type="button"
                >
                  <LogOut aria-hidden="true" className="h-4 w-4" />
                  <span className="hidden sm:inline">{signingOut ? "Keluar..." : "Keluar"}</span>
                </button>
              </div>
            </div>
            <div className="px-4 pb-3 sm:hidden">
              <PaletPerintah />
            </div>
          </header>
          <main className="sa-main mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
