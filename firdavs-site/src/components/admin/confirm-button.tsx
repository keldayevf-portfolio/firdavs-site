"use client";

export function ConfirmButton({ label, message }: { label: string; message: string }) {
  return (
    <button
      type="submit"
      onClick={(event) => {
        if (!window.confirm(message)) event.preventDefault();
      }}
      className="btn h-8 border-red-400/20 px-3 text-[11.5px] text-red-300 hover:border-red-400/40 hover:bg-red-400/5"
    >
      {label}
    </button>
  );
}
