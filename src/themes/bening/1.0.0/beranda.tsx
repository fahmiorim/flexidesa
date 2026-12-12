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
 * Isi beranda `bening@1.0.0` — direktori jernih bernomor.
 *
 * Satu kolom sempit (≈1040px) dengan nomor bab pada setiap bagian, garis tipis
 * toska sebagai penanda, dan status layanan di sisi hero. Kabar memakai berita
 * utama + daftar ringkas.
 */
export function BerandaBening(data: ThemeBerandaData) {
  return (
    <div data-native="bening" className={`${WADAH} max-w-[1040px] space-y-14 pb-12`}>
      <Section
        id="bening-layanan"
        title="Temukan informasi yang diperlukan"
        kicker="01 · Layanan warga"
        className="bening-directory pt-10"
      >
        <div className="grid gap-8 rounded-[20px] border border-ed-line bg-ed-soft p-7 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)] max-[700px]:p-5">
          <div className="rounded-[14px] border border-ed-line bg-ed-surface p-6">
            <Service data={data} />
          </div>
          <nav aria-label="Direktori Bening" className="self-center">
            {[
              { id: "pengumuman", label: "Pengumuman resmi", no: "02" },
              { id: "agenda", label: "Jadwal kegiatan", no: "03" },
              { id: "kabar", label: "Kabar desa", no: "04" },
              { id: "anggaran", label: "Anggaran & data", no: "05" },
            ].map((n) => (
              <a
                key={n.id}
                href={`#bening-${n.id}`}
                className="group flex items-center gap-3 border-b border-ed-line py-4 text-[15px] font-medium last:border-b-0 hover:text-ed-primary"
              >
                <span className="text-xs font-semibold tabular-nums text-ed-primary">{n.no}</span>
                <span className="flex-1">{n.label}</span>
                <span
                  aria-hidden="true"
                  className="grid size-7 place-items-center rounded-full border border-ed-line bg-ed-surface text-ed-primary transition-colors group-hover:border-ed-primary"
                >
                  →
                </span>
              </a>
            ))}
          </nav>
        </div>
      </Section>
      <div className="bening-duo grid gap-8 border-y border-ed-line py-8 lg:grid-cols-2">
        <Section id="bening-pengumuman" kicker="02 · Terbaru" title="Pengumuman resmi">
          <Notices data={data} />
        </Section>
        <Section id="bening-agenda" kicker="03 · Agenda" title="Tanggal untuk dicatat">
          <Agenda data={data} />
        </Section>
      </div>
      <Section id="bening-kabar" kicker="04 · Kabar" title="Kabar desa">
        <NewsLead data={data} className="bening-lead" />
      </Section>
      <div className="grid gap-8 lg:grid-cols-2">
        <Section
          id="bening-anggaran"
          kicker="05 · Transparansi"
          title="Data terbuka"
          className="bening-open rounded-[20px] border border-ed-line p-7 max-[700px]:p-5"
        >
          <Budget data={data} name="Bening" />
          <IDM data={data} />
        </Section>
        <Section
          id="bening-profil"
          kicker="06 · Profil"
          title={data.villageName ? `Tentang ${data.villageName}` : "Tentang desa"}
        >
          <Profile data={data} />
          <Stats data={data} className="bening-stats mt-6 grid grid-cols-2 gap-5" />
        </Section>
      </div>
      <Section id="bening-galeri" kicker="07 · Galeri" title="Dokumentasi warga">
        <Gallery data={data} />
      </Section>
    </div>
  );
}
