import assert from "node:assert/strict";
import { test, after, beforeEach, afterEach } from "node:test";
import { createServer } from "vite";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const server = await createServer({
  configFile: false,
  cacheDir: "node_modules/.vite-governance-tests",
  esbuild: { jsx: "automatic" },
  server: { middlewareMode: true, hmr: false },
  optimizeDeps: { noDiscovery: true, include: [] },
  appType: "custom",
});
const originalFetch = globalThis.fetch;
const originalNow = Date.now;
beforeEach(() => server.moduleGraph.invalidateAll());
afterEach(() => {
  globalThis.fetch = originalFetch;
  Date.now = originalNow;
});
after(() => server.close());
const load = (path) => server.ssrLoadModule(`/src/${path}`);
const address = (n) => `0x${n.toString(16).padStart(40, "0")}`;
const word = (n) => n.toString(16).padStart(64, "0");
const unavailable = () => new Response("", { status: 503 });

// Synthetic source responses exist only in this test process. No saved chain
// snapshots are imported by the application or used as runtime fallbacks.
function mockSafeRpc(state) {
  const metrics = { requests: 0 };
  globalThis.fetch = async (input, init) => {
    metrics.requests++;
    if (!String(input).includes("ethereum-rpc.publicnode.com")) return unavailable();
    const request = JSON.parse(init.body);
    if (!Array.isArray(request)) return Response.json({ result: "0x1234" });
    return Response.json(request.map(({ id }) => ({
      jsonrpc: "2.0", id,
      result: id === 100
        ? `0x${word(32)}${word(state.members.length)}${state.members.map((a) => a.slice(2).padStart(64, "0")).join("")}`
        : id === 101 ? `0x${word(state.threshold)}`
        : id === 102 ? `0x${word(0)}` : `0x${word(0)}`,
    })));
  };
  return metrics;
}

test("Unavailable providers stay unavailable instead of reporting empty membership or zero pending actions", async () => {
  let requests = 0;
  globalThis.fetch = async () => { requests++; return new Response("", { status: 429 }); };
  const { loadHyperlaneGovernanceSnapshot } = await load("lib/hyperlane-governance-status.ts");
  const snapshot = await loadHyperlaneGovernanceSnapshot();
  assert.equal(snapshot.networks.length, 4);
  for (const network of snapshot.networks) {
    for (const source of ["pending", "configuration", "authorities"]) {
      assert.equal(network[source].data, undefined);
      assert.ok(network[source].error);
    }
  }
  const { NetworkCard } = await load("components/docs/hyperlane-governance-dashboard.tsx");
  const html = renderToStaticMarkup(createElement(NetworkCard, { network: snapshot.networks[2] }));
  assert.match(html, /Configuration source unavailable/);
  assert.doesNotMatch(html, /DarkSun|Averachain|Safe owner · administrative signer/);
  assert.ok(requests <= 50, `Unexpected provider fan-out: ${requests}`);
});

test("New RPC membership replaces the old list, preserves unknown addresses and changes the threshold independently of the directory", async () => {
  const state = { members: [address(1), address(2)], threshold: 2 };
  mockSafeRpc(state);
  const { loadHyperlaneGovernanceSnapshot } = await load("lib/hyperlane-governance-status.ts");
  const { NetworkCard } = await load("components/docs/hyperlane-governance-dashboard.tsx");
  const first = (await loadHyperlaneGovernanceSnapshot()).networks.find((n) => n.id === "ethereum");
  assert.deepEqual(first.configuration.data.members, [address(1), address(2)]);
  assert.equal(first.configuration.data.threshold, 2);
  assert.equal(first.configuration.sourceKind, "chain");
  state.members = [address(2), address(3)];
  state.threshold = 1;
  const next = (await loadHyperlaneGovernanceSnapshot()).networks.find((n) => n.id === "ethereum");
  assert.deepEqual(next.configuration.data.members, [address(2), address(3)]);
  assert.equal(next.configuration.data.threshold, 1);
  const html = renderToStaticMarkup(createElement(NetworkCard, { network: next }));
  assert.match(html, /1 of 2/);
  assert.match(html, /Unidentified operator/);
  assert.ok(html.includes(address(3)));
  assert.ok(!html.includes(address(1)));
});

test("Safe indexer fallback is labelled and never filled from the operator directory", async () => {
  const { safeAddress } = await load("data/hyperlane-governance.ts");
  globalThis.fetch = async (input) => {
    const url = String(input);
    if (url.includes("api.safe.global/tx-service/eth") && url.endsWith(`${safeAddress}/`))
      return Response.json({ address: safeAddress, owners: [address(9)], threshold: 1, nonce: 0 });
    return unavailable();
  };
  const { loadHyperlaneGovernanceSnapshot } = await load("lib/hyperlane-governance-status.ts");
  const network = (await loadHyperlaneGovernanceSnapshot()).networks.find((n) => n.id === "ethereum");
  assert.equal(network.configuration.sourceKind, "indexer");
  assert.deepEqual(network.configuration.data.members, [address(9)]);
  assert.equal(network.pending.data, undefined);
});

