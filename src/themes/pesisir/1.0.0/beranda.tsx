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
 * Isi beranda `pesisir@1.0.0` — susunan khas Pesisir; blok data dari `beranda-edisi`,
 * warna dari token `--ed-*` pada `[data-tema="pesisir"]`.
 */
export function BerandaPesisir(data: ThemeBerandaData) {
  return (
    <div data-native="pesisir" className={`${WADAH} space-y-14 pb-12`}>
      <Section
        id="pesisir-profil"
        title="Mengenal bentang desa"
        kicker="Tempat, warga, dan cerita"
        className="pesisir-place pt-10"
      >
        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
          <Profile data={data} />
          <Gallery data={data} className="pesisir-destination grid gap-4 sm:grid-cols-2" />
        </div>
      </Section>
      <Section
        id="pesisir-data"
        title="Kehidupan di balik pemandangan"
        className="pesisir-facts rounded-[3rem] bg-ed-soft p-7"
      >
        <Stats data={data} />
      </Section>
      <Section id="pesisir-kabar" title="Cerita dari tepian hari" kicker="Kabar warga">
        <News data={data} className="pesisir-news grid gap-5 md:grid-cols-4" feature />
      </Section>
      <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.1fr)]">
        <Section id="pesisir-agenda" title="Temui warga">
          <Agenda data={data} />
        </Section>
        <Section id="pesisir-pengumuman" title="Kabar untuk dicatat">
          <Notices data={data} />
        </Section>
        <Section id="pesisir-anggaran" title="Arah pembangunan" className="edition-panel">
          <Budget data={data} name="Pesisir" />
          <IDM data={data} />
        </Section>
      </div>
      <Section
        id="pesisir-layanan"
        title="Pintu bantuan warga"
        className="pesisir-help rounded-[3rem] bg-ed-soft p-8"
      >
        <Service data={data} />
      </Section>
    </div>
  );
}
