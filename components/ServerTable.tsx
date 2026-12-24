"use client";
import Link from "next/link";
import { useState } from "react";
import { formatHeight, formatLatency, formatUptime, healthOf, sortEndpoints, type Endpoint, type Slot } from "../lib/status.ts";

const LABEL = { ok: "Working", down: "Down", attention: "Check", nodata: "No data" } as const;

function Uptime({ v }: { v: number | null }) {
  const width = v === null ? 0 : Math.round(v * 100);
  return (
    <span className="uptime">
      <i className={v !== null && v < 0.95 ? "low" : ""} style={{ "--w": `${width}%` } as React.CSSProperties} />
      {formatUptime(v)}
    </span>
  );
}

function Strip({ slots }: { slots: Slot[] }) {
  const seen = slots.filter((s) => s !== "nodata").length;
  return (
    <span className="strip" role="img" aria-label={`Last 24 hours: data in ${seen} of ${slots.length} half hours`}>
      {slots.map((s, i) => <b key={i} className={s} />)}
    </span>
  );
}

export function ServerTable({ endpoints, strips }: { endpoints: Endpoint[]; strips: Record<string, Slot[]> }) {
  const [onlyProblems, setOnlyProblems] = useState(false);
  const shown = sortEndpoints(endpoints).filter((e) => !onlyProblems || healthOf(e) !== "ok");
  return (
    <>
    <label className="filter">
      <input type="checkbox" checked={onlyProblems} onChange={(ev) => setOnlyProblems(ev.target.checked)} /> Show only servers with problems
    </label>
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Server</th><th>State</th><th>Chain</th><th className="num">Block</th><th className="num">Behind</th>
            <th className="num">Response</th><th>Node</th><th>lightwalletd</th>
            <th>Last 24 hours</th><th className="num">24 hours</th><th className="num">7 days</th><th className="num">30 days</th>
          </tr>
        </thead>
        <tbody>
          {shown.map((e) => {
            const h = healthOf(e);
            return (
              <tr key={e.name}>
                <td className="name" title={e.address}><Link href={`/server/${encodeURIComponent(e.name)}`}>{e.name}</Link></td>
                <td><span className={`pill ${h}`} title={e.reason ?? undefined}>{LABEL[h]}</span></td>
                <td>{e.chain ?? "n/a"}</td>
                <td className="num">{formatHeight(e.block_height)}</td>
                <td className="num">{e.lag_blocks ?? "n/a"}</td>
                <td className="num">{formatLatency(e.latency_ms)}</td>
                <td>{e.node_subversion ?? "n/a"}</td>
                <td>{e.version ?? "n/a"}</td>
                <td>{strips[e.name] ? <Strip slots={strips[e.name]} /> : "n/a"}</td>
                <td className="num"><Uptime v={e.uptime["24h"]} /></td>
                <td className="num"><Uptime v={e.uptime["7d"]} /></td>
                <td className="num"><Uptime v={e.uptime["30d"]} /></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
    </>
  );
}
