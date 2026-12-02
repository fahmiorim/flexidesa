"use client";

import { useEffect, useState, type FormEvent } from "react";

type Comment = { id: number; namaPenulis: string; isi: string; createdAt: string };
type Props = { slug: string; enabled: boolean };

function dateLabel(value: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export function KomentarBerita({ slug, enabled }: Props) {
  const [items, setItems] = useState<Comment[]>([]);
  const [total, setTotal] = useState(0);
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [isi, setIsi] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const endpoint = `/api/publik/berita/${encodeURIComponent(slug)}/komentar`;

  useEffect(() => {
    let active = true;
    fetch(endpoint, { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Komentar belum dapat dimuat.");
        return response.json();
      })
      .then((data) => {
        if (!active) return;
        setItems(data.daftar ?? []);
        setTotal(data.total ?? 0);
      })
      .catch(() => {
        if (active) setMessage("Daftar komentar belum dapat dimuat.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [endpoint]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setSending(true);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nama, email, isi }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Komentar gagal dikirim.");
      setMessage("Komentar berhasil dikirim dan langsung ditampilkan.");
      setNama("");
      setEmail("");
      setIsi("");
      const refreshed = await fetch(endpoint, { cache: "no-store" });
      if (refreshed.ok) {
        const latest = await refreshed.json();
        setItems(latest.daftar ?? []);
        setTotal(latest.total ?? 0);
      }
    } catch (cause) {
      setMessage(cause instanceof Error ? cause.message : "Komentar gagal dikirim.");
    } finally {
      setSending(false);
    }
  }

  if (!enabled)
    return (
      <section className="min-w-0 rounded-[15px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) px-[18px] py-4 shadow-[0_4px_15px_color-mix(in_srgb,var(--public-text)_5%,transparent)] max-[620px]:rounded-xl max-[620px]:p-3">
        <h2 className="m-0 mb-2.5 flex items-center gap-2 text-[15px] font-black text-(--public-text)">
          ▢　Komentar
        </h2>
        <p className="m-0 mb-[9px] text-[11px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
          Komentar untuk berita ini dinonaktifkan oleh pengelola desa.
        </p>
      </section>
    );

  return (
    <section className="min-w-0 rounded-[15px] border border-[color-mix(in_srgb,var(--public-text)_15%,transparent)] bg-(--public-surface) px-[18px] py-4 shadow-[0_4px_15px_color-mix(in_srgb,var(--public-text)_5%,transparent)] max-[620px]:rounded-xl max-[620px]:p-3">
      <h2 className="m-0 mb-2.5 flex items-center gap-2 text-[15px] font-black text-(--public-text)">
        ▢　Tinggalkan Komentar
      </h2>
      <form className="grid gap-[9px]" onSubmit={submit}>
        <label className="relative grid gap-[5px]">
          <span className="text-[10px] font-extrabold text-(--public-text)">Komentar</span>
          <textarea
            value={isi}
            onChange={(event) => setIsi(event.target.value)}
            placeholder="Tulis komentar Anda..."
            maxLength={500}
            minLength={5}
            required
            rows={3}
            className="min-h-[80px] w-full resize-y rounded-lg border border-[color-mix(in_srgb,var(--public-text)_25%,transparent)] bg-(--public-surface) p-[11px] text-[11px] text-(--public-text) outline-none focus:border-(--public-primary) focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--public-primary)_10%,transparent)]"
          />
          <small className="absolute right-2.5 bottom-2 text-[9px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
            {isi.length}/500
          </small>
        </label>
        <div className="grid grid-cols-[1fr_1fr_auto] items-end gap-[9px] max-[620px]:grid-cols-1">
          <label className="grid min-w-0 gap-[5px]">
            <span className="text-[10px] font-extrabold text-(--public-text)">Nama Lengkap</span>
            <input
              value={nama}
              onChange={(event) => setNama(event.target.value)}
              placeholder="Nama Lengkap"
              minLength={2}
              maxLength={100}
              required
              className="h-[37px] w-full min-w-0 rounded-lg border border-[color-mix(in_srgb,var(--public-text)_25%,transparent)] bg-(--public-surface) px-2.5 text-[10px] text-(--public-text) outline-none focus:border-(--public-primary) focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--public-primary)_10%,transparent)]"
            />
          </label>
          <label className="grid min-w-0 gap-[5px]">
            <span className="text-[10px] font-extrabold text-(--public-text)">
              Email (opsional)
            </span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Email (opsional)"
              maxLength={150}
              className="h-[37px] w-full min-w-0 rounded-lg border border-[color-mix(in_srgb,var(--public-text)_25%,transparent)] bg-(--public-surface) px-2.5 text-[10px] text-(--public-text) outline-none focus:border-(--public-primary) focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--public-primary)_10%,transparent)]"
            />
          </label>
          <button
            type="submit"
            disabled={sending}
            className="h-[37px] cursor-pointer whitespace-nowrap rounded-lg bg-(--public-primary) px-[13px] text-[10px] font-black text-white disabled:cursor-wait disabled:opacity-60 max-[620px]:w-full"
          >
            {sending ? "Mengirim..." : "➤　Kirim Komentar"}
          </button>
        </div>
        {message ? (
          <p
            className="m-0 rounded-[7px] bg-[color-mix(in_srgb,var(--public-primary)_12%,transparent)] px-2.5 py-2 text-[10px] text-(--public-primary)"
            role="status"
          >
            {message}
          </p>
        ) : null}
      </form>
      <div className="mt-[15px] flex justify-between gap-2 border-t border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] pt-[11px] text-[11px] text-(--public-text)">
        <strong>Komentar warga</strong>
        <span className="text-[10px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
          {total} komentar
        </span>
      </div>
      {loading ? (
        <p className="m-0 rounded-[9px] border border-dashed border-[color-mix(in_srgb,var(--public-text)_20%,transparent)] px-3 py-[22px] text-center text-[11px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
          Memuat komentar…
        </p>
      ) : items.length ? (
        <div className="mt-2.5 grid gap-2.5">
          {items.map((item) => (
            <article
              key={item.id}
              className="flex gap-[9px] rounded-[9px] border border-[color-mix(in_srgb,var(--public-text)_12%,transparent)] bg-(--public-surface) p-[9px]"
            >
              <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--public-primary)_14%,transparent)] text-[13px] font-black text-(--public-primary)">
                {item.namaPenulis.slice(0, 1).toUpperCase()}
              </span>
              <div className="grid min-w-0 flex-1 grid-cols-[1fr_auto] gap-[3px] max-[620px]:grid-cols-1">
                <strong className="text-[10px] text-(--public-text)">{item.namaPenulis}</strong>
                <time className="text-[9px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)] max-[620px]:row-2">
                  {dateLabel(item.createdAt)}
                </time>
                <p className="col-span-full m-0 mt-[3px] text-[11px] leading-[1.45] text-[color-mix(in_srgb,var(--public-text)_85%,transparent)] [overflow-wrap:anywhere]">
                  {item.isi}
                </p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="m-0 rounded-[9px] border border-dashed border-[color-mix(in_srgb,var(--public-text)_20%,transparent)] px-3 py-[22px] text-center text-[11px] text-[color-mix(in_srgb,var(--public-text)_65%,transparent)]">
          Belum ada komentar. Jadilah yang pertama memberikan komentar.
        </p>
      )}
    </section>
  );
}
