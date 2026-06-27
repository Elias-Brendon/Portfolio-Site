import * as Icons from "lucide-react";

// Fixed lookup of complete Tailwind class strings — must NOT be built via string
// interpolation, or Tailwind's production-build class scanner will purge them.
const GRADIENTS = [
  "bg-gradient-to-br from-surface to-base",
  "bg-gradient-to-br from-accent/25 to-base",
  "bg-gradient-to-br from-line to-base",
  "bg-gradient-to-br from-accent-glow/25 to-base",
];

function hashLabel(label) {
  let hash = 0;
  for (let i = 0; i < label.length; i++) {
    hash = (hash * 31 + label.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function initials(label) {
  return label
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");
}

export default function PlaceholderImage({ label, icon, className = "" }) {
  const gradient = GRADIENTS[hashLabel(label) % GRADIENTS.length];
  const Icon = icon ? Icons[icon] : null;

  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 text-ink ${gradient} ${className}`}
      role="img"
      aria-label={label}
    >
      {Icon ? <Icon className="h-8 w-8 opacity-80" strokeWidth={1.5} /> : null}
      <span className="font-display text-2xl font-bold tracking-wide opacity-90">{initials(label)}</span>
    </div>
  );
}
