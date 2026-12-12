type FlagProps = {
  code: string;
  className?: string;
};

/**
 * Minimal inline SVG flags (no emoji: Windows does not render country-flag
 * emoji, it shows the two-letter code instead).
 */
export function Flag({ code, className }: FlagProps) {
  const common = {
    viewBox: "0 0 24 16",
    className,
    "aria-hidden": true as const,
    focusable: "false" as const,
    preserveAspectRatio: "none" as const,
  };

  switch (code) {
    case "es":
      return (
        <svg {...common}>
          <rect width="24" height="16" fill="#AA151B" />
          <rect y="4" width="24" height="8" fill="#F1BF00" />
        </svg>
      );
    case "fr":
      return (
        <svg {...common}>
          <rect width="8" height="16" fill="#0055A4" />
          <rect x="8" width="8" height="16" fill="#ffffff" />
          <rect x="16" width="8" height="16" fill="#EF4135" />
        </svg>
      );
    case "de":
      return (
        <svg {...common}>
          <rect width="24" height="5.33" fill="#000000" />
          <rect y="5.33" width="24" height="5.33" fill="#DD0000" />
          <rect y="10.66" width="24" height="5.34" fill="#FFCE00" />
        </svg>
      );
    case "en":
      return (
        <svg {...common}>
          <rect width="24" height="16" fill="#012169" />
          <path d="M0 0l24 16M24 0L0 16" stroke="#ffffff" strokeWidth="3.4" />
          <path d="M0 0l24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.8" />
          <path d="M12 0v16M0 8h24" stroke="#ffffff" strokeWidth="5.6" />
          <path d="M12 0v16M0 8h24" stroke="#C8102E" strokeWidth="3.4" />
        </svg>
      );
    default:
      return null;
  }
}
