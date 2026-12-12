import { fungsiUtama } from "./bagian-pemerintahan";

export function TugasFungsiSection() {
  return (
    <section
      className="mt-[13px] rounded-(--public-radius) border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-(--public-surface) p-[14px_15px] shadow-[0_5px_16px_rgb(0_0_0/0.06)] max-[640px]:p-[11px]"
      id="tugas"
    >
      <div className="mb-[13px] flex items-center justify-between gap-3 max-[640px]:items-start">
        <div>
          <h2 className="m-0 flex items-center gap-[10px] font-(--public-heading-font) text-[19px] font-black tracking-[-0.035em] max-[640px]:text-[15px]">
            <span className="text-[25px] leading-none text-(--public-primary) max-[640px]:text-[21px]">
              ▤
            </span>{" "}
            Tugas &amp; Fungsi Pemerintahan Desa
          </h2>
          <p className="ml-9 mt-[3px] text-[11px] text-[color-mix(in_srgb,var(--public-text)_72%,transparent)] max-[640px]:text-[12px]">
            Gambaran fungsi utama unsur pemerintahan desa.
          </p>
        </div>
      </div>
      <div className="pmr-tugas grid grid-cols-[repeat(5,minmax(0,1fr))] gap-[10px] max-[900px]:grid-cols-[repeat(3,minmax(0,1fr))] max-[640px]:grid-cols-[repeat(2,minmax(0,1fr))] max-[640px]:gap-[7px]">
        {fungsiUtama.map((item) => (
          <article
            className="pmr-fungsi min-h-[125px] rounded-[11px] border border-[color-mix(in_srgb,var(--public-primary)_20%,transparent)] bg-(--public-surface) p-[11px] shadow-[0_3px_7px_rgb(0_0_0/0.04)] max-[640px]:min-h-[120px] max-[640px]:p-[9px]"
            key={item.title}
          >
            <span className={item.iconClass}>{item.icon}</span>
            <h3 className="mb-[3px] mt-[6px] text-[12px] font-black">{item.title}</h3>
            <p className="m-0 text-[10px] leading-[1.4] text-[color-mix(in_srgb,var(--public-text)_75%,transparent)] max-[640px]:text-[12px]">
              {item.text}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
