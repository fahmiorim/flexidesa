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
        <ul className="terang-tasklist m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              id: "layanan",
              label: "Mengurus surat",
              desc: "Lihat jam dan persyaratan",
              ikon: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6",
            },
            {
              id: "pengumuman",
              label: "Membaca pengumuman",
              desc: "Informasi untuk warga",
              ikon: "M4 10v4h3l6 5V5L7 10zM17 9a4 4 0 010 6",
            },
            {
              id: "anggaran",
              label: "Melihat anggaran desa",
              desc: "Data pembangunan terbuka",
              ikon: "M4 20V10M10 20V4M16 20v-7M22 20H2",
            },
            {
              id: "agenda",
              label: "Mencatat jadwal kegiatan",
              desc: "Waktu dan tempat pertemuan",
              ikon: "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5",
            },
          ].map((n) => (
            <li key={n.id}>
              <a
                href={`#terang-${n.id}`}
                className="flex h-full flex-col gap-4 rounded-[10px] border-[3px] border-ed-ink bg-ed-surface p-5 shadow-[6px_6px_0_var(--ed-ink)] transition-[transform,box-shadow] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0_var(--ed-ink)] focus-visible:bg-ed-soft motion-reduce:transition-none"
              >
                <span
                  aria-hidden="true"
                  className="grid size-14 place-items-center rounded-[8px] bg-ed-accent"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="size-8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={n.ikon} />
                  </svg>
                </span>
                <span>
                  <strong className="block text-xl leading-snug underline underline-offset-4">
                    {n.label}
                  </strong>
                  <small className="mt-2 block text-base text-ed-muted">{n.desc}</small>
                </span>
              </a>
            </li>
          ))}
        </ul>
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
        <NewsLead data={data} className="terang-lead" />
      </Section>
      <div className="grid gap-8 lg:grid-cols-2">
        <Section id="terang-profil" title="Kenali desa">
          <Profile data={data} quote={false} />
          <Welcome data={data} className="terang-welcome mt-6" />
        </Section>
        <Section id="terang-galeri" title="Foto kegiatan">
          <Gallery data={data} className="grid grid-cols-2 gap-4" />
        </Section>
      </div>
    </div>
  );
}
