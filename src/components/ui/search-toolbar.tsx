import type { ReactNode } from "react";

import { Button } from "./button";
import { ButtonLink } from "./button-link";
import { FormField } from "./form-field";

interface FilterOpsi {
  name: string;
  label: string;
  options: readonly { value: string; label: string }[];
  defaultValue?: string;
  ariaLabel?: string;
}

export function SearchToolbar({
  action,
  search,
  filters = [],
  submitLabel = "Terapkan",
  resetHref,
  children,
}: {
  action: string;
  search?: { name: string; label: string; placeholder?: string; defaultValue?: string; maxLength?: number };
  filters?: readonly FilterOpsi[];
  submitLabel?: string;
  resetHref?: string;
  children?: ReactNode;
}) {
  return (
    <form action={action} className="mb-5 flex flex-col gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:flex-wrap sm:items-end" method="get" role="search">
      {search ? (
        <FormField
          containerClassName="min-w-0 flex-1 sm:min-w-64"
          defaultValue={search.defaultValue}
          id={search.name}
          label={search.label}
          maxLength={search.maxLength}
          name={search.name}
          placeholder={search.placeholder}
          type="search"
        />
      ) : null}
      {filters.map((filter) => (
        <FormField
          containerClassName="min-w-0 sm:min-w-44"
          defaultValue={filter.defaultValue}
          id={filter.name}
          key={filter.name}
          kind="select"
          label={filter.label}
          name={filter.name}
          options={filter.options}
        />
      ))}
      {children}
      <div className="flex flex-wrap items-center gap-2">
        <Button type="submit" variant="primary">{submitLabel}</Button>
        {resetHref ? <ButtonLink href={resetHref} variant="secondary">Bersihkan</ButtonLink> : null}
      </div>
    </form>
  );
}
