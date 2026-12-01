import type { ReactNode } from "react";

import { verifySession } from "@/lib/dal";

import { pastikanSuperAdmin } from "./guard";
import { SuperAdminShell } from "./super-admin-shell";

export default async function SuperAdminLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  await pastikanSuperAdmin();
  const user = await verifySession("/masuk-admin");

  return <SuperAdminShell name={user.name}>{children}</SuperAdminShell>;
}
