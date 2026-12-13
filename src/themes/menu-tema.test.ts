import { describe, expect, it } from "vitest";

import { TENANT_TEMPLATE } from "@/features/multi-desa/domain/tenant-template-data";

import {
  MENU_PUBLIK_TEMPLATE,
  MENU_TEMA,
  menuMasihBawaan,
  menuTema,
  RUTE_MENU_WAJIB,
  type ItemMenuTema,
} from "./menu-tema";
import { TEMA_REGISTRY } from "./registry";

const rute = (menu: readonly ItemMenuTema[]) =>
  menu.flatMap((item) => ("href" in item ? [item.href] : item.children.map((c) => c.href)));
const label = (menu: readonly ItemMenuTema[]) => menu.map((item) => item.label).join("|");

describe("menu khas tema", () => {
  it("setiap tema terdaftar punya menu sendiri", () => {
    for (const slug of Object.keys(TEMA_REGISTRY)) expect(menuTema(slug), slug).not.toBeNull();
  });

  it("setiap menu tema tetap menjangkau semua halaman publik utama", () => {
    for (const [slug, menu] of Object.entries(MENU_TEMA)) {
      const ada = new Set(rute(menu));
      for (const r of RUTE_MENU_WAJIB) expect(ada.has(r), `${slug} ${r}`).toBe(true);
    }
  });

  it("nama dan urutan menu utama tidak ada yang sama antar tema", () => {
    const susunan = Object.values(MENU_TEMA).map(label);
    expect(new Set(susunan).size).toBe(susunan.length);
  });

  it("tidak ada tautan ganda di dalam satu grup", () => {
    for (const [slug, menu] of Object.entries(MENU_TEMA)) {
      for (const item of menu) {
        if ("href" in item) continue;
        const hrefs = item.children.map((c) => c.href);
        expect(new Set(hrefs).size, `${slug} ${item.label}`).toBe(hrefs.length);
      }
    }
  });

  it("salinan menu template sama dengan menu yang disemai template tenant", () => {
    expect(MENU_PUBLIK_TEMPLATE.map((m) => [m.label, m.href])).toEqual(
      TENANT_TEMPLATE.menuPublik.map((m) => [m.nama, m.link]),
    );
  });

  it("menu bawaan diganti menu tema, menu buatan admin tidak", () => {
    const bawaan = MENU_PUBLIK_TEMPLATE.map((m, i) => ({
      id: i,
      parentId: null,
      nama: m.label,
      link: m.href,
    }));
    expect(menuMasihBawaan([], MENU_PUBLIK_TEMPLATE)).toBe(true);
    expect(menuMasihBawaan(bawaan, MENU_PUBLIK_TEMPLATE)).toBe(true);
    expect(menuMasihBawaan([...bawaan.slice(1)], MENU_PUBLIK_TEMPLATE)).toBe(false);
    expect(
      menuMasihBawaan([{ ...bawaan[0]!, nama: "Rumah" }, ...bawaan.slice(1)], MENU_PUBLIK_TEMPLATE),
    ).toBe(false);
    expect(
      menuMasihBawaan(
        [...bawaan.slice(0, 7), { ...bawaan[7]!, parentId: 1 }],
        MENU_PUBLIK_TEMPLATE,
      ),
    ).toBe(false);
  });
});
