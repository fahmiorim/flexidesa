import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();

function source(path: string) {
  return readFileSync(join(ROOT, path), "utf8");
}

describe("isolasi aset tema", () => {
  it("provisioning membuat tema bawaan dalam transaksi tenant yang sama", () => {
    const foundation = source(
      "src/features/multi-desa/infrastructure/template-tenant-repository.ts",
    );
    const provisioning = source(
      "src/features/multi-desa/infrastructure/provisioning-repository.ts",
    );
    expect(foundation).toContain("await tx.insert(theme).values({");
    expect(foundation).toContain("aktif: true");
    expect(provisioning).toContain("return db.transaction(async (tx) => {");
    expect(provisioning).toMatch(/await tx\s*\.insert\(villages\)/);
    expect(provisioning).toContain("await tulisFondasiTenant(tx, villageId, template)");
    expect(provisioning).toContain(".update(theme)");
    expect(provisioning).toContain(".where(eq(theme.villageId, villageId))");
  });

  it("root layout hanya memuat fondasi global, bukan stylesheet paket tema", () => {
    const rootLayout = source("src/app/layout.tsx");
    expect(rootLayout).toContain('import "./globals.css";');
    expect(rootLayout).not.toMatch(/themes\/arunika\/.*\.css/);
  });

  it("arunika tidak lagi memuat stylesheet turunan; aturan hidup di pages.tsx", () => {
    // Aturan turunan untuk konten halaman bersama kini utilitas Tailwind
    // di PERMUKAAN_GLOBAL (pages.tsx), bukan CSS module.
    expect(source("src/themes/arunika/1.0.0/layout.tsx")).not.toContain(
      'import "./theme.module.css"',
    );
    expect(source("src/themes/arunika/1.0.0/pages.tsx")).toContain(
      "[&_input]:bg-(--public-surface,#ffffff)",
    );
  });

  it("token tenant dibatasi pada boundary situs dan opsi shell divalidasi", () => {
    for (const path of [
      "src/app/public-site-layout.tsx",
      "src/app/public-shell.tsx",
      "src/app/galeri/gallery-shell.tsx",
    ]) {
      const component = source(path);
      expect(component).not.toContain(":root{--public-");
      expect(component).toContain('main[class*="site"]{--public-primary:');
      if (path !== "src/app/public-site-layout.tsx") {
        expect(component).toContain("validasiOpsiTenant(definisiTema.opsi, tema?.templateOptions)");
      }
    }
  });

  it("shell informasi dan galeri menggunakan token untuk header dan footer", () => {
    for (const path of ["src/app/public-shell.tsx", "src/app/galeri/gallery-shell.tsx"]) {
      const shell = source(path);
      expect(shell).toContain("bg-(--public-surface)");
      expect(shell).toContain("bg-(--public-primary)");
      expect(shell).toContain("bg-(--public-secondary)");
    }
  });

  it("pergantian template mempertahankan opsi khusus milik paket tujuan", () => {
    const repository = source(
      "src/features/multi-desa/infrastructure/template-website-repository.ts",
    );
    expect(repository).toContain("const previous = bacaObjek(same.opsi)");
    expect(repository).toContain("...opsiTemaTersimpan, ...opsiMigrasi");
    expect(repository).toContain('.for("update")');
  });

  it("pergantian paket menghapus override warna branding lama di boundary penyimpanan", () => {
    const repository = source(
      "src/features/multi-desa/infrastructure/template-website-repository.ts",
    );
    expect(repository).toContain("slug: theme.slug, opsi: theme.opsi");
    expect(repository).toContain("currentActive.slug !== template.slug");
    expect(repository).toContain("delete branding.warnaUtama");
  });

  it("jalur Pengaturan Desa memakai isolasi dan penyimpanan opsi per tema yang sama", () => {
    const repository = source(
      "src/features/pengaturan/pengaturan/infrastructure/pengaturan-desa-repository.ts",
    );
    expect(repository).toContain('.for("update")');
    expect(repository).toContain("const previous = bacaObjek(same.opsi)");
    expect(repository).toContain("...tersimpan, ...migrasi");
    expect(repository).toContain("delete branding.warnaUtama");
  });

  it("penyimpanan opsi mengunci tenant dan memeriksa ulang id tema aktif", () => {
    const repository = source(
      "src/features/pengaturan/pengaturan/infrastructure/pengaturan-desa-repository.ts",
    );
    const useCase = source(
      "src/features/pengaturan/pengaturan/application/pengaturan-desa-use-cases.ts",
    );
    expect(repository).toContain("expectedThemeId: number");
    expect(repository).toContain("aktif.id !== expectedThemeId");
    expect(useCase).toContain("simpanOpsiTemaDesaRepo(villageId, nilai, aktif.id)");
    expect(useCase).toContain("Tema website berubah saat opsi disimpan");
  });

  it("distribusi versi mengunci tenant dan hanya memperbarui tema yang masih aktif", () => {
    const repository = source(
      "src/features/multi-desa/infrastructure/template-website-repository.ts",
    );
    const distribusi = repository.slice(
      repository.indexOf("export async function distribusikanVersiTemplate("),
    );
    expect(distribusi).toContain("[...new Set(villageIds)].sort((a, b) => a - b)");
    expect(distribusi).toContain('.for("update")');
    expect(distribusi).toContain("eq(theme.villageId, villageId)");
    expect(distribusi).toContain("eq(theme.slug, template.slug)");
    expect(distribusi).toContain("eq(theme.aktif, true)");
    expect(distribusi).toContain("row.opsi !== opsiAsal.get(villageId)");
    expect(distribusi).toContain("Konfigurasi tema desa berubah selama distribusi versi");
    const useCase = source("src/features/multi-desa/application/template-website-use-cases.ts");
    expect(useCase).toContain("const opsiAsal = new Map<number, string | null>()");
    expect(useCase).toContain("distribusikanVersiTemplate(template, target, opsiBaru, opsiAsal)");
    expect(useCase).toContain("Versi tema baru belum tersedia di registry aplikasi");
    expect(useCase).toContain("Versi paket tema tidak tersedia di registry aplikasi");
    expect(distribusi).toContain("opsiAsal && !opsiAsal.has(villageId)");
  });

  it("tema nonaktif dimigrasikan dari preferensi slug tujuan saat dipakai kembali", () => {
    const superAdminRepo = source(
      "src/features/multi-desa/infrastructure/template-website-repository.ts",
    );
    const superAdminUseCase = source(
      "src/features/multi-desa/application/template-website-use-cases.ts",
    );
    const settingsRepo = source(
      "src/features/pengaturan/pengaturan/infrastructure/pengaturan-desa-repository.ts",
    );
    const settingsUseCase = source(
      "src/features/pengaturan/pengaturan/application/pengaturan-desa-use-cases.ts",
    );
    expect(superAdminRepo).toContain("opsiTemaTenantUntukSlug");
    expect(superAdminRepo).toContain("...opsiTemaTersimpan, ...opsiMigrasi");
    expect(superAdminUseCase).toContain("const sumberOpsi = temaTujuanTersimpan ?? sebelum");
    expect(settingsRepo).toContain(
      "export async function bacaTemaDesa(villageId: number, slug: string)",
    );
    expect(settingsRepo).toContain("...tersimpan, ...migrasi");
    expect(settingsUseCase).toContain("const sumberOpsi = temaTujuanTersimpan ?? lama");
  });

  it("pergantian tema menolak snapshot tema aktif yang sudah kedaluwarsa", () => {
    const superAdminRepo = source(
      "src/features/multi-desa/infrastructure/template-website-repository.ts",
    );
    const superAdminUseCase = source(
      "src/features/multi-desa/application/template-website-use-cases.ts",
    );
    const settingsRepo = source(
      "src/features/pengaturan/pengaturan/infrastructure/pengaturan-desa-repository.ts",
    );
    const settingsUseCase = source(
      "src/features/pengaturan/pengaturan/application/pengaturan-desa-use-cases.ts",
    );
    expect(superAdminRepo).toContain("expectedActiveThemeId: number | null");
    expect(superAdminRepo).toContain("(currentActive?.id ?? null) !== expectedActiveThemeId");
    expect(superAdminRepo).toContain("id: theme.id,");
    expect(superAdminRepo).toContain("villageId: theme.villageId,");
    expect(superAdminUseCase).toContain("sebelum?.id ?? null");
    expect(settingsRepo).toContain("(currentActive?.id ?? null) !== expectedActiveThemeId");
    expect(settingsUseCase).toContain("lama?.id ?? null");
  });

  it("restore backup hanya mengaktifkan tema terdaftar dan mengunci tenant", () => {
    const useCase = source(
      "src/features/pengaturan/pengaturan/application/pengaturan-desa-use-cases.ts",
    );
    const repository = source(
      "src/features/pengaturan/pengaturan/infrastructure/pengaturan-desa-repository.ts",
    );
    expect(useCase).toContain(
      "migrasiOpsiUntukTema(backup.tema.slug, backup.tema.versi, opsiLama)",
    );
    expect(useCase).toContain(
      "Tema dalam backup tidak tersedia pada versi Theme Registry aplikasi",
    );
    expect(useCase).toContain("opsi: JSON.stringify({ ...root, templateOptions: migrasi.opsi })");
    const restore = repository.slice(
      repository.indexOf("export async function pulihkanDataBackupDesa("),
    );
    expect(restore).toContain('.for("update")');
    expect(restore).toContain('if (!desa) throw notFound("Desa tidak ditemukan.")');
    expect(restore).toContain("await tx.update(theme).set({ aktif: false })");
  });

  it("tema aktif dengan opsi NULL tetap memakai token/default tema", () => {
    const loader = source("src/features/info-desa/publik/application/website-admin.ts");
    expect(loader).toContain("if (!active) return null");
    expect(loader).toContain('JSON.parse(active.opsi ?? "{}")');
    expect(loader).not.toContain("if (!active?.opsi) return null");
  });

  it("renderer meneruskan token tenant yang sudah diselesaikan ke layout paket", () => {
    const renderer = source("src/themes/renderer.tsx");
    expect(renderer).toContain("primary: warnaDasarDari(opsi) ?? tema.primary");
    expect(renderer).toContain("fontHeading: tema.fontHeading");
    expect(renderer).toContain("radius: tema.radius");
    const types = source("src/themes/types.ts");
    expect(types).toContain('fontHeading: "serif" | "sans"');
    expect(types).toContain("radius: string");
  });

  it("shell publik menghormati pengaturan visibilitas logo tenant", () => {
    expect(source("src/app/public-site-layout.tsx")).toContain(
      "tema?.logoTampil === false ? null : logoUrl",
    );
    expect(source("src/app/public-shell.tsx")).toContain("showMark && tema?.logoTampil !== false");
    expect(source("src/app/galeri/gallery-shell.tsx")).toContain("tema?.logoTampil !== false");
  });

  it("paket tema mengonsumsi radius dan font heading dari tenant", () => {
    // Arunika memakai utilitas Tailwind di pages.tsx, bukan CSS module.
    const arunika = source("src/themes/arunika/1.0.0/pages.tsx");
    expect(arunika).toContain("[&_input]:rounded-[calc(var(--public-radius,18px)*0.55)]");
  });

  it("surface publik tetap mengikuti warna latar tenant", () => {
    // Kanvas mengikuti token latar: injeksi token di ketiga shell memaksa
    // latar main ke --public-background, dan shell bermodul main memakai
    // utilitas yang sama.
    for (const path of [
      "src/app/public-site-layout.tsx",
      "src/app/public-shell.tsx",
      "src/app/galeri/gallery-shell.tsx",
    ]) {
      expect(source(path)).toContain("background-color:var(--public-background)!important");
    }
    for (const path of ["src/app/public-shell.tsx", "src/app/galeri/gallery-shell.tsx"]) {
      expect(source(path)).toContain("bg-(--public-background)");
    }
  });

  it("mode gelap Arunika menyediakan kontras teks dan permukaan kartu", () => {
    const header = source("src/app/public-site-layout.tsx");
    expect(header).toContain('tema.slug === "arunika" && tema.style === "gelap"');
    expect(header).toContain('main[data-tema="arunika"] [class*="__panel"]');
    expect(header).toContain("background:var(--public-surface)!important");
    expect(header).toContain("background-color:var(--public-background)!important");
    expect(header).not.toContain("background-color:#0b1220!important");
  });

  it("mode gelap seluruh shell publik memakai token tenant dan tidak memaksa warna tetap", () => {
    for (const path of ["src/app/public-shell.tsx", "src/app/galeri/gallery-shell.tsx"]) {
      const shell = source(path);
      expect(shell).toContain("background-color:var(--public-background)!important");
      expect(shell).toContain("color:var(--public-text)!important");
      expect(shell).not.toContain("#0b1220");
      expect(shell).not.toContain("#e8eef8");
    }
  });

  it("status aktif tidak ditimpa aturan warna global dan kontrol Arunika memakai token", () => {
    const layout = source("src/app/public-site-layout.tsx");
    expect(layout).not.toContain('[class*="active"]{color:var(--public-primary)');
    // Arunika memakai utilitas Tailwind di pages.tsx, bukan CSS module.
    const arunika = source("src/themes/arunika/1.0.0/pages.tsx");
    expect(arunika).toContain("[&_input]:bg-(--public-surface,#ffffff)");
    expect(arunika).toContain("[&_button]:focus-visible:outline-2");
    expect(arunika).toContain("[&_button]:focus-visible:outline-solid");
    expect(arunika).toContain("[&_button]:focus-visible:outline-[var(--public-accent,#7c3aed)]");
  });

  it("Arunika menerapkan token tenant pada kanvas dan komponen halaman publik", () => {
    // Arunika memakai utilitas Tailwind di pages.tsx, bukan CSS module.
    const arunika = source("src/themes/arunika/1.0.0/pages.tsx");
    expect(arunika).toContain("[&_[class*='site']]:bg-(--public-background,#f8fafc)!");
    expect(arunika).toContain("[class*='featuredPanel']");
    expect(arunika).toContain(":bg-(--public-surface,#ffffff)");
    expect(arunika).toContain("rounded-(--public-radius,18px)");
    expect(arunika).toContain("text-(--public-text,#0f172a)");
  });

  it("aturan token global tidak memaksa warna tombol semua kelas primary", () => {
    const layout = source("src/app/public-site-layout.tsx");
    expect(layout).not.toContain('[class*="primary"]{background-color:var(--public-primary)');
  });

  it("navigasi Galeri tetap dapat diakses pada layar kecil", () => {
    const shell = source("src/app/galeri/gallery-shell.tsx");
    // Baris nav ≤680px bisa digeser horizontal di bawah merek, bukan disembunyikan.
    expect(shell).toContain("[&_nav]:max-[680px]:overflow-x-auto");
    expect(shell).toContain("[&_nav]:max-[680px]:order-3");
    expect(shell).toContain("[&_nav]:max-[680px]:whitespace-nowrap");
    expect(shell).not.toContain("max-[680px]:hidden");
    expect(shell).not.toMatch(/\[&_nav\]:max-\[680px\]:hidden/);
  });

  it("header bersama mode gelap memakai permukaan dan teks dari tenant", () => {
    const header = source("src/app/public-site-layout.tsx");
    // Cabang gelap (bukan modern): permukaan + teks dari token tenant.
    expect(header).toContain(
      "relative z-20 border-b border-[color-mix(in_srgb,var(--public-text)_14%,transparent)] bg-(--public-surface)",
    );
    expect(header).toContain("text-[color-mix(in_srgb,var(--public-text)_72%,transparent)]");
    expect(header).not.toContain("background: var(--public-surface, #0b1220)");
  });

  it("aset preview katalog tetap berada di public/themes per tema", () => {
    expect(existsSync(join(ROOT, "public", "themes", "arunika", "preview.svg"))).toBe(true);
  });

  it("Admin Desa memakai token tema aktif yang sudah divalidasi registry", () => {
    const layout = source("src/app/(admin)/layout.tsx");
    expect(layout).toContain("muatTemaPublik(villageId)");
    expect(layout).toContain("resolveTema(activeTheme.slug, activeTheme.versi)");
    expect(layout).toContain(
      "validasiOpsiTenant(themeDefinition.opsi, activeTheme?.templateOptions ?? null)",
    );
    expect(layout).toContain("warnaDasarDari(themeOptions) ?? activeTheme?.primary");
    expect(layout).toContain("!isPlatformAdmin && tenantBrand");
    const css = source("src/app/globals.css");
    expect(css).toContain("--admin-brand: var(--tenant-brand");
    expect(css).toContain("color-mix(in srgb, var(--admin-brand)");
    expect(css).toContain('.admin-sidebar[data-desa="true"] .admin-nav-link[aria-current="page"]');
    expect(css).toContain("--admin-border: var(--admin-line)");
  });

  it("preview paket merender footer tema dan varian header yang dipilih", () => {
    const preview = source("src/features/multi-desa/presentation/template-package-preview.tsx");
    const css = source("src/features/multi-desa/presentation/template-package-preview.module.css");
    expect(preview).toContain("const Footer = paket.footer");
    expect(preview).toContain("<Footer");
    expect(preview).toContain("data-varian={tokens.layout}");
    expect(preview).toContain('data-gelap={tokens.style === "gelap" ? "ya" : undefined}');
    expect(preview).toContain("sharedFooter");
    expect(css).toContain('.siteHeader[data-varian="modern"]');
    expect(css).toContain('.siteHeader[data-varian="ringkas"]');
    expect(css).toContain(".sharedFooter");
  });
});
