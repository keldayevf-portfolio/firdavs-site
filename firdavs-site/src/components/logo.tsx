export function Logo({ size = 34, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="11" fill="#0E1116" />
      <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="11" stroke="rgba(255,255,255,0.14)" />
      <rect x="1.6" y="1.6" width="36.8" height="36.8" rx="10.2" stroke="rgba(124,240,192,0.16)" />
      <path
        d="M12.5 12V28M12.5 12H21M12.5 20H18.5"
        stroke="#F5F7F8"
        strokeWidth="2.1"
        strokeLinecap="square"
      />
      <path
        d="M24 12V28M24 12H28.5C31.5 12 33.5 15.5 33.5 20C33.5 24.5 31.5 28 28.5 28H24"
        stroke="#7CF0C0"
        strokeWidth="2.1"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`text-[15px] font-semibold tracking-tight ${className}`}>
      Firdavs<span className="text-accent">.dev</span>
    </span>
  );
}
