import Link from "next/link";

/** Logo: satu bulatan LJK yang sudah terisi pensil, plus nama brand. */
export function BrandMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <ellipse cx="16" cy="16" rx="13" ry="10" fill="none" stroke="#c7365f" strokeWidth="2.5" />
      <ellipse cx="16" cy="16" rx="8.5" ry="6" fill="#24262b" />
    </svg>
  );
}

export function Brand({ href = "/" }: { href?: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-md text-lg font-extrabold tracking-tight text-graphite"
    >
      <BrandMark />
      BelajarPas
    </Link>
  );
}
