import { Faq } from "../components/Faq";
import { Footer, Join } from "../components/Footer";
import { Hero } from "../components/Hero";
import { Audiences, Build, Checks, Cli, Findings, Roadmap } from "../components/Sections";
import { Section } from "../components/Section";
import { ServerTable } from "../components/ServerTable";
import { Ticker } from "../components/Ticker";
import { fetchHistory, fetchStatus, formatAge, healthOf, historyStrip, reasons, sortEndpoints, type Slot, type Status } from "../lib/status.ts";

export const revalidate = 30;

const MONITOR_URL = process.env.MONITOR_URL ?? "http://127.0.0.1:8080";

function oldest(status: Status): string {
  const times = status.endpoints.flatMap((e) => (e.last_checked === null ? [] : [e.last_checked]));
  return times.length === 0 ? "none yet" : formatAge(status.generated_at - Math.min(...times));
}

function Live({ status, error, strips }: { status: Status | null; error: string; strips: Record<string, Slot[]> }) {
  if (!status) {
    return (
      <div className="error" role="alert">
        <b>We cannot reach the monitor right now.</b>
        <p>This section shows nothing rather than guessing. ({error})</p>
      </div>
    );
  }
  const flagged = sortEndpoints(status.endpoints).filter((e) => ["down", "attention"].includes(healthOf(e)));
  return (
    <>
      {flagged.length > 0 && (
        <>
          <h3 className="subhead">{flagged.length} {flagged.length === 1 ? "server needs" : "servers need"} attention</h3>
          <div className="cards">
            {flagged.map((e) => (
              <article key={e.name} className={`alert ${healthOf(e)}`}>
                <h3>{e.name}<span className={`pill ${healthOf(e)}`}>{healthOf(e) === "down" ? "Down" : "Check"}</span></h3>
                <code>{e.address}</code>
                <ul>{reasons(e, status.max_lag_blocks).map((r) => <li key={r}>{r}</li>)}</ul>
              </article>
            ))}
          </div>
        </>
      )}
      <h3 className="subhead">Every server</h3>
      <ServerTable endpoints={status.endpoints} strips={strips} />
      <p className="foot">
        Data updated {new Date(status.generated_at * 1000).toUTCString()}. Oldest probe shown: {oldest(status)}. A server counts as behind when it trails the highest block seen on the same chain by more than {status.max_lag_blocks} blocks.
        One vantage point; response time includes connection setup.
      </p>
    </>
  );
}

export default async function Home() {
  let status: Status | null = null;
  let error = "";
  try {
    status = await fetchStatus(MONITOR_URL);
  } catch (err) {
    error = err instanceof Error ? err.message : "unknown error";
  }

  const strips: Record<string, Slot[]> = {};
  if (status) {
    const { generated_at, endpoints } = status;
    await Promise.all(
      endpoints.map(async (e) => {
        strips[e.name] = historyStrip(await fetchHistory(MONITOR_URL, e.name), generated_at);
      }),
    );
  }

  return (
    <>
      <Hero status={status} />
      {status && <Ticker endpoints={status.endpoints} />}

      <Section id="status" n="01" label="Live status" tone="paper"
        title={<>Who is <em>working,</em> right now.</>}
        intro="Every public server we watch, with the block it is on, how far behind it is, what software it runs and how often it has answered.">
        <Live status={status} error={error} strips={strips} />
      </Section>

      <Section id="checks" n="02" label="What we check" tone="tint"
        title={<>Three things, <em>every minute.</em></>}
        intro="Plain checks with plain names. Each one answers a question a wallet user would ask.">
        <Checks />
      </Section>

      <Section id="who" n="03" label="Who it is for" tone="paper"
        title={<>One page, <em>three readers.</em></>}
        intro="People who send money, people who build wallets and people who run the servers all need the same facts.">
        <Audiences />
      </Section>

      <Section id="cli" n="04" label="Check a server" tone="ink"
        title={<>Test your own server <em>in one command.</em></>}
        intro="Being up is not the same as being right. Fifteen read-only checks look at what a server actually answers, and name the rule when it does not.">
        <Cli />
      </Section>

      <Section id="findings" n="05" label="First findings" tone="paper"
        title={<>What the <em>first look</em> showed.</>}
        intro="A first sample, published with its limits. It is why correctness checks matter on top of plain uptime.">
        <Findings />
      </Section>

      <Section id="build" n="06" label="How it is built" tone="tint"
        title={<>Small parts, <em>in the open.</em></>}
        intro="Five repositories with one job each. They talk through a public API, so any of them can be replaced or reused.">
        <Build />
      </Section>

      <Section id="roadmap" n="07" label="Roadmap" tone="paper"
        title={<>Product first. <em>Promises last.</em></>}
        intro="Twenty weeks, four milestones, each ending in something anyone can check. Dates start when funding does.">
        <Roadmap />
      </Section>

      <Section id="faq" n="08" label="FAQ" tone="paper" title={<>Straight <em>answers.</em></>}>
        <Faq />
      </Section>

      <Join />
      <Footer />
    </>
  );
}
