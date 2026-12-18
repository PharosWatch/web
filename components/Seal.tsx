/** The mark: the three-tier Pharos (square, octagonal, round) with its flame, ink on a gold tile. */
export function Mark({ size = 40 }: { size?: number; dark?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Pharoswatch mark">
      <rect width="64" height="64" rx="15" fill="#F2A900" />
      <g fill="#111111">
        <path d="M17 54 L20 38 H44 L47 54 Z" />
        <path d="M23 35 L25 23 H39 L41 35 Z" />
        <path d="M27.5 20 L28.6 13 H35.4 L36.5 20 Z" />
        <circle className="flame" cx="32" cy="8.6" r="2.8" />
      </g>
    </svg>
  );
}
