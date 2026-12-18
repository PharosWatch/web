import { gh } from "../lib/brand";
import { AUDIENCES, CHECKS, CONFORMANCE, FINDINGS, REPOS, ROADMAP } from "../lib/content";
import { Pixel } from "./Pixel";
import { Reveal } from "./Reveal";

export function Checks() {
  const art = ["rack", "shield", "hourglass"];
  return (
    <div className="boxes c3">
      {CHECKS.map((c, i) => (
        <Reveal key={c.n} delay={i * 0.1} className="box">
          <Pixel name={art[i]} />
          <span className="n">{c.n}</span>
          <h3>{c.t}</h3>
          <p>{c.p}</p>
        </Reveal>
      ))}
    </div>
  );
}

export function Audiences() {
  const art = ["phone", "sentry", "rack"];
  return (
    <div className="boxes c3">
      {AUDIENCES.map((a, i) => (
        <Reveal key={a.who} delay={i * 0.1} className={`box ${i === 1 ? "gold" : ""}`}>
          <Pixel name={art[i]} />
          <span className="n">{a.who.toUpperCase()}</span>
          <h3>{a.head}</h3>
          <p>{a.p}</p>
        </Reveal>
      ))}
    </div>
  );
}

export function Cli() {
  return (
    <div className="split">
      <Reveal className="term">
        <div className="term-head"><i /><i /><i /></div>
        <pre>{`\
`}<span className="c"># get the tool (not on a package index yet)</span>{`
`}<span className="p">$</span>{` git clone ${gh("conformance").replace("https://", "https://")}
`}<span className="p">$</span>{` cd conformance && make install

`}<span className="c"># check any public server, read-only</span>{`
`}<span className="p">$</span>{` .venv/bin/lwd-conformance check your.server:443

`}<span className="ok">PASS</span>{`  info.fields    GetLightdInfo returns sane fields
`}<span className="ok">PASS</span>{`  latest.block   GetLatestBlock returns a height and hash
`}<span className="ok">PASS</span>{`  block.range    GetBlockRange is contiguous and hash-linked
`}<span className="bad">FAIL</span>{`  tree.get       …and says exactly which rule broke
`}<span className="c"># (shape of the output; real runs print every check)</span>{`

`}<span className="c"># exit code 0 if nothing required failed, 1 otherwise</span>{`
`}</pre>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="checklist">
          {CONFORMANCE.map(([id, d]) => <div key={id}><code>{id}</code><span>{d}</span></div>)}
        </div>
      </Reveal>
    </div>
  );
}

export function Findings() {
  return (
    <>
      <div className="boxes c4">
        {FINDINGS.map((f, i) => (
          <Reveal key={f.big} delay={i * 0.08} className={`box ${i === 0 ? "gold" : ""}`}>
            <span className="big">{f.big}</span>
            <h3>{f.t}</h3>
            <p>{f.p}</p>
          </Reveal>
        ))}
      </div>
      <p className="foot">Sample from 18 public servers (12 for the correctness run) on 18 December 2026, one machine, one pass each. These are not uptime figures and not a ranking of operators. No operator has been contacted yet.</p>
    </>
  );
}

export function Build() {
  return (
    <>
      <div className="flow">
        <div className="node"><b>Public servers</b><span>Run by others. We only read from them.</span></div>
        <div className="arrow" aria-hidden>→</div>
        <div className="node"><b>monitor + conformance</b><span>Probe on a schedule; run correctness checks on demand.</span></div>
        <div className="arrow" aria-hidden>→</div>
        <div className="node"><b>This site and open data</b><span>Dashboard, JSON API and Prometheus metrics.</span></div>
      </div>
      <div className="boxes c5">
        {REPOS.map((r, i) => (
          <Reveal key={r.name} delay={i * 0.06} className="box">
            <div className="repo"><b>{r.name}</b><span>{r.lang}</span></div>
            <p>{r.p}</p>
          </Reveal>
        ))}
      </div>
    </>
  );
}

export function Roadmap() {
  return (
    <div className="boxes c4">
      {ROADMAP.map((m, i) => (
        <Reveal key={m.t} delay={i * 0.08} className="box">
          <span className={`tag ${m.s === "In progress" ? "now" : ""}`}>{m.s}</span>
          <span className="n">{m.w.toUpperCase()}</span>
          <h3>{m.t}</h3>
          <ul className="items">{m.items.map((x) => <li key={x}>{x}</li>)}</ul>
        </Reveal>
      ))}
    </div>
  );
}
