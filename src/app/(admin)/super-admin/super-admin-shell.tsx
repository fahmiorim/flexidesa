"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";

import { authClient } from "@/lib/auth-client";

const MENU = [
  {
    label: "Dashboard",
    items: [{ href: "/super-admin", label: "Ringkasan", icon: "⌂" }],
  },
  {
    label: "Manajemen platform",
    items: [
      { href: "/super-admin/desa", label: "Desa / Tenant", icon: "▦" },
      { href: "/super-admin/domain", label: "Domain", icon: "◎" },
      { href: "/super-admin/pengguna", label: "Pengguna", icon: "♙" },
      { href: "/super-admin/tema", label: "Tema", icon: "▧" },
    ],
  },
  {
    label: "Operasional",
    items: [
      { href: "/super-admin/sistem", label: "Monitoring & Sistem", icon: "◷" },
      { href: "/super-admin/audit", label: "Audit Log", icon: "▤" },
    ],
  },
] as const;

function aktif(pathname: string, href: string) {
  return href === "/super-admin"
    ? pathname === href
    : pathname === href || pathname.startsWith(`${href}/`);
}

export function SuperAdminShell({ children, name }: { children: ReactNode; name: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const initials = name
    .trim()
    .split(/\\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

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
    <aside className="flex h-full w-64 shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="flex h-16 items-center gap-3 border-b border-slate-200 px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-lg font-bold text-white">
          F
        </div>
        <div>
          <p className="text-base font-bold leading-5 text-slate-900">FlexiDesa</p>
          <p className="text-xs text-slate-500">Super Admin</p>
        </div>
      </div>
      <nav aria-label="Navigasi Super Admin" className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
        {MENU.map((group) => (
          <div key={group.label}>
            <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {group.label}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const selected = aktif(pathname, item.href);
                return (
                  <Link
                    aria-current={selected ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      selected
                        ? "bg-blue-50 text-blue-700"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`}
                    href={item.href}
                    key={item.href}
                    onClick={() => setDrawerOpen(false)}
                  >
                    <span aria-hidden="true" className="w-5 text-center text-base">
                      {item.icon}
                    </span>
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
      <div className="border-t border-slate-200 p-4">
        <p className="text-xs text-slate-500">Platform informasi desa</p>
        <p className="mt-1 text-xs font-medium text-slate-700">FlexiDesa</p>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="flex min-h-screen">
        <div className="hidden lg:block">{sidebar}</div>
        {drawerOpen ? (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button
              aria-label="Tutup navigasi"
              className="absolute inset-0 bg-slate-950/40"
              onClick={() => setDrawerOpen(false)}
              type="button"
            />
            <div className="relative h-full w-72 max-w-[85vw]">{sidebar}</div>
          </div>
        ) : null}
        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
            <div className="flex items-center gap-3">
              <button
                aria-label="Buka navigasi"
                className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
                onClick={() => setDrawerOpen(true)}
                type="button"
              >
                <svg
                  aria-hidden="true"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
                </svg>
              </button>
              <span className="text-sm font-semibold text-slate-700">Konsol Super Admin</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold text-slate-800">{name}</p>
                <p className="text-xs text-slate-500">Administrator platform</p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                {initials || "SA"}
              </div>
              <button
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                disabled={signingOut}
                onClick={keluar}
                type="button"
              >
                {signingOut ? "Keluar..." : "Keluar"}
              </button>
            </div>
          </header>
          <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
