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
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <Section id="sawah-layanan" title="Petak layanan" className="sawah-petak sawah-petak-hijau">
          <Service data={data} />
        </Section>
        <Section id="sawah-pengumuman" title="Papan di pematang" className="sawah-petak">
          <Notices data={data} className="space-y-3" />
        </Section>
      </div>
      <Section id="sawah-musim" title="Kalender musim desa" kicker="Agenda" className="sawah-petak">
        <Agenda data={data} className="sawah-season grid gap-4 md:grid-cols-3" />
      </Section>
      <Section id="sawah-kabar" title="Kabar dari ladang" kicker="Berita desa">
        <News data={data} className="sawah-harvest grid gap-5 sm:grid-cols-2 lg:grid-cols-4" />
      </Section>
      <Section id="sawah-galeri" title="Hamparan kegiatan warga">
        <Gallery data={data} className="sawah-field grid grid-cols-2 gap-3 md:grid-cols-4" />
      </Section>
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <Section id="sawah-profil" title="Tanah kelahiran kami" className="sawah-petak">
          <Profile data={data} />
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
