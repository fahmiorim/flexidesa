import type { ReactNode } from "react";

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
 * Bab beranda Bening: angka bab besar bergaris (outline) di kolom kiri dan
 * garis riak toska di puncak bab. Angka hanya hiasan; judul tetap `h2`.
 */
function Bab({
  no,
  className = "",
  children,
}: {
  no: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div data-bab={no} className={`bening-bab ${className}`}>
      <span aria-hidden="true" className="bening-bab-no">
        {no}
      </span>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/**
 * Isi beranda `bening@1.0.0` — "mata air": direktori jernih bernomor.
 *
 * Satu kolom sempit (≈1040px). Setiap bab punya angka besar bergaris di sisi
 * kiri dan garis riak toska di puncaknya, sehingga halaman terbaca seperti
 * daftar isi yang tenang. Status layanan ada di sisi hero; kabar memakai
 * berita utama + daftar ringkas.
 */
export function BerandaBening(data: ThemeBerandaData) {
  return (
    <div data-native="bening" className={`${WADAH} max-w-[1040px] space-y-14 pb-14`}>
      <Bab no="01" className="pt-10">
        <Section
          id="bening-layanan"
          title="Temukan informasi yang diperlukan"
          kicker="Layanan warga"
          className="bening-directory"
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
      </Bab>
      <div className="bening-duo grid gap-8 lg:grid-cols-2">
        <Bab no="02">
          <Section id="bening-pengumuman" kicker="Terbaru" title="Pengumuman resmi">
            <Notices data={data} />
          </Section>
        </Bab>
        <Bab no="03">
          <Section id="bening-agenda" kicker="Agenda" title="Tanggal untuk dicatat">
            <Agenda data={data} />
          </Section>
        </Bab>
      </div>
      <Bab no="04">
        <Section id="bening-kabar" kicker="Kabar" title="Kabar desa">
          <NewsLead data={data} className="bening-lead" />
        </Section>
      </Bab>
      <div className="bening-duo grid gap-8 lg:grid-cols-2">
        <Bab no="05">
          <Section
            id="bening-anggaran"
            kicker="Transparansi"
            title="Data terbuka"
            className="bening-open rounded-[20px] border border-ed-line p-7 max-[700px]:p-5"
          >
            <Budget data={data} name="Bening" />
            <IDM data={data} />
          </Section>
        </Bab>
        <Bab no="06">
          <Section
            id="bening-profil"
            kicker="Profil"
            title={data.villageName ? `Tentang ${data.villageName}` : "Tentang desa"}
          >
            <Profile data={data} />
            <Stats data={data} className="bening-stats mt-6 grid grid-cols-2 gap-5" />
          </Section>
        </Bab>
      </div>
      <Bab no="07">
        <Section id="bening-galeri" kicker="Galeri" title="Dokumentasi warga">
          <Gallery data={data} />
        </Section>
      </Bab>
    </div>
  );
}
