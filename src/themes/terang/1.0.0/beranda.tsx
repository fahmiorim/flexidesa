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
 * Isi beranda `terang@1.0.0` — "papan loket": melanjutkan papan loket di hero
 * (loket 1 surat, loket 3 anggaran), setiap bagian diberi label rambu
 * hitam-kuning seperti petunjuk di kantor pelayanan, pita
 * garis rambu memisahkan kelompok besar, dan pengumuman tampil sebagai papan
 * maklumat. Blok data dari `beranda-edisi`, warna dari token `--ed-*`.
 */
export function BerandaTerang(data: ThemeBerandaData) {
  return (
    <div data-native="terang" className={`${WADAH} space-y-12 pb-14`}>
      <div className="grid gap-6 pt-10 lg:grid-cols-2">
        <Section
          id="terang-layanan"
          kicker="Loket 1 · Surat"
          title="Informasi layanan surat"
          className="edition-panel"
        >
          <Service data={data} />
        </Section>
        <Section
          id="terang-agenda"
          kicker="Jadwal kegiatan"
          title="Jadwal kegiatan desa"
          className="edition-panel"
        >
          <Agenda data={data} />
        </Section>
      </div>
      <Section
        id="terang-pengumuman"
        kicker="Maklumat"
        title="Pengumuman penting"
        className="terang-important terang-maklumat"
      >
        <Notices data={data} className="grid gap-5 md:grid-cols-3" />
      </Section>
      <span aria-hidden="true" className="terang-pita terang-pita-tipis block" />
      <Section id="terang-anggaran" kicker="Loket 3 · Anggaran" title="Anggaran dan data desa">
        <div className="grid gap-8 lg:grid-cols-2">
          <Budget data={data} name="Terang" />
          <div>
            <Stats data={data} />
            <IDM data={data} />
          </div>
        </div>
      </Section>
      <Section id="terang-kabar" kicker="Papan kabar" title="Berita terbaru">
        <NewsLead data={data} className="terang-lead" />
      </Section>
      <div className="grid gap-8 lg:grid-cols-2">
        <Section id="terang-profil" kicker="Tentang kami" title="Kenali desa">
          <Profile data={data} quote={false} />
          <Welcome data={data} className="terang-welcome mt-6" />
        </Section>
        <Section id="terang-galeri" kicker="Dokumentasi" title="Foto kegiatan">
          <Gallery data={data} className="grid grid-cols-2 gap-4" />
        </Section>
      </div>
    </div>
  );
}
