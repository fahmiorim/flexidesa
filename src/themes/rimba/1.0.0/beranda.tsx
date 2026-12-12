import {
  Agenda,
  Budget,
  Gallery,
  IDM,
  News,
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
 * Isi beranda `rimba@1.0.0` — susunan khas Rimba; blok data dari `beranda-edisi`,
 * warna dari token `--ed-*` pada `[data-tema="rimba"]`.
 */
export function BerandaRimba(data: ThemeBerandaData) {
  return (
    <div data-native="rimba" className={`${WADAH} space-y-12 pb-12`}>
      <div className="grid items-start gap-8 pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <Section
          id="rimba-profil"
          title="Menyusuri desa"
          kicker="Mulai dari sini"
          className="rimba-trail border-l-2 border-ed-primary pl-6"
        >
          <Profile data={data} quote={false} />
          <Welcome data={data} className="rimba-welcome mt-6" />
          <div className="mt-7 space-y-4">
            {[
              { id: "kabar", label: "01 / Baca kabar warga" },
              { id: "agenda", label: "02 / Ikuti pertemuan" },
              { id: "layanan", label: "03 / Urus layanan" },
            ].map((n) => (
              <a
                key={n.id}
                href={`#rimba-${n.id}`}
                className="block border-b border-ed-line py-3 text-sm font-semibold"
              >
                {n.label} →
              </a>
            ))}
          </div>
        </Section>
        <Section id="rimba-kabar" title="Catatan lapangan" kicker="Berita dari warga">
          <News data={data} className="rimba-fieldnotes space-y-5" feature />
        </Section>
      </div>
      <Section
        id="rimba-layanan"
        title="Pos bantuan warga"
        kicker="Layanan desa"
        className="rimba-service rounded-[2rem_0.6rem] border-2 border-dashed border-ed-primary bg-ed-surface p-7 sm:p-9"
      >
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <Service data={data} />
          <QuickLinks data={data} className="rimba-quick" />
        </div>
      </Section>
      <Section
        id="rimba-data"
        title="Tumbuh bersama warga"
        kicker="Gambaran desa"
        className="rimba-impact rounded-[2rem] bg-ed-soft p-7 sm:p-10"
      >
        <Stats data={data} />
        <div className="mt-8 grid gap-8 md:grid-cols-[2fr_1fr]">
          <Budget data={data} name="Rimba" />
          <IDM data={data} />
        </div>
      </Section>
      <div className="grid gap-8 lg:grid-cols-2">
        <Section id="rimba-agenda" title="Langkah berikutnya">
          <Agenda data={data} />
        </Section>
        <Section id="rimba-pengumuman" title="Penanda penting">
          <Notices data={data} />
        </Section>
      </div>
      <Section id="rimba-galeri" title="Jejak keseharian">
        <Gallery data={data} className="rimba-photos grid grid-cols-2 gap-3 sm:grid-cols-4" />
      </Section>
    </div>
  );
}
