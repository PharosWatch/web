export function Donut({ slices, size = 170, centre }: { slices: { label: string; n: number; color: string }[]; size?: number; centre: string }) {
  const total = slices.reduce((a, s) => a + s.n, 0) || 1;
  const r = 38;
  const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={slices.map((s) => `${s.n} ${s.label}`).join(", ")}>
      <circle cx="50" cy="50" r={r} fill="none" stroke="#e2ddd0" strokeWidth="14" />
      {slices.filter((s) => s.n > 0).map((s) => {
        const len = (s.n / total) * c;
        const el = (
          <circle key={s.label} cx="50" cy="50" r={r} fill="none" stroke={s.color} strokeWidth="14"
            strokeDasharray={`${len} ${c - len}`} strokeDashoffset={-offset} transform="rotate(-90 50 50)" />
        );
        offset += len;
        return el;
      })}
      <text x="50" y="55" textAnchor="middle" fontSize="20" fontFamily="Georgia, serif" fill="#111">{centre}</text>
    </svg>
  );
}
