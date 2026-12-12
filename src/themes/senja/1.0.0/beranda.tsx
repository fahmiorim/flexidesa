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
 * Isi beranda `senja@1.0.0` — susunan khas Senja; blok data dari `beranda-edisi`,
 * warna dari token `--ed-*` pada `[data-tema="senja"]`.
 */
export function BerandaSenja(data: ThemeBerandaData) {
  return (
    <div data-native="senja" className={`${WADAH} space-y-14 pb-12`}>
      <div className="relative pt-8">
        <Section id="senja-galeri" title="Sisi lain keseharian" kicker="Melihat lebih dekat">
          <Gallery data={data} className="senja-ribbon grid gap-3 sm:grid-cols-4" />
        </Section>
        <Section
          id="senja-agenda"
          title="Pertemuan berikutnya"
          className="senja-date relative z-10 mx-4 mt-4 rounded-2xl bg-ed-surface p-6 sm:mx-12 sm:-mt-5"
        >
          <Agenda data={data} className="grid gap-6 md:grid-cols-3" />
        </Section>
      </div>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
        <Section id="senja-kabar" title="Dalam sorotan" kicker="Kabar pilihan">
          <News data={data} className="senja-stories space-y-5" feature />
        </Section>
        <Section
          id="senja-pengumuman"
          title="Jangan terlewat"
          className="rounded-3xl bg-ed-soft p-7"
        >
          <Notices data={data} />
        </Section>
      </div>
      <Section
        id="senja-profil"
        title="Mengenal tempat kita pulang"
        className="border-y border-ed-line py-8"
      >
        <div className="grid gap-8 lg:grid-cols-2">
          <Profile data={data} />
          <Stats data={data} />
        </div>
      </Section>
      <Section id="senja-anggaran" title="Di balik pembangunan">
        <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
          <Budget data={data} name="Senja" />
          <IDM data={data} />
        </div>
      </Section>
      <Section
        id="senja-layanan"
        title="Singgah untuk kebutuhan warga"
        className="senja-service rounded-[2rem] bg-ed-soft p-7 sm:p-10"
      >
        <Service data={data} />
      </Section>
    </div>
  );
}
