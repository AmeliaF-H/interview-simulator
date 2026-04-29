import * as React from "react";

/**
 * A minimal editorial monogram: a hairline circle bisected by a vertical rule
 * and crowned with a small dot — reminiscent of a printer's quoin mark.
 * Intentionally typographic, not illustrative.
 */
export function Wordmark({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <circle cx="12" cy="13" r="7" />
      <line x1="12" y1="6" x2="12" y2="20" />
      <circle cx="12" cy="3.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}
