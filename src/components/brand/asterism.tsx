import * as React from "react";

/**
 * Editorial asterism — three small dots in a triangle, a typographic ornament
 * historically used as a section break. Used here to punctuate the hero and
 * separate sections without resorting to illustration.
 */
export function Asterism({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 12"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <circle cx="6" cy="9" r="1.1" />
      <circle cx="12" cy="3" r="1.1" />
      <circle cx="18" cy="9" r="1.1" />
    </svg>
  );
}

/**
 * A long hairline rule with a small notch at the center — a printer's flourish.
 * Used to separate sections without a heavy border.
 */
export function HairlineRule({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 200 8"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.75"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <line x1="0" y1="4" x2="92" y2="4" />
      <circle cx="100" cy="4" r="1.5" fill="currentColor" stroke="none" />
      <line x1="108" y1="4" x2="200" y2="4" />
    </svg>
  );
}

/**
 * Editorial issue plate — a thin square frame holding a number, in the spirit
 * of magazine masthead numerals. Used as a feature-card marker.
 */
export function IssueNumeral({
  n,
  className,
  ...props
}: { n: string | number } & React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.75"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <rect x="1" y="1" width="34" height="34" />
      <text
        x="18"
        y="23"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="13"
        fontWeight="500"
        fill="currentColor"
        stroke="none"
        letterSpacing="0.05em"
      >
        {String(n).padStart(2, "0")}
      </text>
    </svg>
  );
}
