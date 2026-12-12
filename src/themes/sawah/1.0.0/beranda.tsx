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
 * Isi beranda `sawah@1.0.0` — tersusun berpetak seperti sawah berundak.
 *
 * Petak pertama: angka desa dalam lajur memanjang. Lalu petak layanan dan
 * papan pengumuman berdampingan, kalender musim (agenda) memanjang, kabar
 * desa, hamparan galeri, dan petak penutup berisi profil serta lumbung
 * anggaran. Blok data dari `beranda-edisi`, warna dari token `--ed-*` pada
 * `[data-tema="sawah"]`.
 */
export function BerandaSawah(data: ThemeBerandaData) {
  return (
    <div data-native="sawah" className={`${WADAH} space-y-10 pb-12`}>
      <Section
        id="sawah-hamparan"
        title="Hamparan desa"
        kicker="Angka desa"
        className="sawah-petak"
      >
        <Stats data={data} className="sawah-terrace grid grid-cols-2 gap-3 lg:grid-cols-4" />
      </Section>
      <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <Section id="sawah-layanan" title="Petak layanan" className="sawah-petak sawah-petak-hijau">
          <Service data={data} />
        </Section>
        <Section id="sawah-pengumuman" title="Papan di pematang" className="sawah-petak">
          <Notices data={data} className="space-y-3" />
          <h3 id="sawah-musim" className="sawah-subjudul mt-7 scroll-mt-6">
            Kalender musim desa
          </h3>
          <Agenda data={data} className="sawah-season mt-4 grid gap-3" />
        </Section>
      </div>
      <Section id="sawah-kabar" title="Kabar dari ladang" kicker="Berita desa">
        <NewsLead data={data} className="sawah-lead" />
      </Section>
      <Section id="sawah-galeri" title="Hamparan kegiatan warga">
        <Gallery data={data} className="sawah-field grid grid-cols-2 gap-3 md:grid-cols-4" />
      </Section>
      <div className="grid items-stretch gap-6 lg:grid-cols-2">
        <Section id="sawah-profil" title="Tanah kelahiran kami" className="sawah-petak">
          <Profile data={data} quote={false} />
          <Welcome data={data} className="sawah-welcome mt-6" />
        </Section>
        <Section
          id="sawah-lumbung"
          title="Lumbung anggaran"
          className="sawah-petak sawah-petak-gabah"
        >
          <Budget data={data} name="Sawah" />
          <IDM data={data} />
        </Section>
      </div>
    </div>
  );
}
