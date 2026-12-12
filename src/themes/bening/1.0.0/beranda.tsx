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
 * Isi beranda `bening@1.0.0` — susunan khas Bening; blok data dari `beranda-edisi`,
 * warna dari token `--ed-*` pada `[data-tema="bening"]`.
 */
export function BerandaBening(data: ThemeBerandaData) {
  return (
    <div data-native="bening" className={`${WADAH} max-w-[1040px] space-y-14 pb-12`}>
      <Section
        id="bening-layanan"
        title="Temukan informasi yang diperlukan"
        kicker="Direktori warga"
        className="bening-directory pt-10"
      >
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
          <Service data={data} />
          <nav aria-label="Direktori Bening" className="border-l border-ed-line pl-6">
            {[
              { id: "pengumuman", label: "Pengumuman resmi" },
              { id: "agenda", label: "Jadwal kegiatan" },
              { id: "profil", label: "Informasi desa" },
              { id: "anggaran", label: "Anggaran & data" },
            ].map((n) => (
              <a
                key={n.id}
                href={`#bening-${n.id}`}
                className="flex justify-between border-b border-ed-line py-4 text-sm"
              >
                {n.label}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
        </div>
      </Section>
      <div className="grid gap-8 border-y border-ed-line py-8 lg:grid-cols-2">
        <Section id="bening-pengumuman" title="Pengumuman resmi">
          <Notices data={data} />
        </Section>
        <Section id="bening-agenda" title="Tanggal untuk dicatat">
          <Agenda data={data} />
        </Section>
      </div>
      <Section id="bening-kabar" title="Kabar desa">
        <News data={data} className="bening-news divide-y divide-ed-line" />
      </Section>
      <div className="grid gap-8 lg:grid-cols-2">
        <Section id="bening-anggaran" title="Data terbuka">
          <Budget data={data} name="Bening" />
          <IDM data={data} />
        </Section>
        <Section
          id="bening-profil"
          title={data.villageName ? `Tentang ${data.villageName}` : "Tentang desa"}
        >
          <Profile data={data} />
          <Stats data={data} className="mt-6 grid grid-cols-2 gap-5" />
        </Section>
      </div>
      <Section id="bening-galeri" title="Dokumentasi warga">
        <Gallery data={data} />
      </Section>
    </div>
  );
}
