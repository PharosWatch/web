import { Reveal } from "./Reveal";

export function Section({ id, n, label, title, intro, children, tone = "paper" }: {
  id: string; n: string; label: string; title: React.ReactNode; intro?: string; children: React.ReactNode; tone?: "paper" | "tint" | "ink";
}) {
  return (
    <section id={id} className={`section tone-${tone}`}>
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">{n} — {label}</p>
          <div>
            <h2 className="display">{title}</h2>
            {intro && <p className="intro">{intro}</p>}
          </div>
        </Reveal>
        <div className="section-body">{children}</div>
      </div>
    </section>
  );
}
