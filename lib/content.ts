// Static copy for the landing page. Anything that is a measurement is labelled with its date and sample.

export const CHECKS = [
  { n: "01", t: "Reachable and current", p: "Every minute we ask each server for its latest block. It is marked down if it does not answer, or trails the highest block seen on the same chain by more than a few blocks." },
  { n: "02", t: "Old network version", p: "Each server reports which network upgrade it follows. A server that differs from most servers on its chain has not upgraded, and wallets using it cannot follow the real chain." },
  { n: "03", t: "Node near end of support", p: "Servers report which node software they run. When a release has a known support-end block, we warn as that date approaches, counted in days." },
];

export const AUDIENCES = [
  { who: "Wallet users", head: "Know before you pay", p: "If a payment stalls or a balance looks wrong, check whether the server your wallet uses is behind. Pick a server marked working." },
  { who: "Wallet developers", head: "Choose defaults with facts", p: "Read the open JSON API or Prometheus metrics to pick, rotate or drop default servers, instead of guessing." },
  { who: "Server operators", head: "See what the network sees", p: "Find out when your server falls behind, runs an old version or nears end of support. Dispute any result, or ask to be removed, no reason needed." },
];

export const CONFORMANCE = [
  ["info.fields", "Server info has a valid chain, version, height and network-upgrade id"],
  ["latest.block", "Latest block has a height and a 32-byte hash"],
  ["info.tip", "Server info and latest block agree on the tip"],
  ["block.get", "Asking for a block returns that block"],
  ["block.range", "A range of blocks arrives in order and each links to the one before"],
  ["block.hash", "Single-block and range requests agree on the hash"],
  ["tree.get", "Tree state matches the height and the chain"],
  ["tree.latest", "Latest tree state is at the tip"],
  ["subtree.roots", "Subtree roots respect the requested limit"],
  ["block.unknown", "Advisory: a height far above the tip returns an error"],
];

export const FINDINGS = [
  { big: "1 of 17", t: "mainnet servers was stuck", p: "It stopped one block before the NU8 upgrade, about 2,290 blocks (roughly 16 hours) behind, on an old network version." },
  { big: "1 of 12", t: "showed the tip but could not serve blocks", p: "It reported the right height, yet returned an error when asked for a block. Only the correctness check caught it." },
  { big: "5 of 17", t: "ran node software with support ending soon", p: "Zebra 8.0.0 support ends after block 3,777,123, about 12 January 2027. Date to be re-verified against release notes." },
  { big: "0", t: "operators contacted so far", p: "Nobody has been told yet. These results are samples, not rankings, and names stay out of public pages until operators have seen them." },
];

export const REPOS = [
  { name: "monitor", lang: "Python", p: "Probes servers, keeps history, flags stuck chains, old versions and ending support, and serves a JSON API and Prometheus metrics." },
  { name: "conformance", lang: "Python", p: "The ten read-only correctness checks as a command-line tool, with a fault-injecting test server." },
  { name: "web", lang: "Next.js", p: "This site. It reads the monitor's API on the server and shows nothing if the monitor is down." },
  { name: "deploy", lang: "Docker", p: "A reference Zebra, lightwalletd and Caddy stack, with security, incident and operations runbooks." },
  { name: ".github", lang: "Markdown", p: "Contributing, security and conduct policies, issue templates and shared CI." },
];

export const ROADMAP = [
  { w: "Weeks 1–4", t: "MVP", s: "In progress", items: ["Probe 15+ public servers around the clock", "Stuck-chain, old-version and ending-support warnings", "Correctness checks v0 and open data export", "Reference node run and measured"] },
  { w: "Weeks 5–9", t: "Correctness checks", s: "Planned", items: ["Rules written up against the protocol", "Tested on three server implementations", "Results shared with maintainers first"] },
  { w: "Weeks 10–14", t: "Operators", s: "Planned", items: ["Opt-in alerts by email or webhook", "Onboard at least three operators", "Per-server pages and history charts"] },
  { w: "Weeks 15–20", t: "Hardening and handover", s: "Planned", items: ["Restore drill and load test", "Independent review of our deployment", "Outside operator reproduces the setup", "Public report and maintenance plan"] },
];

export const FAQ: [string, string][] = [
  ["What is a light-wallet server?", "Phone and desktop wallets do not download the whole Zcash chain. They ask a server for compact block data. That server is run by someone else, so if it falls behind, wallets using it show stale or wrong information."],
  ["Does this send transactions or change anything on a server?", "No. Every check is a read call. Nothing here can send a transaction, and we never write to a server."],
  ["Are you affiliated with Zcash, the Zcash Foundation, ECC or any operator?", "No. This is an independent open-source project. Zcash is a trademark of its owners."],
  ["Why is my server listed, and can I be removed?", "We list public servers published by community tools. If you want to be removed, say so in an issue and we will remove you, no reason needed."],
  ["How accurate is it?", "Results come from one location, response time includes connection setup, and one host name can hide several machines. A single run is a sample, not an uptime record. We show the data age on every page."],
  ["Does something like this already exist?", "Yes: Hosh publishes uptime for light-wallet servers. We aim to add what it does not show, namely correctness checks, old-version and end-of-support warnings, and alerts, and to share them with its maintainers."],
  ["How do I check my own server?", "Run the correctness tool against it, for example `lwd-conformance check your.server:443`. It prints which checks pass and which fail, and why."],
  ["Is it open source, and who pays for it?", "Everything is MIT licensed. Funding has not been decided; a community grant application is being prepared and nothing has been awarded."],
];
