import type { ReactNode } from "react";

import { pastikanSuperAdmin } from "./guard";
import { SuperAdminShell } from "./super-admin-shell";

export default async function SuperAdminLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const user = await pastikanSuperAdmin();

  return <SuperAdminShell name={user.name}>{children}</SuperAdminShell>;
}
