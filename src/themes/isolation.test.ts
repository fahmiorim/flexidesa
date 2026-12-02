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
    expect(rootLayout).not.toMatch(/themes\/(arunika|cakrawala|samudra|songket|senja)\/.*\.css/);
  });

  it.each([
    ["cakrawala", "src/themes/cakrawala/1.0.0/layout.tsx", "./vars.css"],
    ["samudra", "src/themes/samudra/1.0.0/layout.tsx", "./vars.css"],
    ["songket", "src/themes/songket/1.0.0/layout.tsx", "./vars.css"],
    ["senja", "src/themes/senja/1.0.0/layout.tsx", "./vars.css"],
  ])("%s memuat stylesheet modul dari paketnya sendiri", (_slug, layoutPath, importPath) => {
    const layout = source(layoutPath);
    // Modul CSS diimpor dengan `from`, sedangkan stylesheet biasa (vars.css
    // Samudra) diimpor sebagai efek samping.
    expect(
      layout.includes(`from "${importPath}"`) || layout.includes(`import "${importPath}"`),
    ).toBe(true);
  });

  it("arunika memuat stylesheet turunan dari paketnya sendiri (side-effect)", () => {
    // Kerangka Arunika sudah Tailwind; stylesheet-nya hanya berisi aturan
    // turunan untuk konten halaman bersama, jadi dimuat tanpa `styles`.
    expect(source("src/themes/arunika/1.0.0/layout.tsx")).toContain('import "./theme.module.css";');
  });

  it.each([
    ["cakrawala", "src/themes/cakrawala/1.0.0/layout.tsx", "./cakrawala-publik.css"],
    ["samudra", "src/themes/samudra/1.0.0/layout.tsx", "./samudra-publik.css"],
  ])(
    "%s memuat stylesheet halaman publik dari paketnya sendiri",
    (slug, layoutPath, importPath) => {
      const layout = source(layoutPath);
      expect(layout).toContain(`import "${importPath}";`);
      const stylesheetPath = layoutPath.replace("layout.tsx", importPath.replace("./", ""));
      expect(existsSync(join(ROOT, stylesheetPath))).toBe(true);
      expect(source("src/app/layout.tsx")).not.toContain(`themes/${slug}/`);
      const stylesheet = source(stylesheetPath);
      expect(stylesheet).toContain(`main[data-tema="${slug}"]`);
      expect(stylesheet).not.toMatch(/(^|\n)\s*(?:html|body|:root)\s*\{/);
    },
  );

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
    const informasi = source("src/app/informasi-publik.module.css");
    expect(informasi).toContain("background: var(--public-surface");
    expect(informasi).toContain("background: var(--public-primary");
    expect(informasi).toContain("background: var(--public-secondary");
    const galeri = source("src/app/galeri/galeri.module.css");
    expect(galeri).toContain(".header {");
    expect(galeri).toContain("background: var(--public-surface");
    expect(galeri).toContain("background: var(--public-primary");
    expect(galeri).toContain("background: var(--public-secondary");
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

  it("semua paket tema mengonsumsi radius dan font heading dari tenant", () => {
    const arunika = source("src/themes/arunika/1.0.0/theme.module.css");
    expect(arunika).toContain("border-radius: var(--public-radius");
    // Cakrawala memakai utilitas Tailwind; variabel internalnya di vars.css.
    const cakrawala = source("src/themes/cakrawala/1.0.0/vars.css");
    expect(cakrawala).toContain("--ck-radius: var(--public-radius");
    expect(cakrawala).toContain("--ck-gaya-kepala: var(");
    expect(cakrawala).toContain("--public-heading-font,");
    // Samudra memakai utilitas Tailwind di layout, bukan CSS module.
    expect(source("src/themes/samudra/1.0.0/layout.tsx")).toContain(
      "font-[var(--public-heading-font,inherit)]",
    );
    // Songket memakai utilitas Tailwind; variabel internalnya di vars.css.
    const songket = source("src/themes/songket/1.0.0/vars.css");
    expect(songket).toContain("--sk-radius: var(--public-radius");
    expect(songket).toContain("--sk-kepala: var(--public-heading-font");
    // Senja memakai utilitas Tailwind; variabel internalnya di vars.css.
    const senja = source("src/themes/senja/1.0.0/vars.css");
    expect(senja).toContain("--sj-radius: var(--public-radius");
    expect(senja).toContain("--sj-kepala: var(--public-heading-font");
    expect(senja).toContain("--sj-kanvas: var(--public-background");
    expect(source("src/themes/senja/1.0.0/layout.tsx")).toContain("bg-(--sj-kanvas)");
  });

  it("surface khusus Cakrawala dan Samudra tetap mengikuti warna latar tenant", () => {
    const cakrawala = source("src/themes/cakrawala/1.0.0/cakrawala-publik.css");
    expect(cakrawala).toContain("background: var(--public-background, #f6f4ec) !important");
    const samudra = source("src/themes/samudra/1.0.0/samudra-publik.css");
    expect(samudra).toContain(
      "background-color: color-mix(in srgb, var(--public-background, #06202a) 25%, #06202a) !important",
    );
    expect(samudra).toContain("var(--public-primary, #0e7a6d)");
    expect(samudra).not.toContain("background: #06202a !important");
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
    const arunika = source("src/themes/arunika/1.0.0/theme.module.css");
    expect(arunika).toContain('section[data-tema="arunika"] input');
    expect(arunika).toContain("background: var(--public-surface");
    expect(arunika).toContain('section[data-tema="arunika"] button:focus-visible');
    // Samudra memakai utilitas Tailwind di pages, bukan CSS module.
    const samudra = source("src/themes/samudra/1.0.0/pages.tsx");
    expect(samudra).toContain(
      "[&_input]:bg-[color-mix(in_srgb,var(--public-surface,#0f2b36)_25%,var(--sd-panel))]",
    );
    expect(samudra).toContain(
      "[&_button]:focus-visible:outline-[2px_solid_var(--public-accent,#f59e0b)]",
    );
    expect(samudra).toContain("[&_[class*='\\_\\_metric']]:rounded-[var(--public-radius,12px)]");
  });

  it("hero editorial Cakrawala memakai warna teks dan radius tenant", () => {
    const cakrawala = source("src/themes/cakrawala/1.0.0/cakrawala-publik.css");
    expect(cakrawala).toContain("border-radius: var(--public-radius, 28px)");
    expect(cakrawala).toContain("color: var(--public-text, #15241f) !important");
    expect(cakrawala).not.toContain("color: #15241f !important");
  });

  it("Arunika menerapkan token tenant pada kanvas dan komponen halaman publik", () => {
    const arunika = source("src/themes/arunika/1.0.0/theme.module.css");
    expect(arunika).toContain('section[data-tema="arunika"] [class*="site"]');
    expect(arunika).toContain("background: var(--public-background");
    expect(arunika).toContain(' [class*="featuredPanel"]');
    expect(arunika).toContain("background: var(--public-surface");
    expect(arunika).toContain("border-radius: var(--public-radius");
    expect(arunika).toContain("color: var(--public-text");
  });

  it("aturan token global tidak memaksa warna tombol semua kelas primary", () => {
    const layout = source("src/app/public-site-layout.tsx");
    expect(layout).not.toContain('[class*="primary"]{background-color:var(--public-primary)');
  });

  it("navigasi Galeri tetap dapat diakses pada layar kecil", () => {
    const gallery = source("src/app/galeri/galeri.module.css");
    expect(gallery).toContain("overflow-x: auto");
    expect(gallery).toContain(".headerInner nav a {");
    expect(gallery).not.toMatch(
      /@media \(max-width: 680px\)[\s\S]*?\.headerInner nav \{[^}]*display: none/,
    );
  });

  it("gaya header Cakrawala dibatasi ke header situs tenant", () => {
    const cakrawala = source("src/themes/cakrawala/1.0.0/cakrawala-publik.css");
    expect(cakrawala).toContain('main[data-tema="cakrawala"] > header');
    expect(cakrawala).not.toMatch(
      /body:has\(main\[data-tema="cakrawala"\]\) \[class\*="(?:header|nav|brand|footer)/,
    );
    expect(cakrawala).toContain("background: var(--public-background, #f6f4ec)");
    // Footer memakai komponen native (footer.tsx), bukan aturan global.
    expect(source("src/themes/cakrawala/1.0.0/footer.tsx")).toContain("bg-(--public-secondary)");
  });

  it("header bersama mode gelap memakai permukaan dan teks dari tenant", () => {
    const header = source("src/app/public-site-layout.module.css");
    expect(header).toContain("background: var(--public-surface, #0b1220)");
    expect(header).toContain("color: var(--public-text, #f1f5fb)");
  });

  it("aset preview katalog tetap berada di public/themes per tema", () => {
    for (const slug of ["arunika", "cakrawala", "samudra", "songket", "senja"]) {
      expect(existsSync(join(ROOT, "public", "themes", slug, "preview.svg"))).toBe(true);
    }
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

  it("aset visual Cakrawala dipakai dari direktori paket", () => {
    // Aset diimpor langsung oleh komponen paket (bukan lagi dari CSS module).
    const tsx = ["hero.tsx", "beranda.tsx", "profil-cakrawala.tsx"]
      .map((nama) => source(`src/themes/cakrawala/1.0.0/${nama}`))
      .join("\n");
    for (const name of [
      "cakrawala-landscape.svg",
      "pattern-leaves.svg",
      "icon-layanan.svg",
      "icon-potensi.svg",
    ]) {
      expect(tsx).toContain(`./assets/${name}`);
      expect(existsSync(join(ROOT, "src/themes/cakrawala/1.0.0/assets", name))).toBe(true);
    }
  });
});
