import { BRAND } from "../lib/brand";
import { formatHeight, healthOf, sortEndpoints, type Status } from "../lib/status.ts";
import { Donut } from "./Donut";
import { Nav } from "./Nav";

export function Hero({ status }: { status: Status | null }) {
  const s = status?.summary;
  const flagged = s ? s.down + s.old_branch : 0;
  const stats: [string, string][] = [
    [s ? String(s.total) : "—", "Public servers watched"],
    [s ? String(s.up) : "—", "Working right now"],
    [s ? String(flagged) : "—", "Need attention"],
    ["10", "Correctness checks per server"],
  ];
  const list = status ? sortEndpoints(status.endpoints).slice(0, 6) : [];
  return (
    <section className="hero" id="top">
      <div className="grid-lines" aria-hidden />
      <Nav />
      <div className="wrap hero-grid">
        <div>
          <p className="eyebrow rise">Zcash light-wallet servers · read-only · early build</p>
          <h1 className="hero-title" aria-label="Is your wallet's server actually working?">
            {["Is", "your", "wallet's", "server", "actually", "working?"].map((w, i) => (
              <span key={w} className="w" style={{ animationDelay: `${0.12 + i * 0.09}s` }} aria-hidden>
                {w === "actually" ? <em className="serif-i">{w}</em> : w}{" "}
              </span>
            ))}
          </h1>
          <p className="hero-lede rise d2">
            Wallets don&apos;t talk to the Zcash network directly. They talk to servers run by volunteers and companies. When one falls behind or runs outdated software, payments stall and balances look wrong. {BRAND.name} checks them in the open and says plainly what is wrong.
          </p>
          <div className="hero-cta rise d3">
            <a href="#status" className="btn">See live status</a>
            <a href="#cli" className="btn btn-ghost">Check your own server</a>
          </div>
        </div>

        <div className="tear rise d2">
          <div className="tear-head">
            <span>Tearsheet · public servers</span>
            <span className="live-flag"><i className={`dot ${status ? "on" : ""}`} />{status ? "Live" : "Monitor offline"}</span>
          </div>
          {status && s ? (
            <>
              <div className="tear-body">
                <Donut centre={`${s.up}/${s.total}`} slices={[
                  { label: "working", n: s.up - s.old_branch, color: "#1a7f45" },
                  { label: "old version", n: s.old_branch, color: "#f4b728" },
                  { label: "down", n: s.down, color: "#c0182d" },
                ]} />
                <ul>
                  {list.map((e) => (
                    <li key={e.name}>
                      <i className={`sq ${healthOf(e)}`} />
                      <b>{e.name}</b>
                      <span>{formatHeight(e.block_height)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="tear-foot">
                {[["Mode", "Read-only"], ["Data", "Open JSON"], ["Licence", "MIT"]].map(([k, v]) => <div key={k}><p>{k}</p><b>{v}</b></div>)}
              </div>
            </>
          ) : (
            <div className="tear-off">
              <div className="radar" aria-hidden><i /><i /><i /><b /></div>
              <div>
                <h3>Waiting for the monitor</h3>
                <p>No numbers are shown rather than guessed ones. Once the monitor is reachable, live results appear here on their own.</p>
              </div>
              <ul className="skel" aria-hidden>{[78, 62, 70, 48].map((w, i) => <li key={i}><i /><span style={{ width: `${w}%`, animationDelay: `${i * .15}s` }} /></li>)}</ul>
            </div>
          )}
        </div>
      </div>
      <dl className="stats-strip">
        <div className="wrap stats-in">
          {stats.map(([n, l]) => <div key={l}><dt className="serif-i">{n}</dt><dd>{l}</dd></div>)}
        </div>
      </dl>
    </section>
  );
}
