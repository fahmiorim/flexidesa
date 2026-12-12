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
 * Isi beranda `terang@1.0.0` — susunan khas Terang; blok data dari `beranda-edisi`,
 * warna dari token `--ed-*` pada `[data-tema="terang"]`.
 */
export function BerandaTerang(data: ThemeBerandaData) {
  return (
    <div data-native="terang" className={`${WADAH} space-y-12 pb-12`}>
      <Section
        id="terang-indeks"
        title="Apa yang ingin Anda lakukan?"
        kicker="Pilih kebutuhan Anda"
        className="pt-9"
      >
        <ol className="terang-tasklist divide-y-2 divide-ed-ink border-y-2 border-ed-ink">
          {[
            { id: "layanan", label: "Mengurus surat", desc: "Lihat jam dan persyaratan" },
            { id: "pengumuman", label: "Membaca pengumuman", desc: "Informasi untuk warga" },
            { id: "anggaran", label: "Melihat anggaran desa", desc: "Data pembangunan terbuka" },
            { id: "agenda", label: "Mencatat jadwal kegiatan", desc: "Waktu dan tempat pertemuan" },
          ].map((n, i) => (
            <li key={n.id}>
              <a
                href={`#terang-${n.id}`}
                className="grid grid-cols-[36px_minmax(0,1fr)_auto] items-center gap-4 py-5"
              >
                <span className="text-xl font-bold">{i + 1}.</span>
                <span>
                  <strong className="text-xl underline underline-offset-4">{n.label}</strong>
                  <small className="mt-2 block text-sm text-ed-muted">{n.desc}</small>
                </span>
                <span aria-hidden="true" className="text-2xl">
                  →
                </span>
              </a>
            </li>
          ))}
        </ol>
      </Section>
      <div className="grid gap-6 lg:grid-cols-2">
        <Section id="terang-layanan" title="Informasi layanan surat" className="edition-panel">
          <Service data={data} />
        </Section>
        <Section id="terang-agenda" title="Jadwal kegiatan desa" className="edition-panel">
          <Agenda data={data} />
        </Section>
      </div>
      <Section
        id="terang-pengumuman"
        title="Pengumuman penting"
        className="terang-important bg-ed-soft p-6"
      >
        <Notices data={data} className="grid gap-5 md:grid-cols-3" />
      </Section>
      <Section id="terang-anggaran" title="Anggaran dan data desa">
        <div className="grid gap-8 lg:grid-cols-2">
          <Budget data={data} name="Terang" />
          <div>
            <Stats data={data} />
            <IDM data={data} />
          </div>
        </div>
      </Section>
      <Section id="terang-kabar" title="Berita terbaru">
        <News data={data} className="terang-news space-y-6" />
      </Section>
      <div className="grid gap-8 lg:grid-cols-2">
        <Section id="terang-profil" title="Kenali desa">
          <Profile data={data} />
        </Section>
        <Section id="terang-galeri" title="Foto kegiatan">
          <Gallery data={data} className="grid grid-cols-2 gap-4" />
        </Section>
      </div>
    </div>
  );
}
