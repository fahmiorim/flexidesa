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
} from "../../beranda-edisi";
import type { ThemeBerandaData } from "../../types";

/**
 * Isi beranda `kenanga@1.0.0` — susunan khas Kenanga; blok data dari `beranda-edisi`,
 * warna dari token `--ed-*` pada `[data-tema="kenanga"]`.
 */
export function BerandaKenanga(data: ThemeBerandaData) {
  return (
    <div data-native="kenanga" className={`${WADAH} space-y-14 pb-12`}>
      <div className="mt-10 grid items-start gap-7 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Section
          id="kenanga-layanan"
          title="Kami mendampingi"
          kicker="Layanan desa"
          className="rounded-[2rem] bg-ed-soft p-7"
        >
          <Service data={data} />
        </Section>
        <Section
          id="kenanga-pengumuman"
          title="Catatan penting"
          kicker="Pengumuman resmi"
          className="rounded-[2rem] border border-ed-line p-6"
        >
          <Notices data={data} />
        </Section>
      </div>
      <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Section id="kenanga-kabar" title="Cerita untuk dibagikan" kicker="Kabar desa">
          <NewsLead data={data} className="kenanga-lead" />
        </Section>
        <Section
          id="kenanga-agenda"
          title="Waktu untuk bertemu"
          className="self-start rounded-[2rem] border border-ed-line bg-ed-surface p-6"
        >
          <Agenda data={data} />
        </Section>
      </div>
      <Section
        id="kenanga-sambutan"
        title="Sepucuk salam dari desa"
        kicker="Untuk seluruh warga"
        className="kenanga-welcome relative rounded-[3rem] bg-ed-soft px-7 py-10 text-center sm:px-16"
      >
        <blockquote className="mx-auto max-w-3xl font-ed-display text-xl leading-9">
          “{data.sambutan.teks}”
        </blockquote>
        <p className="mt-6 text-sm font-semibold">{data.sambutan.nama ?? "Kepala Desa"}</p>
        <p className="mt-1 text-xs text-ed-muted">{data.sambutan.jabatan ?? "Pemerintah Desa"}</p>
        <a
          href="#kenanga-profil"
          className="mt-6 inline-block border-b border-ed-primary pb-1 text-xs font-semibold"
        >
          Kenali desa kita →
        </a>
      </Section>
      <div className="grid gap-8 lg:grid-cols-2">
        <Section id="kenanga-profil" title="Kenali desa kita">
          <Profile data={data} quote={false} />
          <Stats data={data} className="mt-7 grid grid-cols-2 gap-4" />
        </Section>
        <Section id="kenanga-anggaran" title="Merawat masa depan" kicker="Anggaran desa">
          <Budget data={data} name="Kenanga" />
          <div className="mt-6">
            <IDM data={data} />
          </div>
        </Section>
      </div>
      <Section id="kenanga-galeri" title="Hal-hal yang kita kenang" kicker="Album warga">
        <Gallery
          data={data}
          className="kenanga-collage grid items-center gap-5 sm:grid-cols-2 lg:grid-cols-4"
        />
      </Section>
    </div>
  );
}
