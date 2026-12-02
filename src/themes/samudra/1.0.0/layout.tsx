import "./samudra-publik.css";
import "./vars.css";

import type { ThemeLayoutProps } from "../../types";

/**
 * Paket `samudra@1.0.0`.
 *
 * Halaman publik sudah merender header dan hero bersama (`PublicSiteHeader`,
 * `HeroBeranda`) yang membaca token tema aktif. Paket ini karena itu tidak
 * merender header/hero kedua — sebelumnya muncul dua bilah dan dua hero.
 * Identitas Samudra dibentuk lewat token (hero gelap teal, permukaan gelap)
 * dan utilitas Tailwind di bawah yang memberi pemisah bagian dan panel gelap
 * pada konten bersama. Variabel internal tema didefinisikan di `vars.css`.
 */
export default function SamudraLayout(props: ThemeLayoutProps) {
  return (
    <div
      className="min-h-full bg-[color-mix(in_srgb,var(--public-background,#06202a)_25%,var(--sd-gelap))] text-(--public-text)"
      data-tema="samudra"
      data-gaya={props.tema?.style ?? "terang"}
    >
      <section className="min-w-0 pb-10 max-[56rem]:pb-7 [&_h1]:font-[var(--public-heading-font,inherit)] [&_h1]:tracking-[-0.02em] [&_h1]:text-balance [&_h2]:font-[var(--public-heading-font,inherit)] [&_h2]:tracking-[-0.02em] [&_h2]:text-balance [&_h3]:font-[var(--public-heading-font,inherit)] [&_h3]:tracking-[-0.02em] [&_h3]:text-balance [&_[class*='\_\_welcomeCard']]:rounded-[var(--public-radius,15px)] [&_[class*='\_\_welcomeCard']]:shadow-none [&_[class*='\_\_statsCard']]:rounded-[var(--public-radius,15px)] [&_[class*='\_\_statsCard']]:shadow-none [&_[class*='\_\_newsPanel']]:rounded-[var(--public-radius,15px)] [&_[class*='\_\_newsPanel']]:shadow-none [&_[class*='\_\_announcementPanel']]:rounded-[var(--public-radius,15px)] [&_[class*='\_\_announcementPanel']]:shadow-none [&_[class*='\_\_profileCard']]:rounded-[var(--public-radius,15px)] [&_[class*='\_\_profileCard']]:shadow-none [&_[class*='\_\_profileMenu']]:rounded-[var(--public-radius,15px)] [&_[class*='\_\_profileMenu']]:shadow-none [&_[class*='\_\_galleryPanel']]:rounded-[var(--public-radius,15px)] [&_[class*='\_\_galleryPanel']]:shadow-none">
        {props.children}
      </section>
    </div>
  );
}
