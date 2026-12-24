import assert from "node:assert/strict";
import { test } from "node:test";
import { formatAge, formatUptime, healthOf, historyStrip, isStatus, reasons, sortEndpoints, type Endpoint } from "./status.ts";

const base: Endpoint = {
  name: "a", region: "r", address: "a:1", ok: true, last_checked: 1, block_height: 10, lag_blocks: 0,
  latency_ms: 5, chain: "main", version: "v", node_subversion: "/Zebra:8.0.1/", consensus_branch: "x",
  branch_mismatch: false, node_warning: null, error: null, uptime: { "24h": 1, "7d": 1, "30d": 1 },
};
const make = (o: Partial<Endpoint>): Endpoint => ({ ...base, ...o });

test("healthOf separates down, attention, ok and nodata", () => {
  assert.equal(healthOf(make({})), "ok");
  assert.equal(healthOf(make({ ok: false })), "down");
  assert.equal(healthOf(make({ ok: null })), "nodata");
  assert.equal(healthOf(make({ branch_mismatch: true })), "attention");
  assert.equal(healthOf(make({ node_warning: "ends soon" })), "attention");
});

test("sortEndpoints puts problems first, then by name", () => {
  const sorted = sortEndpoints([make({ name: "z" }), make({ name: "b", ok: false }), make({ name: "a", node_warning: "w" }), make({ name: "c" })]);
  assert.deepEqual(sorted.map((e) => e.name), ["b", "a", "c", "z"]);
});

test("formatUptime", () => {
  assert.equal(formatUptime(null), "n/a");
  assert.equal(formatUptime(1), "100%");
  assert.equal(formatUptime(0.9899), "98.99%");
});

test("reasons explain what is wrong in plain words", () => {
  assert.deepEqual(reasons(make({}), 3), []);
  assert.match(reasons(make({ ok: false, lag_blocks: 2292 }), 3)[0], /2,292 blocks behind/);
  assert.match(reasons(make({ ok: false, error: "UNAVAILABLE: x" }), 3)[0], /Unreachable/);
  assert.match(reasons(make({ branch_mismatch: true }), 3)[0], /different consensus branch/);
  assert.equal(reasons(make({ node_warning: "Zebra 8.0.0 support ends in about 26 days" }), 3)[0], "Zebra 8.0.0 support ends in about 26 days");
});

test("isStatus rejects malformed responses", () => {
  assert.equal(isStatus(null), false);
  assert.equal(isStatus({ endpoints: [] }), false);
  assert.equal(isStatus({ endpoints: [], summary: {}, generated_at: 1 }), true);
});

test("historyStrip buckets probes and keeps gaps visible", () => {
  const now = 4 * 3600;
  const probes = [{ ts: 10, ok: true }, { ts: 3700, ok: true }, { ts: 3800, ok: false }, { ts: now, ok: false }];
  assert.deepEqual(historyStrip(probes, now, 4, 4), ["ok", "mixed", "nodata", "down"]);
});

test("formatAge picks a readable unit", () => {
  assert.equal(formatAge(-5), "0 seconds ago");
  assert.equal(formatAge(45), "45 seconds ago");
  assert.equal(formatAge(600), "10 minutes ago");
  assert.equal(formatAge(7200), "2 hours ago");
});