test("Identity lookup isolates administrative networks, checkpoint keys and case-sensitive Solana addresses", async () => {
  const { hyperlaneOperators } = await load("data/hyperlane-validators.ts");
  const { hyperlaneValidators, findAdministrativeOperator: find } = await load("lib/hyperlane-operators.ts");
  const seen = new Set();
  for (const operator of hyperlaneOperators) {
    for (const binding of operator.administration) {
      for (const network of binding.networks) {
        const normalized = network === "solana" ? binding.address : binding.address.toLowerCase();
        const key = `${network}:${normalized}`;
        assert.ok(!seen.has(key), `Ambiguous attribution: ${key}`);
        seen.add(key);
        assert.equal(find(network, binding.address)?.id, operator.id);
        assert.ok(binding.attribution.source);
        assert.match(binding.attribution.reportedOn, /^\d{4}-\d{2}-\d{2}$/);
        if (network !== "solana") assert.equal(find(network, binding.address.toUpperCase())?.id, operator.id);
      }
      assert.equal(find("terra", binding.address), undefined);
    }
    for (const checkpoint of operator.checkpoints) {
      assert.equal(find("ethereum", checkpoint.address), undefined);
      assert.ok(hyperlaneValidators.some((profile) => profile.address === checkpoint.address));
    }
  }
  const darksun = hyperlaneOperators.find((o) => o.id === "darksun");
  const sol = darksun.administration.find((b) => b.networks.includes("solana")).address;
  assert.equal(find("solana", sol.toLowerCase()), undefined);
  assert.equal(find("ethereum", sol), undefined);
  assert.equal(find("ethereum", address(100)), undefined);
  const bumeoSolana = "DGz7bPUQh2rXMuzUyvQXoDsmRMSgoanJ4aATizrZkib6";
  const bumeoEvm = "0x21B658CE670b95543bD72Aafb1a6547a80a8E61f";
  for (const [network, account] of [["solana", bumeoSolana], ["ethereum", bumeoEvm], ["bsc", bumeoEvm]]) {
    assert.equal(find(network, account)?.id, "bumeo");
    assert.equal(find(network, account)?.name, "Bumeo");
  }
  assert.equal(find("ethereum", bumeoSolana), undefined);
  assert.equal(find("solana", bumeoEvm), undefined);
  assert.equal(hyperlaneOperators.find((o) => o.id === "averachain").checkpoints.length, 2);
});

