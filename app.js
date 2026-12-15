import { listDocuments, listLanguages, runAgentNetwork, routeIntent, buildByokRequest, validateManifest, validateNetwork, callSiteAction } from "./runtime/runtime.js";

const $ = (id) => document.getElementById(id);
const docSel = $("documentId"), langSel = $("language");
for (const d of listDocuments()) docSel.add(new Option(`${d.title} — ${d.audience}`, d.id));
for (const l of listLanguages()) langSel.add(new Option(l.label, l.code));
$("date").value = new Date().toISOString().slice(0, 10);

// Other agents / extensions can drive this site exactly like the UI does.
window.OpenAgenticWeb = { manifest: "agent-manifest.json", network: "kanoonai.network.json", run: runAgentNetwork, callTool: callSiteAction };

$("message").addEventListener("input", (e) => {
  const r = routeIntent(e.target.value);
  if (r.documentId) { docSel.value = r.documentId; $("reply").textContent = r.reply; }
});

function render(result) {
  $("reply").textContent = result.reply;
  $("trace").innerHTML = result.trace.map(t => `<li><b>${t.agent}</b> · ${t.action} — ${t.detail}</li>`).join("");
  if (!result.document) return;
  $("output").textContent = result.document.text;
  $("checklist").innerHTML = result.document.checklist.map(c => `<li>${c}</li>`).join("");
  $("risks").innerHTML = [...result.document.risks, ...result.document.warnings].map(c => `<li>${c}</li>`).join("");
}
$("draftBtn").addEventListener("click", () => {
  try {
    render(runAgentNetwork({
      message: $("message").value, documentId: docSel.value, language: langSel.value,
      partyA: $("partyA").value, partyB: $("partyB").value, amount: $("amount").value,
      duration: $("duration").value, city: $("city").value, date: $("date").value, detail: $("detail").value,
    }));
  } catch (err) { $("reply").textContent = "Error: " + err.message; }
});
$("copyBtn").addEventListener("click", async () => { await navigator.clipboard.writeText($("output").textContent); $("reply").textContent = "Draft copied."; });
$("downloadBtn").addEventListener("click", () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([$("output").textContent], { type: "text/plain" }));
  a.download = `kanoonai-${docSel.value}.txt`; a.click(); URL.revokeObjectURL(a.href);
});
$("byokBtn").addEventListener("click", async () => {
  const status = $("byokStatus");
  try {
    const req = buildByokRequest({ baseUrl: $("byokUrl").value, model: $("byokModel").value, apiKey: $("byokKey").value,
      prompt: "Polish this legal template draft for clarity. Keep every [TO FILL] marker. Do not add legal advice.\n\n" + $("output").textContent });
    status.textContent = "Calling your router… (your key goes only there)";
    const res = await fetch(req.url, { method: req.method, headers: req.headers, body: JSON.stringify(req.body) });
    if (!res.ok) throw new Error(`Router replied ${res.status}`);
    const data = await res.json();
    const text = data.choices?.[0]?.message?.content;
    if (!text) throw new Error("Router reply had no text");
    $("output").textContent = text; status.textContent = "Polished by your LLM. Review before use — not legal advice.";
  } catch (err) { status.textContent = "BYOK error: " + err.message + " (the local draft above still works with no key)"; }
});

// Show the published network + run the conformance self-check in-page.
(async () => {
  try {
    const [manifest, network] = await Promise.all([
      fetch("agent-manifest.json").then(r => r.json()),
      fetch("kanoonai.network.json").then(r => r.json()),
    ]);
    $("agents").innerHTML = network.tools.map(a => `<li><b>${a.name}</b> — ${a.function.description}</li>`).join("");
    const errors = [...validateManifest(manifest), ...validateNetwork(network)];
    $("selfcheck").textContent = errors.length
      ? "Self-check FAILED: " + errors.join("; ")
      : `Self-check passed: manifest + network conform (front agent: ${manifest.networks[0].front_man}, peer policy: ${manifest.peer_policy}).`;
  } catch (err) {
    $("selfcheck").textContent = "Self-check could not fetch the JSON files (open via a local server, not file://): " + err.message;
  }
})();
