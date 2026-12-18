import { Nav } from "../../components/Nav";
import { Pixel } from "../../components/Pixel";
import { Reveal } from "../../components/Reveal";
import { Footer, Join } from "../../components/Footer";
import { CHECKS } from "../../lib/content";

export const metadata = { title: "How it works | Pharoswatch" };

const LIMITS = [
  ["One point of view", "Results come from one location. Another network may see something different."],
  ["Support dates", "They come from configuration and are only as good as their source. Check the release notes."],
  ["Shared host names", "One name can sit in front of several machines, so two checks may reach different ones."],
  ["Correctness", "Whether every answer is right is covered by a separate tool, run on demand, not a live feed."],
];

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="grid-lines" aria-hidden />
        <Nav />
        <div className="wrap">
          <p className="eyebrow rise">How it works</p>
          <h1 className="hero-title rise d1">Plain checks, <em className="serif-i">in the open.</em></h1>
          <p className="hero-lede rise d2">Everything here is read-only. We never send a transaction and never ask a server to change anything.</p>
        </div>
      </section>
      <section className="section tone-paper"><div className="wrap">
        <Reveal><p className="eyebrow">What is checked</p><h2 className="display">Three things <em>every minute</em></h2></Reveal>
        <div className="section-body boxes c3">{CHECKS.map((c) => <div key={c.n} className="box"><span className="n">{c.n}</span><h3>{c.t}</h3><p>{c.p}</p></div>)}</div>
      </div></section>
      <section className="section tone-tint"><div className="wrap">
        <Reveal><p className="eyebrow">Honest limits</p><h2 className="display">What this <em>cannot</em> tell you</h2></Reveal>
        <div className="section-body boxes c4">{LIMITS.map(([t, p]) => <div key={t} className="box"><h3>{t}</h3><p>{p}</p></div>)}</div>
        <div style={{ marginTop: "3rem" }}><Pixel name="hourglass" size={80} /></div>
      </div></section>
      <Join />
      <Footer />
    </>
  );
}
