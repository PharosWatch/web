import { FAQ } from "../lib/content";

export function Faq() {
  return (
    <div className="faq">
      {FAQ.map(([q, a], i) => (
        <details key={q} open={i === 0}>
          <summary>
            <span className="mono">{String(i + 1).padStart(2, "0")}</span>
            <span className="q">{q}</span>
            <span className="plus"><span>+</span></span>
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
