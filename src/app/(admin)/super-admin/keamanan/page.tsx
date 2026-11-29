import type { Metadata } from "next";

import { TwoFactorSetup } from "@/app/(admin)/(pengaturan)/pengaturan/pengguna/keamanan/two-factor-setup";
import { PasswordChangeForm } from "@/app/profil/keamanan/password-change-form";
import { Cell, HeaderCell, Row, Table, TableScroll, TBody, THead } from "@/components/ui/table";
import {
  daftarSesiSaya,
  riwayatLoginSaya,
} from "@/features/multi-desa/application/keamanan-platform-use-cases";
import {
  PlatformCard,
  PlatformEmpty,
  PlatformPageHeader,
} from "@/features/multi-desa/presentation/platform-ui";
import { SesiSayaConsole } from "@/features/multi-desa/presentation/sesi-saya-console";
import { getKeamananAkunSaya } from "@/features/pengaturan/pengguna/application/pengguna-use-cases";
import { getSession } from "@/lib/dal";
import { env } from "@/lib/env";

import { pastikanSuperAdmin } from "../guard";
import { cabutSesiSayaAction } from "./actions";

export const metadata: Metadata = {
  title: "Keamanan Akun",
  robots: { index: false, follow: false },
};

const tanggalWaktu = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
});

export default async function SuperAdminKeamananPage({
  searchParams,
}: {
  searchParams: Promise<{ "sesi-dicabut"?: string }>;
}) {
  const user = await pastikanSuperAdmin();
  const [{ account, policy }, sesi, riwayat, session] = await Promise.all([
    getKeamananAkunSaya(user.id, user.villageId),
    daftarSesiSaya(),
    riwayatLoginSaya(),
    getSession(),
  ]);
  const { "sesi-dicabut": sesiDicabut } = await searchParams;
  const sesiSaatIni = (session as { session?: { id?: string } } | null)?.session?.id;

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

      <PlatformCard
        description="Perangkat dan browser yang sedang login sebagai akun Anda. Cabut sesi yang tidak dikenali."
        title="Sesi Aktif Saya"
      >
        {sesiDicabut === "1" ? (
          <p className="form-help" role="status">
            Sesi berhasil dicabut.
          </p>
        ) : null}
        {sesi.length > 0 ? (
          <SesiSayaConsole aksiCabut={cabutSesiSayaAction} sesi={sesi} sesiSaatIni={sesiSaatIni} />
        ) : (
          <PlatformEmpty
            description="Tidak ada sesi aktif selain sesi yang sedang Anda pakai."
            title="Tidak ada sesi lain"
          />
        )}
      </PlatformCard>

      <PlatformCard
        description="Login berhasil dan gagal akun Anda, terbaru lebih dulu."
        title="Riwayat Login"
      >
        {riwayat.length > 0 ? (
          <TableScroll frame>
            <Table>
              <THead>
                <Row>
                  <HeaderCell scope="col">Waktu</HeaderCell>
                  <HeaderCell scope="col">Hasil</HeaderCell>
                  <HeaderCell scope="col">Alamat IP</HeaderCell>
                  <HeaderCell scope="col">Perangkat</HeaderCell>
                </Row>
              </THead>
              <TBody>
                {riwayat.map((item, indeks) => (
                  <Row key={`${item.createdAt.toISOString()}-${indeks}`}>
                    <Cell>{tanggalWaktu.format(new Date(item.createdAt))}</Cell>
                    <Cell>{item.event === "auth.login.success" ? "Berhasil" : "Gagal"}</Cell>
                    <Cell>{item.ipAddress ?? "—"}</Cell>
                    <Cell>{item.userAgent ?? "—"}</Cell>
                  </Row>
                ))}
              </TBody>
            </Table>
          </TableScroll>
        ) : (
          <PlatformEmpty
            description="Belum ada riwayat login yang tercatat untuk akun ini."
            title="Riwayat kosong"
          />
        )}
      </PlatformCard>
    </>
  );
}
