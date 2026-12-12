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
 * Isi beranda `wastra@1.0.0` — susunan khas Wastra; blok data dari `beranda-edisi`,
 * warna dari token `--ed-*` pada `[data-tema="wastra"]`.
 */
export function BerandaWastra(data: ThemeBerandaData) {
  return (
    <div data-native="wastra" className={`${WADAH} space-y-12 pb-12`}>
      <Section
        id="wastra-galeri"
        title="Anyaman kehidupan desa"
        kicker="Ruang pamer warga"
        className="pt-10"
      >
        <Gallery
          data={data}
          className="wastra-exhibition grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        />
      </Section>
      <div className="wastra-seals grid gap-4 border-y border-ed-line py-6 sm:grid-cols-3">
        {[
          { id: "profil", label: "Suara dari desa", sub: "Profil & sambutan" },
          { id: "agenda", label: "Bertemu & berbagi", sub: "Agenda warga" },
          { id: "layanan", label: "Pintu pelayanan", sub: "Administrasi surat" },
        ].map((n, i) => (
          <a key={n.id} href={`#wastra-${n.id}`} className="flex items-center gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-ed-primary font-ed-display text-xl">
              0{i + 1}
            </span>
            <span>
              <strong className="text-sm">{n.label}</strong>
              <small className="mt-1 block text-xs text-ed-muted">{n.sub}</small>
            </span>
          </a>
        ))}
      </div>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <Section id="wastra-kabar" title="Cerita yang terjalin" kicker="Kabar desa">
          <News data={data} className="wastra-stories grid gap-5 sm:grid-cols-2" feature />
        </Section>
        <Section
          id="wastra-profil"
          title="Suara dari desa"
          className="wastra-letter border border-ed-line p-7"
        >
          <Profile data={data} />
          <Stats data={data} className="mt-6 grid grid-cols-2 gap-4" />
        </Section>
      </div>
      <div className="grid gap-8 lg:grid-cols-3">
        <Section id="wastra-agenda" title="Bertemu & berbagi">
          <Agenda data={data} />
        </Section>
        <Section id="wastra-pengumuman" title="Warta untuk warga">
          <Notices data={data} />
        </Section>
        <Section id="wastra-layanan" title="Pintu pelayanan">
          <Service data={data} />
        </Section>
      </div>
      <Section
        id="wastra-anggaran"
        title="Amanah bersama"
        className="wastra-budget border-y border-ed-line py-8"
      >
        <div className="grid gap-7 md:grid-cols-[2fr_1fr]">
          <Budget data={data} name="Wastra" />
          <IDM data={data} />
        </div>
      </Section>
    </div>
  );
}
