import type { ReactNode } from "react";

export function Field({
  label,
  name,
  defaultValue,
  placeholder,
  type = "text",
  required,
  hint,
  className = "",
}: {
  label: string;
  name: string;
  defaultValue?: string | number;
  placeholder?: string;
  type?: string;
  required?: boolean;
  hint?: string;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mono-label mb-2 block">
        {label}
        {required && <span className="ml-1 text-accent">*</span>}
      </span>
      <input
        type={type}
        name={name}
        defaultValue={defaultValue}
        placeholder={placeholder}
        required={required}
        className="input"
      />
      {hint && <span className="mt-1.5 block text-[11px] text-muted-2">{hint}</span>}
    </label>
  );
}

export function TextArea({
  label,
  name,
  defaultValue,
  placeholder,
  rows = 4,
  required,
  hint,
  mono,
  className = "",
}: {
  label: string;
  name: string;
  defaultValue?: string;
  placeholder?: string;
  rows?: number;
  required?: boolean;
  hint?: string;
  mono?: boolean;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mono-label mb-2 block">
        {label}
        {required && <span className="ml-1 text-accent">*</span>}
      </span>
      <textarea
        name={name}
        defaultValue={defaultValue}
        placeholder={placeholder}
        rows={rows}
        required={required}
        className={`input resize-y ${mono ? "font-mono text-[12.5px] leading-relaxed" : ""}`}
      />
      {hint && <span className="mt-1.5 block text-[11px] text-muted-2">{hint}</span>}
    </label>
  );
}

export function Select({
  label,
  name,
  defaultValue,
  options,
  className = "",
}: {
  label: string;
  name: string;
  defaultValue?: string;
  options: { value: string; label: string }[];
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mono-label mb-2 block">{label}</span>
      <select name={name} defaultValue={defaultValue} className="input appearance-none">
        {options.map((option) => (
          <option key={option.value} value={option.value} className="bg-ink text-white">
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function ImageField({
  label,
  name,
  current,
  hint,
}: {
  label: string;
  name: string;
  current?: string;
  hint?: string;
}) {
  return (
    <div>
      <span className="mono-label mb-2 block">{label}</span>
      {current && (
        <div className="mb-3 flex items-center gap-4 rounded-xl border border-line bg-ink-2 p-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={current} alt="Current" className="h-14 w-20 rounded-lg object-cover" />
          <label className="flex items-center gap-2 text-[12px] text-muted">
            <input type="checkbox" name={`${name}_remove`} className="accent-[#7cf0c0]" />
            Remove
          </label>
        </div>
      )}
      <input
        type="file"
        name={name}
        accept="image/png,image/jpeg,image/webp,image/avif,image/gif"
        className="block w-full cursor-pointer rounded-xl border border-line bg-ink-2 px-3 py-2.5 text-[12.5px] text-muted file:mr-3 file:rounded-full file:border-0 file:bg-white/10 file:px-3 file:py-1.5 file:text-[11.5px] file:text-white"
      />
      {hint && <span className="mt-1.5 block text-[11px] text-muted-2">{hint}</span>}
    </div>
  );
}

export function Toggle({
  label,
  name,
  defaultChecked,
}: {
  label: string;
  name: string;
  defaultChecked?: boolean;
}) {
  return (
    <label className="flex items-center gap-3 rounded-xl border border-line bg-ink-2 px-4 py-3">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="h-4 w-4 accent-[#7cf0c0]"
      />
      <span className="text-[13px] text-white">{label}</span>
    </label>
  );
}

export function FormShell({
  children,
  footer,
}: {
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="space-y-6">
      {children}
      <div className="flex items-center justify-end gap-3 border-t border-line-soft pt-5">{footer}</div>
    </div>
  );
}
