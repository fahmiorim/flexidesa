import type { ReactNode } from "react";

import { TemaRenderer } from "@/themes/renderer";
import type { SurfaceKey } from "@/themes/types";

type PublicThemeSurfaceProps = {
  villageId: number;
  villageName: string | null;
  location: string;
  activePath: string;
  surface: SurfaceKey;
  children: ReactNode;
};

/**
 * Batas render tema untuk halaman publik yang memakai header/footer bersama.
 * Data halaman tetap disiapkan oleh route; paket tema hanya mengatur layout
 * dan komposisi surface yang dipilih.
 */
export function PublicThemeSurface({
  villageId,
  villageName,
  location,
  activePath,
  surface,
  children,
}: PublicThemeSurfaceProps) {
  return (
    <TemaRenderer
      villageId={villageId}
      villageName={villageName}
      location={location}
      activePath={activePath}
      surface={surface}
    >
      {children}
    </TemaRenderer>
  );
}
