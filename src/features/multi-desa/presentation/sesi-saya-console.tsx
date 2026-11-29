import { Button } from "@/components/ui/button";
import { Cell, HeaderCell, Row, Table, TableScroll, TBody, THead } from "@/components/ui/table";

import type { SesiSayaRow } from "../infrastructure/keamanan-platform-repository";

const tanggalWaktu = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
});

/**
 * Tabel sesi aktif akun platform yang sedang login.
 *
 * Berada di presentation layer (bukan di route super-admin) agar form cabut
 * sesi memakai input tersembunyi tanpa melanggar guard UI admin.
 */
export function SesiSayaConsole({
  sesi,
  sesiSaatIni,
  aksiCabut,
}: {
  sesi: SesiSayaRow[];
  sesiSaatIni?: string;
  aksiCabut: (formData: FormData) => void;
}) {
  return (
    <TableScroll frame>
      <Table>
        <THead>
          <Row>
            <HeaderCell scope="col">Dibuat</HeaderCell>
            <HeaderCell scope="col">Berakhir</HeaderCell>
            <HeaderCell scope="col">Alamat IP</HeaderCell>
            <HeaderCell scope="col">Perangkat</HeaderCell>
            <HeaderCell scope="col">Aksi</HeaderCell>
          </Row>
        </THead>
        <TBody>
          {sesi.map((item) => {
            const saatIni = item.id === sesiSaatIni;
            return (
              <Row key={item.id}>
                <Cell>{tanggalWaktu.format(new Date(item.createdAt))}</Cell>
                <Cell>{tanggalWaktu.format(new Date(item.expiresAt))}</Cell>
                <Cell>{item.ipAddress ?? "—"}</Cell>
                <Cell>{item.userAgent ?? "—"}</Cell>
                <Cell>
                  {saatIni ? (
                    "Sesi ini"
                  ) : (
                    <form action={aksiCabut}>
                      <input type="hidden" name="sessionId" value={item.id} />
                      <Button type="submit" variant="secondary">
                        Cabut
                      </Button>
                    </form>
                  )}
                </Cell>
              </Row>
            );
          })}
        </TBody>
      </Table>
    </TableScroll>
  );
}
