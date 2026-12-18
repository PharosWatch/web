import { BRAND, gh } from "../lib/brand";
import { Logo } from "./Logo";
import { Pixel } from "./Pixel";

export function Join() {
  return (
    <section id="join" className="join">
      <div className="grid-lines" aria-hidden />
      <div className="wrap join-in">
        <p className="eyebrow">Get involved</p>
        <h2 className="join-title">Run a server? <em className="serif-i">Tell us what we got wrong.</em></h2>
        <p className="join-lede">Operators, wallet developers and users are all welcome. Corrections are fixed in the open, and removal requests are honoured without a reason.</p>
        <div className="hero-cta">
          <a className="btn" href={gh(".github/issues")}>Open an issue</a>
          <a className="btn btn-ghost" href={gh()}>Read the code</a>
        </div>
        <Pixel name="scene" size={80} className="scene-img" alt="A pixel sentry guarding a row of servers" />
      </div>
    </section>
  );
}

const COLS: { h: string; links: [string, string][] }[] = [
  { h: "Project", links: [["Live status", "/#status"], ["What we check", "/#checks"], ["First findings", "/#findings"], ["Roadmap", "/#roadmap"], ["FAQ", "/#faq"], ["How it works", "/about"]] },
  { h: "Open source", links: [["monitor", gh("monitor")], ["conformance", gh("conformance")], ["web", gh("web")], ["deploy", gh("deploy")], ["Organisation", gh()]] },
  { h: "Policies", links: [["Security policy", gh(".github/blob/main/SECURITY.md")], ["Code of conduct", gh(".github/blob/main/CODE_OF_CONDUCT.md")], ["Contributing", gh(".github/blob/main/CONTRIBUTING.md")], ["Dispute a result", gh(".github/issues/new/choose")], ["Request removal", gh(".github/issues/new/choose")]] },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-glow" aria-hidden />
      <div className="wrap footer-top">
        <div>
          <Logo onDark size={56} />
          <p className="footer-tag">{BRAND.tagline}</p>
          <a className="footer-gh" href={gh()}>View on GitHub <span aria-hidden>↗</span></a>
          <p className="footer-tag small">An independent open-source project. Early build: the checks run on a sample of public servers and continuous data collection is only starting.</p>
        </div>
        {COLS.map((c) => (
          <nav key={c.h} aria-label={c.h}>
            <h3>{c.h}</h3>
            <ul>{c.links.map(([l, h]) => <li key={l}><a href={h}>{l}<span aria-hidden>→</span></a></li>)}</ul>
          </nav>
        ))}
      </div>
      <div className="wrap legal">
        <p><b>Not affiliated.</b> {BRAND.name} is independent. It is not affiliated with, endorsed by or sponsored by the Zcash Foundation, Electric Coin Company, Shielded Labs, Zcash Community Grants or any server operator listed. Zcash is a trademark of its respective owners and is used here only to describe what the servers serve.</p>
        <p><b>No advice, no guarantee.</b> Nothing on this site is financial, investment, legal or tax advice. Results come from automated checks made from one location and may be wrong, delayed or incomplete. A server marked working can still fail, and one marked down may have recovered. Do not rely on this site alone to decide where to send funds.</p>
        <p><b>Read-only.</b> The checks only read public information from servers. They never send transactions, and they never write to a server. Servers are probed at a gentle rate; operators can ask for removal at any time.</p>
        <p><b>Privacy.</b> This site sets no cookies, runs no analytics and loads no third-party scripts, fonts or trackers. It does not collect personal data.</p>
        <p><b>Licence.</b> Source code is released under the MIT licence. The name, logo and colours are working placeholders and not an official Zcash asset.</p>
      </div>
      <div className="footer-word" aria-hidden>{BRAND.first}<em>{BRAND.second}</em></div>
      <div className="footer-bar"><span>© {BRAND.year} {BRAND.name} contributors · MIT licensed · Built in the open</span><a href="#top" className="to-top">Back to top ↑</a></div>
    </footer>
  );
}
