import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchHistory, fetchStatus, formatHeight, formatLatency, formatUptime, reasons } from "../../../lib/status.ts";

export const revalidate = 30;

const MONITOR_URL = process.env.MONITOR_URL ?? "http://127.0.0.1:8080";

export default async function ServerPage({ params }: { params: Promise<{ name: string }> }) {
  const name = decodeURIComponent((await params).name);
  const status = await fetchStatus(MONITOR_URL).catch(() => null);
  if (!status) return <main className="wrap"><p className="error" role="alert">We cannot reach the monitor right now.</p></main>;
  const e = status.endpoints.find((x) => x.name === name);
  if (!e) notFound();
  const probes = (await fetchHistory(MONITOR_URL, name)).slice(-30).reverse();
  const problems = reasons(e, status.max_lag_blocks);
  return (
    <main className="wrap server-page">
      <p><Link href="/#status">Back to all servers</Link></p>
      <h1>{e.name}</h1>
      <code>{e.address}</code>
      {problems.length > 0 && <ul>{problems.map((r) => <li key={r}>{r}</li>)}</ul>}
      <p>
        Block {formatHeight(e.block_height)}. Response {formatLatency(e.latency_ms)}. Uptime: {formatUptime(e.uptime["24h"])} over 24 hours,{" "}
        {formatUptime(e.uptime["7d"])} over 7 days.
      </p>
      <h2>Latest probes</h2>
      <table>
        <thead><tr><th>Time (UTC)</th><th>Result</th></tr></thead>
        <tbody>
          {probes.map((p) => (
            <tr key={p.ts}><td>{new Date(p.ts * 1000).toUTCString()}</td><td>{p.ok ? "Working" : "Failed"}</td></tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
