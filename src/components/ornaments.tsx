/** Islamic geometric ornaments used across the site (template's star motif). */

export function StarPattern({ className = "", id = "star-pattern" }: { className?: string; id?: string }) {
  return (
    <svg className={className} aria-hidden="true" width="100%" height="100%">
      <defs>
        <pattern id={id} width="72" height="72" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <rect x="18" y="18" width="36" height="36" />
            <rect x="18" y="18" width="36" height="36" transform="rotate(45 36 36)" />
            <circle cx="36" cy="36" r="8" />
            <path d="M0 0 L18 18 M72 0 L54 18 M0 72 L18 54 M72 72 L54 54" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

export function EightPointStar({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <g fill="currentColor">
        <rect x="41" y="41" width="118" height="118" />
        <rect x="41" y="41" width="118" height="118" transform="rotate(45 100 100)" />
      </g>
    </svg>
  );
}

export function GoldDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 text-gold-500 ${className}`} aria-hidden="true">
      <span className="h-px w-10 bg-current opacity-60" />
      <svg width="12" height="12" viewBox="0 0 12 12">
        <path d="M6 0 L7.5 4.5 L12 6 L7.5 7.5 L6 12 L4.5 7.5 L0 6 L4.5 4.5 Z" fill="currentColor" />
      </svg>
      <span className="h-px w-10 bg-current opacity-60" />
    </div>
  );
}
