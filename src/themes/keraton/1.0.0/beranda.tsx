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
 * Isi beranda `keraton@1.0.0` — simetris seperti tata ruang pendopo.
 *
 * Pendapa (profil & sambutan) di tengah, diapit angka desa di kiri dan kanan.
 * Lalu tiga saka: pengumuman, layanan (di tengah, lebih tinggi), dan agenda.
 * Kabar desa ditata dengan berita utama di tengah, galeri sebagai pringgitan,
 * dan anggaran di penutup tengah. Blok data dari `beranda-edisi`, warna dari
 * token `--ed-*` pada `[data-tema="keraton"]`.
 */
export function BerandaKeraton(data: ThemeBerandaData) {
  return (
    <div data-native="keraton" className={`${WADAH} space-y-14 pb-14`}>
      <div className="keraton-pendapa grid items-center gap-8 pt-6 lg:grid-cols-[1fr_minmax(0,1.6fr)_1fr]">
        <Stats data={data} className="keraton-wing grid grid-cols-2 gap-3 lg:grid-cols-1" />
        <Section
          id="keraton-pendapa"
          title="Sugeng rawuh"
          kicker="Sambutan desa"
          className="keraton-frame text-center"
        >
          <Profile data={data} />
        </Section>
        <div className="keraton-wing keraton-crest" aria-hidden="true">
          <span className="keraton-crest-mark" />
        </div>
      </div>
      <div className="keraton-saka grid items-stretch gap-6 lg:grid-cols-[1fr_1.25fr_1fr]">
        <Section id="keraton-pengumuman" title="Wara-wara" className="keraton-pillar">
          <Notices data={data} />
        </Section>
        <Section
          id="keraton-layanan"
          title="Pelayanan warga"
          className="keraton-pillar keraton-pillar-main"
        >
          <Service data={data} />
        </Section>
        <Section id="keraton-agenda" title="Pahargyan & agenda" className="keraton-pillar">
          <Agenda data={data} />
        </Section>
      </div>
      <Section
        id="keraton-kabar"
        title="Kabar dari pendopo"
        kicker="Berita desa"
        className="text-center"
      >
        <News
          data={data}
          className="keraton-news mt-2 grid gap-5 text-left md:grid-cols-3"
          feature
        />
      </Section>
      <Section
        id="keraton-pringgitan"
        title="Pringgitan"
        kicker="Galeri desa"
        className="text-center"
      >
        <Gallery data={data} className="keraton-gallery grid grid-cols-2 gap-4 md:grid-cols-4" />
      </Section>
      <Section
        id="keraton-anggaran"
        title="Amanah anggaran desa"
        className="keraton-frame mx-auto max-w-[760px]"
      >
        <Budget data={data} name="Keraton" />
        <IDM data={data} />
      </Section>
    </div>
  );
}
