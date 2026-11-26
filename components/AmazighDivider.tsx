interface AmazighDividerProps {
  className?: string;
  align?: "center" | "left";
}

/**
 * Geometric Amazigh lozenge & botanical divider inspired by traditional
 * High Atlas textiles and the Zaki Tours emblem.
 */
export default function AmazighDivider({
  className = "",
  align = "center",
}: AmazighDividerProps) {
  return (
    <div
      className={`flex items-center gap-3 ${
        align === "center" ? "justify-center" : "justify-start"
      } ${className}`}
      aria-hidden="true"
    >
      <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-gold sm:w-16" />
      <svg
        width="44"
        height="14"
        viewBox="0 0 44 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 text-gold"
      >
        <path
          d="M2 7L6 3L10 7L6 11L2 7Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <circle cx="14" cy="7" r="1.2" fill="currentColor" />
        <path
          d="M17 7L22 2L27 7L22 12L17 7Z"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <path
          d="M20 7L22 5L24 7L22 9L20 7Z"
          fill="currentColor"
        />
        <circle cx="30" cy="7" r="1.2" fill="currentColor" />
        <path
          d="M34 7L38 3L42 7L38 11L34 7Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>
      <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-gold sm:w-16" />
    </div>
  );
}
