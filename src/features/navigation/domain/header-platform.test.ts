import { describe, expect, it } from "vitest";

import { HEADER_PLATFORM, headerPlatform } from "./header-platform";
import { MENU_PLATFORM } from "./menu-platform";

describe("HEADER_PLATFORM", () => {
  it("menyediakan header untuk setiap menu konsol", () => {
    for (const menu of MENU_PLATFORM) {
      expect(HEADER_PLATFORM[menu.href], `header untuk ${menu.href}`).toBeDefined();
    }
  });

  it("menyediakan header untuk setiap submenu", () => {
    for (const menu of MENU_PLATFORM) {
      for (const sub of menu.submenu ?? []) {
        expect(HEADER_PLATFORM[sub.href], `header untuk ${sub.href}`).toBeDefined();
      }
    }
  });

  it("memakai eyebrow dan deskripsi yang terisi", () => {
    for (const header of Object.values(HEADER_PLATFORM)) {
      expect(header.eyebrow.length).toBeGreaterThan(0);
      expect(header.title.length).toBeGreaterThan(0);
      expect(header.description.length).toBeGreaterThan(0);
    }
  });
});

describe("headerPlatform", () => {
  it("mengembalikan header rute yang tepat", () => {
    expect(headerPlatform("/super-admin/audit").title).toBe("Audit");
    expect(headerPlatform("/super-admin").title).toBe("Ringkasan");
  });

  it("memberi konteks detail desa pada sub-rute ber-slug", () => {
    const header = headerPlatform("/super-admin/desa/sukamaju");
    expect(header.title).toBe("Detail Desa");
    expect(header.remah).toEqual([{ label: "Desa", href: "/super-admin/desa" }]);
    expect(headerPlatform("/super-admin/desa/tambah").title).toBe("Tambah desa");
  });

  it("memberi konteks detail tema pada sub-rute ber-id", () => {
    const header = headerPlatform("/super-admin/tema/12");
    expect(header.title).toBe("Detail Tema");
    expect(header.remah).toEqual([{ label: "Tema", href: "/super-admin/tema" }]);
    expect(headerPlatform("/super-admin/tema/baru").title).toBe("Tambah tema");
  });

  it("memberi remah Domain pada halaman domain", () => {
    expect(headerPlatform("/super-admin/domain").remah).toEqual([{ label: "Domain" }]);
    expect(headerPlatform("/super-admin/domain").title).toBe("Domain");
    expect(headerPlatform("/super-admin/domain").eyebrow).toBe("Desa");
  });

  it("memisahkan remah Desa dari Domain", () => {
    expect(headerPlatform("/super-admin/desa").remah).toEqual([{ label: "Desa" }]);
    expect(headerPlatform("/super-admin/desa").eyebrow).toBe("Desa");
    expect(headerPlatform("/super-admin/domain").eyebrow).toBe("Desa");
  });

  it("memakai header Domain untuk sub-rute domain", () => {
    const header = headerPlatform("/super-admin/domain/tambah");

    expect(header.title).toBe("Domain");
    expect(header.remah).toEqual([{ label: "Domain" }]);
  });

  it("jatuh ke ringkasan untuk pathname yang tidak dikenal", () => {
    expect(headerPlatform("/super-admin/tidak-ada").title).toBe("Ringkasan");
  });
});
