import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

interface FieldBase {
  label: string;
  error?: string;
  helpText?: string;
  className?: string;
  containerClassName?: string;
  children?: ReactNode;
}

type FormFieldProps = FieldBase &
  (
    | (InputHTMLAttributes<HTMLInputElement> & {
        kind?: "input" | "file" | "checkbox";
        options?: never;
        rows?: never;
      })
    | (SelectHTMLAttributes<HTMLSelectElement> & {
        kind: "select";
        options: readonly { value: string; label: string; disabled?: boolean }[];
        rows?: never;
      })
    | (TextareaHTMLAttributes<HTMLTextAreaElement> & {
        kind: "textarea";
        options?: never;
        rows?: number;
      })
  );

const controlClass =
  "block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 aria-[invalid=true]:border-red-400 aria-[invalid=true]:focus:ring-red-100";

export function FieldShell({
  label,
  error,
  helpText,
  id,
  className = "",
  children,
}: {
  label: string;
  error?: string;
  helpText?: string;
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  const errorId = error && id ? `${id}-error` : undefined;
  const helpId = helpText && id ? `${id}-help` : undefined;
  return (
    <div className={`grid gap-1.5 ${className}`}>
      <label className="text-sm font-medium text-slate-700" htmlFor={id}>
        {label}
      </label>
      {children}
      {helpText ? (
        <span className="text-xs text-slate-500" id={helpId}>
          {helpText}
        </span>
      ) : null}
      {error ? (
        <span className="text-xs font-medium text-red-600" id={errorId} role="alert">
          {error}
        </span>
      ) : null}
    </div>
  );
}

export function FormField(props: FormFieldProps) {
  const {
    label,
    error,
    helpText,
    kind = "input",
    id,
    name,
    className = "",
    containerClassName = "",
    options,
    ...rest
  } = props;
  const inputId = id ?? name;

  if (kind === "checkbox") {
    return (
      <div className={`grid gap-1.5 ${containerClassName}`}>
        <label className="flex items-start gap-2 text-sm text-slate-700" htmlFor={inputId}>
          <input
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            id={inputId}
            name={name}
            type="checkbox"
            {...(rest as InputHTMLAttributes<HTMLInputElement>)}
          />
          <span className="font-medium">{label}</span>
        </label>
        {helpText ? <span className="text-xs text-slate-500">{helpText}</span> : null}
        {error ? (
          <span className="text-xs font-medium text-red-600" role="alert">
            {error}
          </span>
        ) : null}
      </div>
    );
  }

  const describedBy = [
    helpText && inputId ? `${inputId}-help` : undefined,
    error && inputId ? `${inputId}-error` : undefined,
  ]
    .filter(Boolean)
    .join(" ");

  const shared = {
    id: inputId,
    name,
    className: `${controlClass} ${className}`,
    "aria-invalid": Boolean(error) || undefined,
    "aria-describedby": describedBy || undefined,
  };

  return (
    <FieldShell
      label={label}
      error={error}
      helpText={helpText}
      id={inputId}
      className={containerClassName}
    >
      {kind === "select" ? (
        <select {...shared} {...(rest as SelectHTMLAttributes<HTMLSelectElement>)}>
          {(options ?? []).map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
              className="bg-white text-slate-900"
            >
              {option.label}
            </option>
          ))}
        </select>
      ) : kind === "textarea" ? (
        <textarea {...shared} {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)} />
      ) : (
        <input
          {...shared}
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
          type={
            kind === "file"
              ? "file"
              : ((rest as InputHTMLAttributes<HTMLInputElement>).type ?? "text")
          }
        />
      )}
    </FieldShell>
  );
}
