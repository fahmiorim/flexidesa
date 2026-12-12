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
      <Section
        id="senja-layanan"
        title="Singgah untuk kebutuhan warga"
        kicker="Layanan desa"
        className="senja-service relative z-10 -mt-20 grid gap-8 rounded-[2rem] border border-ed-line bg-ed-surface p-7 sm:p-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] max-[700px]:-mt-10"
      >
        <Service data={data} />
        <Stats data={data} className="grid grid-cols-2 content-start gap-3" />
      </Section>
      <div className="relative pt-8">
        <Section id="senja-galeri" title="Sisi lain keseharian" kicker="Melihat lebih dekat">
          <Gallery data={data} className="senja-ribbon grid gap-3 sm:grid-cols-4" />
        </Section>
        <Section
          id="senja-agenda"
          title="Pertemuan berikutnya"
          className="senja-date relative z-10 mx-4 mt-6 rounded-2xl bg-ed-surface p-6 sm:mx-12"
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
      <div className="grid items-stretch gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <Section
          id="senja-profil"
          title="Mengenal tempat kita pulang"
          className="border-t-4 border-ed-accent pt-7"
        >
          <Profile data={data} />
        </Section>
        <Section
          id="senja-anggaran"
          title="Di balik pembangunan"
          className="senja-senjakala rounded-[2rem] p-7 sm:p-9"
        >
          <Budget data={data} name="Senja" />
          <div className="mt-6">
            <IDM data={data} />
          </div>
        </Section>
      </div>
    </div>
  );
}
