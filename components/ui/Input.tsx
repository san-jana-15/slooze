import clsx from "clsx";
import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className, id, ...props }: InputProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-[12px] font-medium text-[var(--text-secondary)] tracking-wide">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={clsx(
          "input-glow w-full px-3.5 py-2.5 bg-[var(--bg-tertiary)] border border-[var(--border-2)] rounded-xl text-[14px] text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-all duration-150",
          error && "border-[var(--red-border)] bg-[var(--red-bg)]",
          className
        )}
        {...props}
      />
      {error && <span className="text-[11px] text-[var(--red)]">{error}</span>}
    </div>
  );
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export function Select({ label, error, options, className, id, ...props }: SelectProps) {
  const selectId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={selectId} className="text-[12px] font-medium text-[var(--text-secondary)] tracking-wide">
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={clsx(
          "input-glow w-full px-3.5 py-2.5 bg-[var(--bg-tertiary)] border border-[var(--border-2)] rounded-xl text-[14px] text-[var(--text-primary)] transition-all duration-150 cursor-pointer",
          className
        )}
        {...props}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {error && <span className="text-[11px] text-[var(--red)]">{error}</span>}
    </div>
  );
}
