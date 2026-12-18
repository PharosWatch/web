import { formatHeight, type Endpoint } from "../lib/status.ts";

/** Scrolling strip of every server with its current height. Decorative, hidden from screen readers. */
export function Ticker({ endpoints }: { endpoints: Endpoint[] }) {
  const items = endpoints.filter((e) => e.block_height !== null);
  if (items.length === 0) return null;
  const row = items.map((e) => `${e.name} · ${formatHeight(e.block_height)}`);
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">{[...row, ...row].map((t, i) => <span key={i}>{t}</span>)}</div>
    </div>
  );
}
