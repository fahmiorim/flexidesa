import {
  Agenda,
  Budget,
  Gallery,
  IDM,
  NewsLead,
  Notices,
  Profile,
  QuickLinks,
  Section,
  Service,
  Stats,
  WADAH,
  Welcome,
} from "../../beranda-edisi";
import type { ThemeBerandaData } from "../../types";

/**
 * Isi beranda `arunika@1.0.0` — portal pagi hari (arunika = cahaya fajar).
 *
 * Pintasan layanan menempel tepat di bawah hero, disusul sambutan kepala desa
 * dan profil singkat, lalu layanan surat berdampingan dengan pengumuman dan agenda. Kabar memakai satu berita utama + daftar ringkas
 * agar tidak timpang saat berita tanpa foto. Warna dari token `--ed-*`.
 */
export function BerandaArunika(data: ThemeBerandaData) {
  return (
    <div data-native="arunika" className={`${WADAH} space-y-14 pb-14`}>
      <QuickLinks data={data} className="arunika-quick relative z-10 -mt-10 max-[700px]:mt-8" />
      <Section
        id="arunika-sambutan"
        title="Salam dari kantor desa"
        kicker="Sambutan kepala desa"
        className="arunika-greeting rounded-[2rem] p-7 sm:p-9"
      >
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <Welcome data={data} className="arunika-welcome" />
          <div className="lg:border-l lg:border-ed-line lg:pl-8">
            <p className="edition-kicker">Tentang desa</p>
            <Profile data={data} quote={false} />
          </div>
        </div>
      </Section>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <Section
          id="arunika-layanan"
          title="Layanan untuk kebutuhanmu"
          kicker="Layanan warga"
          className="edition-panel"
        >
          <Service data={data} />
        </Section>
        <div className="grid gap-6">
          <Section
            id="arunika-pengumuman"
            title="Informasi terkini"
            className="arunika-notices rounded-3xl bg-ed-soft p-7"
          >
            <Notices data={data} />
          </Section>
          <Section id="arunika-agenda" title="Yang akan datang" className="edition-panel">
            <Agenda data={data} className="arunika-agenda space-y-4" />
          </Section>
        </div>
      </div>
      <Section id="arunika-kabar" title="Gerak maju desa" kicker="Kabar terbaru">
        <NewsLead data={data} className="arunika-lead" />
      </Section>
      <Section id="arunika-data" title="Desa dalam satu pandangan" kicker="Ringkasan publik">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <Stats data={data} className="arunika-facts grid grid-cols-2 content-start gap-4" />
          <div className="edition-panel">
            <Budget data={data} name="Arunika" />
            <IDM data={data} />
          </div>
        </div>
      </Section>
      <Section id="arunika-galeri" title="Momen bersama" kicker="Galeri">
        <Gallery data={data} className="grid grid-cols-2 gap-4 sm:grid-cols-4" />
      </Section>
    </div>
  );
}
