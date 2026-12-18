"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { gh } from "../lib/brand";

const LINKS: [string, string][] = [["Status", "status"], ["Checks", "checks"], ["Findings", "findings"], ["Check a server", "cli"], ["Build", "build"], ["Roadmap", "roadmap"], ["FAQ", "faq"]];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 24);
      setProgress(h > 0 ? Math.min(1, y / h) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    LINKS.forEach(([, id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);

  return (
    <header className={`nav ${scrolled ? "scrolled" : ""} ${open ? "open" : ""}`}>
      <div className="wrap nav-in">
        <Link href="/" aria-label="Home" onClick={() => setOpen(false)}><Logo size={40} onDark /></Link>
        <nav className="nav-links" aria-label="Sections" onMouseLeave={() => setPill(null)}>
          <span className="nav-pill" style={pill ? { transform: `translateX(${pill.x}px)`, width: pill.w, opacity: 1 } : undefined} aria-hidden />
          {LINKS.map(([l, id]) => <a key={id} href={`/#${id}`} className={active === id ? "active" : ""} onMouseEnter={(e) => setPill({ x: e.currentTarget.offsetLeft, w: e.currentTarget.offsetWidth })}>{l}</a>)}
        </nav>
        <div className="nav-right">
          <a href={gh()} className="nav-gh" aria-label="GitHub" target="_blank" rel="noreferrer"><svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.93-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.72 1.22 1.88.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg></a>
          <a href="/#join" className="btn btn-sm">Get involved</a>
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /><i /></button>
        </div>
      </div>
      <div className="nav-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden />
      <nav className="nav-drawer" aria-label="Mobile sections">
        {LINKS.map(([l, id], i) => <a key={id} href={`/#${id}`} onClick={() => setOpen(false)} style={{ transitionDelay: `${open ? 0.05 * i : 0}s` }}>{l}</a>)}
        <a href="/about" onClick={() => setOpen(false)}>How it works</a>
      </nav>
    </header>
  );
}
