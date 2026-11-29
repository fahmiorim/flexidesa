import "server-only";

import { and, desc, eq, gt, inArray } from "drizzle-orm";

import { db } from "@/db";
import { auditLogs, sessions } from "@/db/schema";
import { AUDIT_EVENTS } from "@/features/pengaturan/audit/domain/audit";

export interface SesiSayaRow {
  id: string;
  createdAt: Date;
  expiresAt: Date;
  ipAddress: string | null;
  userAgent: string | null;
}

export interface RiwayatLoginRow {
  event: string;
  ipAddress: string | null;
  userAgent: string | null;
  createdAt: Date;
}

/** Sesi aktif milik satu pengguna, terbaru lebih dulu. */
export async function daftarSesiPengguna(userId: string): Promise<SesiSayaRow[]> {
  return db
    .select({
      id: sessions.id,
      createdAt: sessions.createdAt,
      expiresAt: sessions.expiresAt,
      ipAddress: sessions.ipAddress,
      userAgent: sessions.userAgent,
    })
    .from(sessions)
    .where(and(eq(sessions.userId, userId), gt(sessions.expiresAt, new Date())))
    .orderBy(desc(sessions.createdAt));
}

/** Cabut satu sesi milik pengguna; mengembalikan jumlah baris yang terhapus. */
export async function cabutSesiPengguna(userId: string, sessionId: string): Promise<number> {
  const hasil = await db
    .delete(sessions)
    .where(and(eq(sessions.id, sessionId), eq(sessions.userId, userId)));
  return hasil[0].affectedRows;
}

/** Riwayat login berhasil/gagal satu pengguna, terbaru lebih dulu. */
export async function daftarRiwayatLogin(userId: string): Promise<RiwayatLoginRow[]> {
  return db
    .select({
      event: auditLogs.event,
      ipAddress: auditLogs.ipAddress,
      userAgent: auditLogs.userAgent,
      createdAt: auditLogs.createdAt,
    })
    .from(auditLogs)
    .where(
      and(
        eq(auditLogs.actorId, userId),
        inArray(auditLogs.event, [AUDIT_EVENTS.loginSuccess, AUDIT_EVENTS.loginFailure]),
      ),
    )
    .orderBy(desc(auditLogs.createdAt))
    .limit(20);
}
