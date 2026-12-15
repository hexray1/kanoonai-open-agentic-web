import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { listDocuments, listLanguages, routeIntent, generateDocument, runAgentNetwork, callSiteAction, buildByokRequest, validateManifest, validateNetwork } from "../runtime/runtime.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const readJson = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));
let passed = 0;
const check = (name, fn) => { fn(); passed++; console.log("ok -", name); };

// Required public files exist
for (const f of ["index.html", "styles.css", "app.js", "agent.json", "agent-manifest.json", "kanoonai.network.json", "actions.json", "links.json", "runtime/runtime.js", ".well-known/agent-card.json", "README.md", "LICENSE"]) {
  check(`file exists: ${f}`, () => assert.ok(existsSync(join(root, f)), f));
}
const manifest = readJson("agent-manifest.json");
const network = readJson("kanoonai.network.json");
const actions = readJson("actions.json");
const agentCard = readJson("agent.json");

check("manifest conforms (networks/front_man/hocon/peer_policy)", () => assert.deepEqual(validateManifest(manifest), []));
check("network conforms (agents, instructions, references)", () => assert.deepEqual(validateNetwork(network), []));
check("manifest points at the real network file", () => assert.equal(manifest.networks[0].hocon, "kanoonai.network.json"));
check("front_man is a real agent in the network", () => assert.ok(network.tools.some(a => a.name === manifest.networks[0].front_man)));
check("agent.json card matches manifest/network", () => {
  assert.equal(agentCard.manifest, "agent-manifest.json");
  assert.equal(agentCard.network, "kanoonai.network.json");
  assert.equal(agentCard.runtime, "runtime/runtime.js");
});
check("actions.json matches runtime site actions", () => {
  for (const a of actions.actions) assert.ok(callSiteAction(a.name, a.name === "explain_document" ? { documentId: "nda" } : a.name === "draft_document" ? { documentId: "nda" } : {}));
});
check("8 templates, 6 languages", () => { assert.equal(listDocuments().length, 8); assert.equal(listLanguages().length, 6); });
check("routeIntent picks rent / freelance / NDA", () => {
  assert.equal(routeIntent("rent agreement for my flat").documentId, "rent_agreement");
  assert.equal(routeIntent("freelance contract for a client").documentId, "freelance_contract");
  assert.equal(routeIntent("need an NDA, confidential").documentId, "nda");
  assert.equal(routeIntent("hello there").documentId, null);
});
check("generateDocument fills fields, no [TO FILL] when complete", () => {
  const d = generateDocument({ documentId: "rent_agreement", language: "en", partyA: "Asha Devi", partyB: "Rahul Kumar", amount: "₹12,000 per month", duration: "11 months", city: "Guwahati", date: "2026-12-15", detail: "2BHK flat" });
  assert.ok(d.text.includes("Asha Devi") && d.text.includes("₹12,000"));
  assert.deepEqual(d.missingFields, []);
  assert.ok(d.text.includes("not legal advice"));
});
check("missing fields are marked, never invented", () => {
  const d = generateDocument({ documentId: "loan_agreement", language: "hi" });
  assert.ok(d.missingFields.includes("partyA") && d.text.includes("[TO FILL: partyA]"));
  assert.ok(d.warnings.some(w => w.includes("Missing fields")));
  assert.ok(d.text.includes("समझौता प्रारूप")); // Hindi heading
  assert.ok(d.warnings.some(w => w.includes("clause body remains English"))); // honest localisation note
});
check("unknown document/language throws", () => {
  assert.throws(() => generateDocument({ documentId: "nope" }), /Unknown documentId/);
  assert.throws(() => generateDocument({ documentId: "nda", language: "xx" }), /Unknown language/);
});
check("runAgentNetwork: message-only routing + full trace", () => {
  const r = runAgentNetwork({ message: "I need a freelance contract", partyA: "Client Co", partyB: "Dev One", amount: "₹50,000", duration: "3 weeks", city: "Delhi", date: "2026-12-15", detail: "landing page" });
  assert.equal(r.ok, true);
  assert.equal(r.document.documentId, "freelance_contract");
  assert.deepEqual(r.trace.map(t => t.agent), ["kanoonai_front", "document_picker", "document_picker", "clause_builder", "language_agent", "risk_checker", "kanoonai_front"]);
});
check("runAgentNetwork: unroutable message asks, does not fake a draft", () => {
  const r = runAgentNetwork({ message: "asdf qwer" });
  assert.equal(r.ok, false); assert.equal(r.document, null);
});
check("deterministic: same input, same output", () => {
  const input = { documentId: "nda", partyA: "A", partyB: "B", duration: "2 years", detail: "product talks", date: "2026-12-15", city: "Pune" };
  assert.equal(generateDocument(input).text, generateDocument(input).text);
});
check("BYOK request builder: HTTPS only, key only in Authorization header", () => {
  const req = buildByokRequest({ baseUrl: "https://example.com/v1/", model: "m1", apiKey: "secret-key", prompt: "hi" });
  assert.equal(req.url, "https://example.com/v1/chat/completions");
  assert.equal(req.headers.Authorization, "Bearer secret-key");
  assert.ok(!JSON.stringify(req.body).includes("secret-key"));
  assert.throws(() => buildByokRequest({ baseUrl: "http://evil.example/v1", model: "m", prompt: "x" }), /HTTPS/);
});
check("validate* catch broken inputs", () => {
  assert.ok(validateManifest({}).length > 0);
  assert.ok(validateNetwork({ tools: [{ name: "x", function: { description: "d" }, instructions: "i", tools: ["ghost"] }], metadata: { description: "d" } }).some(e => e.includes("ghost")));
});
check("index.html wires interface + runtime + manifest", () => {
  const html = readFileSync(join(root, "index.html"), "utf8");
  for (const s of ["app.js", "agent-manifest.json", "kanoonai.network.json", "Draft with agents"]) assert.ok(html.includes(s), s);
});

console.log(`\nAll ${passed} checks passed.`);
