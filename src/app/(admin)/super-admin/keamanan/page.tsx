import type { Metadata } from "next";

import { TwoFactorSetup } from "@/app/(admin)/(pengaturan)/pengaturan/pengguna/keamanan/two-factor-setup";
import { PasswordChangeForm } from "@/app/profil/keamanan/password-change-form";
import { PlatformCard, PlatformPageHeader } from "@/features/multi-desa/presentation/platform-ui";
import { getKeamananAkunSaya } from "@/features/pengaturan/pengguna/application/pengguna-use-cases";
import { env } from "@/lib/env";

import { pastikanSuperAdmin } from "../guard";

export const metadata: Metadata = {
  title: "Keamanan Akun",
  robots: { index: false, follow: false },
};

export default async function SuperAdminKeamananPage() {
  const user = await pastikanSuperAdmin();
  const { account, policy } = await getKeamananAkunSaya(user.id, user.villageId);

  return (
    <>
      <PlatformPageHeader path="/super-admin/keamanan" />

      <PlatformCard
        description="Ubah password akun platform Anda. Sesi lain akan dicabut setelah password berubah."
        title="Ubah Password Akun"
      >
        {/* Akun platform tidak terikat desa, jadi kebijakan password desa
            tidak berlaku; form memakai nilai default yang sama dengan
            halaman keamanan profil (min. 8 karakter). Backend better-auth
            tetap memverifikasi password saat ini sebelum mengganti. */}
        <PasswordChangeForm
          expired={user.passwordExpired}
          minLength={policy?.passwordMinLength ?? 8}
          requireUppercase={policy?.requireUppercase ?? true}
          requireLowercase={policy?.requireLowercase ?? true}
          requireNumber={policy?.requireNumber ?? true}
          requireSymbol={policy?.requireSymbol ?? false}
          reuseCount={policy?.passwordReuseCount ?? 3}
        />
      </PlatformCard>

      <PlatformCard
        description="Tambahkan lapisan perlindungan kedua untuk akun platform Anda."
        title="Autentikasi Dua Faktor"
      >
        <TwoFactorSetup
          required={false}
          enabled={account?.twoFactorEnabled ?? false}
          hasEmail={Boolean(account?.email)}
          hasVerifiedEmail={account?.emailVerified ?? false}
          canEmailOtp={Boolean(env.RESEND_API_KEY && env.RESEND_FROM)}
        />
      </PlatformCard>
    </>
  );
}
