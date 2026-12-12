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
 * Isi beranda `praja@1.0.0` — dibuka dengan laporan keterbukaan publik.
 *
 * Laporan anggaran dan IDM berdampingan dengan data kependudukan, disusul
 * pengumuman resmi sebagai lajur utama dengan layanan surat di sisi kanan,
 * jadwal kegiatan berbentuk daftar resmi, siaran berita ringkas, profil
 * pemerintahan, dan dokumentasi di penutup. Blok data dari `beranda-edisi`,
 * warna dari token `--ed-*` pada `[data-tema="praja"]`.
 */
export function BerandaPraja(data: ThemeBerandaData) {
  return (
    <div data-native="praja" className={`${WADAH} space-y-10 pt-10 pb-12`}>
      <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <Section
          id="praja-transparansi"
          title="Laporan keterbukaan anggaran"
          kicker="Transparansi"
          className="praja-report"
        >
          <Budget data={data} name="Praja" />
          <IDM data={data} />
        </Section>
        <Section
          id="praja-data"
          title="Data kependudukan"
          kicker="Statistik"
          className="praja-report"
        >
          <Stats data={data} className="praja-ledger grid grid-cols-2 gap-0" />
        </Section>
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Section id="praja-pengumuman" title="Pengumuman resmi" className="praja-board">
          <Notices data={data} className="praja-notices divide-y divide-ed-line" />
        </Section>
        <Section id="praja-layanan" title="Layanan administrasi" className="praja-report">
          <Service data={data} />
        </Section>
      </div>
      <Section id="praja-jadwal" title="Jadwal kegiatan pemerintahan" className="praja-board">
        <Agenda data={data} className="praja-schedule divide-y divide-ed-line" />
      </Section>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Section id="praja-siaran" title="Siaran berita desa">
          <News data={data} className="praja-press grid gap-4" />
        </Section>
        <Section id="praja-profil" title="Profil pemerintahan" className="praja-report">
          <Profile data={data} />
        </Section>
      </div>
      <Section id="praja-dokumentasi" title="Dokumentasi kegiatan">
        <Gallery data={data} className="praja-docs grid grid-cols-2 gap-3 md:grid-cols-4" />
      </Section>
    </div>
  );
}
