import {
  Agenda,
  Budget,
  Gallery,
  IDM,
  NewsLead,
  Notices,
  Profile,
  Section,
  Service,
  Stats,
  WADAH,
  Welcome,
} from "../../beranda-edisi";
import type { ThemeBerandaData } from "../../types";

/**
 * Isi beranda `pesisir@1.0.0` — susunan khas Pesisir; blok data dari `beranda-edisi`,
 * warna dari token `--ed-*` pada `[data-tema="pesisir"]`.
 */
export function BerandaPesisir(data: ThemeBerandaData) {
  return (
    <div data-native="pesisir" className={`${WADAH} space-y-14 pb-12`}>
      <div className="pesisir-dock relative z-10 -mt-12 grid gap-6 rounded-[2.5rem] border border-ed-line bg-ed-surface p-7 sm:p-9 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] max-[700px]:-mt-6">
        <Section id="pesisir-layanan" title="Pintu bantuan warga" kicker="Dermaga layanan">
          <Service data={data} />
        </Section>
        <Section
          id="pesisir-pengumuman"
          title="Kabar untuk dicatat"
          className="rounded-[2rem] bg-ed-soft p-6"
        >
          <Notices data={data} />
        </Section>
      </div>
      <Section
        id="pesisir-data"
        title="Kehidupan di balik pemandangan"
        className="pesisir-facts rounded-[3rem] bg-ed-soft p-7"
      >
        <Stats data={data} />
      </Section>
      <Section id="pesisir-kabar" title="Cerita dari tepian hari" kicker="Kabar warga">
        <NewsLead data={data} className="pesisir-lead" />
      </Section>
      <Section
        id="pesisir-profil"
        title="Mengenal bentang desa"
        kicker="Tempat, warga, dan cerita"
        className="pesisir-place"
      >
        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
          <div>
            <Profile data={data} quote={false} />
            <Welcome data={data} className="pesisir-welcome mt-6" />
          </div>
          <Gallery data={data} className="pesisir-destination grid gap-4 sm:grid-cols-2" />
        </div>
      </Section>
      <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <Section
          id="pesisir-agenda"
          title="Temui warga"
          className="pesisir-tide rounded-[2rem] p-7"
        >
          <Agenda data={data} />
        </Section>
        <Section id="pesisir-anggaran" title="Arah pembangunan" className="edition-panel">
          <Budget data={data} name="Pesisir" />
          <IDM data={data} />
        </Section>
      </div>
    </div>
  );
}
