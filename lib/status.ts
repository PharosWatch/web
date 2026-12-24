// Types and pure helpers for the monitor's /api/status response. No React in this file,
// so it can be tested with the built-in Node test runner.

export type Uptime = { "24h": number | null; "7d": number | null; "30d": number | null };

export type Endpoint = {
  name: string;
  region: string;
  address: string;
  ok: boolean | null;
  last_checked: number | null;
  block_height: number | null;
  lag_blocks: number | null;
  latency_ms: number | null;
  chain: string | null;
  version: string | null;
  node_subversion: string | null;
  consensus_branch: string | null;
  branch_mismatch: boolean;
  node_warning: string | null;
  error: string | null;
  reason?: string | null;
  uptime: Uptime;
};

export type Summary = { total: number; up: number; down: number; old_branch: number; node_warnings: number };

export type Status = {
  summary: Summary;
  generated_at: number;
  max_lag_blocks: number;
  endpoints: Endpoint[];
};

export type Health = "down" | "attention" | "ok" | "nodata";

/** down: failing now. attention: up but flagged. ok: up and clean. nodata: never probed. */
export function healthOf(e: Endpoint): Health {
  if (e.ok === null) return "nodata";
  if (!e.ok) return "down";
  return e.branch_mismatch || e.node_warning ? "attention" : "ok";
}

const ORDER: Record<Health, number> = { down: 0, attention: 1, nodata: 2, ok: 3 };

/** Problems first, then by name, so the page opens on what needs attention. */
export function sortEndpoints(list: Endpoint[]): Endpoint[] {
  return [...list].sort((a, b) => ORDER[healthOf(a)] - ORDER[healthOf(b)] || a.name.localeCompare(b.name));
}

export function formatUptime(v: number | null): string {
  return v === null ? "n/a" : `${(v * 100).toFixed(v === 1 || v === 0 ? 0 : 2)}%`;
}

export function formatLatency(ms: number | null): string {
  return ms === null ? "n/a" : `${Math.round(ms)} ms`;
}

export function formatHeight(h: number | null): string {
  return h === null ? "n/a" : h.toLocaleString("en-US");
}

/** Plain-language reasons an endpoint needs attention. */
export function reasons(e: Endpoint, maxLag: number): string[] {
  const out: string[] = [];
  if (e.ok === false) {
    if (e.error) out.push(`Unreachable or failing: ${e.error}`);
    else if (e.lag_blocks !== null && e.lag_blocks > maxLag) out.push(`${formatHeight(e.lag_blocks)} blocks behind the chain tip`);
  }
  if (e.reason === "height_implausible") out.push("Reports a block height far above the other servers");
  if (e.branch_mismatch) out.push("On a different consensus branch than most servers (not on the current network upgrade)");
  if (e.node_warning) out.push(e.node_warning);
  return out;
}

export function isStatus(x: unknown): x is Status {
  const s = x as Status;
  return !!s && typeof s === "object" && Array.isArray(s.endpoints) && !!s.summary && typeof s.generated_at === "number";
}

export async function fetchStatus(baseUrl: string, timeoutMs = 5000): Promise<Status> {
  const res = await fetch(new URL("/api/status", baseUrl), {
    signal: AbortSignal.timeout(timeoutMs),
    next: { revalidate: 30 },
  } as RequestInit);
  if (!res.ok) throw new Error(`monitor returned HTTP ${res.status}`);
  const data: unknown = await res.json();
  if (!isStatus(data)) throw new Error("monitor response has an unexpected shape");
  return data;
}

export type Probe = { ts: number; ok: boolean };
export type Slot = "ok" | "down" | "mixed" | "nodata";

/** Splits the window ending at `now` into equal slots, oldest first. Empty slots stay "nodata". */
export function historyStrip(probes: Probe[], now: number, hours = 24, slots = 48): Slot[] {
  const size = (hours * 3600) / slots;
  const start = now - hours * 3600;
  const seen = Array.from({ length: slots }, () => ({ good: 0, bad: 0 }));
  for (const p of probes) {
    if (p.ts < start || p.ts > now) continue;
    const slot = seen[Math.min(slots - 1, Math.floor((p.ts - start) / size))];
    if (p.ok) slot.good += 1;
    else slot.bad += 1;
  }
  return seen.map(({ good, bad }) => (good && bad ? "mixed" : good ? "ok" : bad ? "down" : "nodata"));
}

/** History is extra detail: if it cannot be read, return nothing and let the page render. */
export async function fetchHistory(baseUrl: string, name: string, timeoutMs = 5000): Promise<Probe[]> {
  try {
    const url = new URL("/api/history", baseUrl);
    url.searchParams.set("name", name);
    url.searchParams.set("hours", "24");
    const res = await fetch(url, { signal: AbortSignal.timeout(timeoutMs), next: { revalidate: 30 } } as RequestInit);
    if (!res.ok) return [];
    const data = (await res.json()) as { probes?: Probe[] };
    return Array.isArray(data.probes) ? data.probes : [];
  } catch {
    return [];
  }
}

export function formatAge(seconds: number): string {
  if (seconds < 90) return `${Math.max(0, Math.round(seconds))} seconds ago`;
  if (seconds < 5400) return `${Math.round(seconds / 60)} minutes ago`;
  return `${Math.round(seconds / 3600)} hours ago`;
}
