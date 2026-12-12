import {
  Agenda,
  Budget,
  Gallery,
  IDM,
  News,
  Notices,
  Profile,
  Section,
  Service,
  Stats,
  WADAH,
} from "../../beranda-edisi";
import type { ThemeBerandaData } from "../../types";

/**
 * Isi beranda `arunika@1.0.0` — susunan khas Arunika; blok data dari `beranda-edisi`,
 * warna dari token `--ed-*` pada `[data-tema="arunika"]`.
 */
export function BerandaArunika(data: ThemeBerandaData) {
  return (
    <div data-native="arunika" className={`${WADAH} space-y-12 pb-12`}>
      <Section
        id="arunika-data"
        title="Desa dalam satu pandangan"
        kicker="Ringkasan publik"
        className="pt-10"
      >
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <Stats data={data} className="arunika-facts grid grid-cols-2 gap-4" />
          <div className="edition-panel">
            <Budget data={data} name="Arunika" />
            <IDM data={data} />
          </div>
        </div>
      </Section>
      <Section id="arunika-agenda" title="Yang akan datang">
        <Agenda data={data} className="arunika-agenda grid gap-4 md:grid-cols-3" />
      </Section>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <Section id="arunika-layanan" title="Layanan untuk kebutuhanmu" className="edition-panel">
          <Service data={data} />
        </Section>
        <Section
          id="arunika-pengumuman"
          title="Informasi terkini"
          className="arunika-notices rounded-3xl bg-ed-soft p-7"
        >
          <Notices data={data} />
        </Section>
      </div>
      <Section id="arunika-kabar" title="Gerak maju desa" kicker="Kabar terbaru">
        <News data={data} className="arunika-news grid gap-5 md:grid-cols-3" feature />
      </Section>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <Section id="arunika-profil" title="Desa yang kita bangun">
          <Profile data={data} />
        </Section>
        <Section id="arunika-galeri" title="Momen bersama">
          <Gallery data={data} className="grid grid-cols-2 gap-4" />
        </Section>
      </div>
    </div>
  );
}