test("Known administrative identities render their name, source and network-specific explorer", async () => {
  const { hyperlaneOperators } = await load("data/hyperlane-validators.ts");
  const { AdministrativeIdentity } = await load("components/docs/hyperlane-governance-dashboard.tsx");
  const a = hyperlaneOperators.find((o) => o.id === "darksun").administration[0].address;
  const html = renderToStaticMarkup(createElement(AdministrativeIdentity, { address: a, network: "ethereum" }));
  assert.match(html, /DarkSun/);
  assert.match(html, /etherscan.io\/address\//);
  assert.match(html, /Attribution source/);
  assert.match(html, /Copy address/);
});

function squadsAccount(program, memberMasks, threshold) {
  const number = (value, size) => {
    const result = Buffer.alloc(size);
    result.writeUIntLE(value, 0, size);
    return result;
  };
  const data = Buffer.concat([
    Buffer.from([224, 116, 121, 186, 68, 161, 79, 236]),
    Buffer.alloc(32, 1), Buffer.alloc(32), number(threshold, 2), number(0, 4),
    Buffer.alloc(8), Buffer.alloc(8), Buffer.from([0, 255]),
    number(memberMasks.length, 4),
    ...memberMasks.map((mask, i) => Buffer.concat([Buffer.alloc(32, i + 2), Buffer.from([mask])])),
  ]);
  return { owner: program, data: [data.toString("base64"), "base64"] };
}

test("Squads decodes individual permissions and counts only voters for approval thresholds", async () => {
  const { squads } = await load("data/hyperlane-governance.ts");
  const { parseSquadsConfig } = await load("lib/hyperlane-governance-parsers.ts");
  const { NetworkCard } = await load("components/docs/hyperlane-governance-dashboard.tsx");
  const config = parseSquadsConfig(squadsAccount(squads.program, [7, 1, 4, 2], 2));
  assert.equal(config.members.length, 4);
  assert.equal(config.voters, 2);
  assert.deepEqual(config.memberPermissions[config.members[0]], ["Propose", "Vote", "Execute"]);
  assert.deepEqual(config.memberPermissions[config.members[1]], ["Propose"]);
  const network = { id: "solana", name: "Solana", reviewUrl: squads.url, configuration: { data: config, url: squads.rpc, checkedAt: "2026-01-01T00:00:00Z" }, pending: {} };
  const html = renderToStaticMarkup(createElement(NetworkCard, { network }));
  assert.match(html, /2 of 2/);
  assert.match(html, /Propose \/ Vote \/ Execute/);
  const changed = parseSquadsConfig(squadsAccount(squads.program, [7, 1], 1));
  assert.equal(changed.members.length, 2);
  assert.equal(changed.threshold, 1);
  assert.throws(() => parseSquadsConfig(squadsAccount(squads.program, [1, 4], 1)), /voting threshold/);
  assert.throws(() => parseSquadsConfig(squadsAccount(squads.program, [8], 1)), /Unknown Squads member permissions/);
  assert.throws(() => parseSquadsConfig(squadsAccount("wrong-program", [7], 1)), /program owner/);
});

test("Historical Safe approvals remain visible after a signer leaves current membership", async () => {
  const { parseSafeAction } = await load("lib/hyperlane-governance-parsers.ts");
  const action = parseSafeAction({ safeTxHash: `0x${"a".repeat(64)}`, isExecuted: true, isSuccessful: true, nonce: 0,
    confirmations: [{ owner: address(1) }], confirmationsRequired: 1,
  }, { members: [address(2)], threshold: 1, nonce: 1 }, "eth", "https://etherscan.io");
  assert.deepEqual(action.signers, [address(1)]);
  assert.equal(action.confirmations, 1);
  assert.equal(action.status, "Executed");
});

test("New asset routes participate in exact Terra proposal matching without matching text mentions", async () => {
  const { terraContracts, evmAdministration } = await load("data/hyperlane-governance.ts");
  const { matchesTerraContracts } = await load("lib/hyperlane-governance-parsers.ts");
  for (const symbol of ["WBTC", "WETH", "PAXG"]) {
    const contract = terraContracts.find((c) => c.label === `${symbol} Warp`);
    assert.equal(contract.monitor, true);
    assert.equal(matchesTerraContracts([{ messages: [{ contract: contract.address, msg: {} }] }]), true);
    assert.equal(matchesTerraContracts({ summary: contract.address }), false);
    assert.ok(evmAdministration.find((n) => n.id === "ethereum").contracts.some(([label]) => label === `${symbol} collateral router`));
  }
});

test("Concurrent requests and requests within the cache lifetime reuse one snapshot; expired membership is refreshed", async () => {
  let now = originalNow();
  Date.now = () => now;
  const state = { members: [address(1)], threshold: 1 };
  const metrics = mockSafeRpc(state);
  const { getHyperlaneGovernanceSnapshot } = await load("lib/hyperlane-governance-status.ts");
  const [a, b] = await Promise.all([getHyperlaneGovernanceSnapshot(), getHyperlaneGovernanceSnapshot()]);
  assert.equal(a, b);
  const count = metrics.requests;
  state.members = [address(2)];
  assert.equal(await getHyperlaneGovernanceSnapshot(), a);
  assert.equal(metrics.requests, count);
  now += 60_001;
  const next = await getHyperlaneGovernanceSnapshot();
  assert.notEqual(next, a);
  assert.deepEqual(next.networks.find((n) => n.id === "ethereum").configuration.data.members, [address(2)]);
  assert.ok(metrics.requests > count);
});

test("Governance views keep pending decisions, membership, history and authorities separate", async () => {
  const { GovernanceSections } = await load("components/docs/hyperlane-governance-dashboard.tsx");
  const source = (data) => ({ data, url: "https://example.invalid", checkedAt: "2026-01-01T00:00:00Z" });
  const network = {
    id: "ethereum", name: "Ethereum", reviewUrl: "https://example.invalid",
    configuration: source({ kind: "Safe multisig", account: address(1), threshold: 1, members: [address(2)] }),
    pending: source([{ id: "pending", title: "Pending marker", status: "Pending", active: true, url: "https://example.invalid" }]),
    history: source(Array.from({ length: 11 }, (_, i) => ({ id: `history-${i}`, title: `Historical marker ${i}`, status: "Executed", active: false, url: "https://example.invalid" }))),
    authorities: source([{ address: address(3), label: "Authority marker", owner: address(1), url: "https://example.invalid" }]),
  };
  const render = (view) => renderToStaticMarkup(createElement(GovernanceSections, { view, networks: [network] }));
  const overview = render("overview");
  assert.match(overview, /Pending marker/);
  assert.doesNotMatch(overview, /Historical marker|Authority marker|Administrative accounts/);
  const signers = render("signers");
  assert.match(signers, /Administrative accounts/);
  assert.doesNotMatch(signers, /Pending marker|Historical marker|Authority marker/);
  const history = render("history");
  assert.match(history, /Historical marker 9/);
  assert.doesNotMatch(history, /Historical marker 10|Pending marker|Authority marker/);
  assert.match(history, /Page 1 of 2/);
  const contracts = render("contracts");
  assert.match(contracts, /Authority marker/);
  assert.doesNotMatch(contracts, /Pending marker|Historical marker|Administrative accounts/);
});
