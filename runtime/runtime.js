// KanoonAI Open Agentic Web runtime — deterministic, browser-first, zero dependencies.
// Runs the published agent network (kanoonai.network.json) entirely in the visitor's
// browser. No server, no key required for the local demo path. An optional BYOK
// OpenAI-compatible router (e.g. Mozilla Otari) can be configured by the visitor;
// their key stays in their browser and is only sent to the router they choose.
// Spec profile: Minimum Viable Specification for a Worldwide Agentic Web, MVP 0.3
// (https://github.com/cognizant-ai-labs/agentic-web)

export const LANGUAGES = {
  en: { code: "en", label: "English", heading: "Agreement Draft", parties: "Between", disclaimer: "This is a template draft for discussion, not legal advice. Please get it reviewed by a qualified lawyer before signing." },
  hi: { code: "hi", label: "हिन्दी (Hindi)", heading: "समझौता प्रारूप", parties: "के बीच", disclaimer: "यह चर्चा के लिए एक टेम्पलेट प्रारूप है, कानूनी सलाह नहीं। हस्ताक्षर करने से पहले किसी योग्य वकील से इसकी समीक्षा करवाएँ।" },
  as: { code: "as", label: "অসমীয়া (Assamese)", heading: "চুক্তিৰ খচৰা", parties: "মাজত", disclaimer: "এইটো আলোচনাৰ বাবে এটা টেমপ্লেট খচৰা, আইনী পৰামৰ্শ নহয়। স্বাক্ষৰ কৰাৰ আগতে এজন যোগ্য অধিবক্তাৰ দ্বাৰা পৰ্যালোচনা কৰাওক।" },
  bn: { code: "bn", label: "বাংলা (Bengali)", heading: "চুক্তির খসড়া", parties: "মধ্যে", disclaimer: "এটি আলোচনার জন্য একটি টেমপ্লেট খসড়া, আইনি পরামর্শ নয়। স্বাক্ষর করার আগে একজন যোগ্য আইনজীবী দিয়ে পর্যালোচনা করান।" },
  ta: { code: "ta", label: "தமிழ் (Tamil)", heading: "ஒப்பந்த வரைவு", parties: "இடையே", disclaimer: "இது விவாதத்திற்கான டெம்ப்ளேட் வரைவு, சட்ட ஆலோசனை அல்ல. கையெழுத்திடுவதற்கு முன் தகுதியான வழக்கறிஞரிடம் மதிப்பாய்வு செய்யவும்." },
  te: { code: "te", label: "తెలుగు (Telugu)", heading: "ఒప్పందం ముసాయిదా", parties: "మధ్య", disclaimer: "ఇది చర్చ కోసం టెంప్లేట్ ముసాయిదా, చట్టపరమైన సలహా కాదు. సంతకం చేసే ముందు అర్హత కలిగిన న్యాయవాదితో సమీక్షించండి." },
};

export const TEMPLATES = {
  rent_agreement: {
    id: "rent_agreement", title: "Rent Agreement", audience: "Landlords and tenants in India",
    purpose: "Record rent, deposit, duration and house rules for a rented home or shop.",
    keywords: ["rent", "tenant", "landlord", "house", "flat", "shop rent", "kiraya"],
    clauses: [
      "The Landlord ({partyA}) agrees to let the premises to the Tenant ({partyB}) for a period of {duration}.",
      "Monthly rent is {amount}, payable on or before the 7th day of each month.",
      "A refundable security deposit, if any, will be recorded in writing and returned after deducting lawful dues.",
      "The Tenant shall keep the premises in good condition and shall not sublet without written permission.",
      "Either party may end this agreement with one month's written notice, unless both agree otherwise in writing.",
      "Disputes will first be resolved by discussion; failing that, courts at {city} shall have jurisdiction.",
    ],
    checklist: ["Full names and ID details of both parties", "Exact property address", "Rent amount, deposit and due date", "Duration and notice period", "Signatures of both parties and two witnesses"],
    risks: ["Check local stamp-duty and registration rules for agreements of 11 months or more.", "Record the deposit amount in writing; never rely on a verbal promise."],
  },
  freelance_contract: {
    id: "freelance_contract", title: "Freelance Services Contract", audience: "Freelancers and their clients",
    purpose: "Fix scope, payment, revisions and ownership before work starts.",
    keywords: ["freelance", "client", "gig", "project work", "designer", "developer contract"],
    clauses: [
      "{partyA} (Client) engages {partyB} (Freelancer) for the work described as: {detail}.",
      "Total fee is {amount}. Payment schedule and milestones must be written below before work begins.",
      "The Freelancer will deliver within {duration} of receiving all inputs from the Client.",
      "Two rounds of reasonable revisions are included; extra work needs a written change note and extra fee.",
      "Ownership of final deliverables transfers to the Client only after full payment is received.",
      "Either party may end this contract with 7 days' written notice; completed work up to that date will be paid for.",
    ],
    checklist: ["Exact scope and deliverables", "Fee, advance and milestone dates", "Revision limit", "Ownership transfer condition", "Cancellation terms"],
    risks: ["Always take an advance before starting; write the amount here.", "Vague scope is the top cause of freelance disputes — be specific in {detail}."],
  },
  nda: {
    id: "nda", title: "Non-Disclosure Agreement (NDA)", audience: "Founders, freelancers and partners sharing private information",
    purpose: "Protect confidential information shared during talks or work.",
    keywords: ["nda", "confidential", "secret", "non disclosure", "non-disclosure"],
    clauses: [
      "{partyA} and {partyB} may share confidential information for the purpose of: {detail}.",
      "The receiving party shall keep confidential information private and use it only for that purpose.",
      "This duty lasts for {duration} from the date of signing.",
      "Information that is already public, or must be disclosed by law, is not confidential under this agreement.",
      "On request, the receiving party will return or delete confidential material.",
    ],
    checklist: ["What exactly is confidential", "Purpose of sharing", "How long secrecy lasts", "Signatures and date"],
    risks: ["An NDA does not protect an idea by itself; keep proof of what you shared and when."],
  },
  affidavit: {
    id: "affidavit", title: "Affidavit (General)", audience: "Anyone who must declare facts on oath",
    purpose: "Declare facts formally for offices, banks, schools or courts.",
    keywords: ["affidavit", "declaration", "oath", "declare", "shapath"],
    clauses: [
      "I, {partyA}, do hereby solemnly affirm and declare as follows.",
      "That {detail}.",
      "That the above statement is true to my knowledge and belief, and nothing material has been concealed.",
      "Verified at {city} on {date}.",
    ],
    checklist: ["Deponent's full name, age and address", "Exact facts being declared", "Stamp paper as per state rules", "Notary / oath commissioner attestation"],
    risks: ["False statements in an affidavit can attract legal penalties.", "Stamp value and format vary by state and purpose — confirm locally."],
  },
  loan_agreement: {
    id: "loan_agreement", title: "Personal Loan Agreement", audience: "Friends, family and small lenders",
    purpose: "Put a personal loan, repayment date and interest in writing.",
    keywords: ["loan", "borrow", "lend", "udhar", "money lent"],
    clauses: [
      "{partyA} (Lender) lends {amount} to {partyB} (Borrower) on {date}.",
      "The Borrower shall repay the full amount within {duration}.",
      "Interest, if any, is recorded here in writing: {detail}. If this line is blank, no interest is payable.",
      "Repayment will be made by bank transfer or written receipt so both sides have proof.",
      "If repayment is delayed, both parties will first discuss a revised date in writing.",
    ],
    checklist: ["Exact amount in figures and words", "Repayment date", "Interest — written or explicitly nil", "Proof of transfer", "Witness signature"],
    risks: ["Cash loans without proof are hard to recover — prefer bank transfer.", "Check whether lending at interest needs a money-lending licence in your state."],
  },
  employment_offer: {
    id: "employment_offer", title: "Employment Offer Letter", audience: "Small businesses hiring their first team members",
    purpose: "Confirm role, salary, start date and basic terms in writing.",
    keywords: ["job", "offer letter", "hire", "employee", "salary"],
    clauses: [
      "{partyA} is pleased to offer {partyB} the position described as: {detail}.",
      "Monthly salary / stipend is {amount}, payable by the last working day of each month.",
      "Start date: {date}. Probation period: {duration}, unless changed in writing.",
      "Working hours, leave and notice period will follow the written policy shared with this letter.",
      "This offer is valid for 7 days from {date} and is confirmed when both parties sign.",
    ],
    checklist: ["Role and responsibilities", "Salary and payment date", "Start date and probation", "Notice period", "Both signatures"],
    risks: ["Share the leave/notice policy in writing with the offer, not later."],
  },
  partnership_mou: {
    id: "partnership_mou", title: "Partnership / Collaboration MoU", audience: "Co-founders and collaborating businesses",
    purpose: "Record roles, money and decision rules before building together.",
    keywords: ["partner", "mou", "collaboration", "co-founder", "cofounder", "joint"],
    clauses: [
      "{partyA} and {partyB} agree to collaborate on: {detail}.",
      "Each party's role and contribution will be listed in writing below this MoU.",
      "Money invested, if any, is {amount} in total; ownership/share, if any, must be written explicitly.",
      "This MoU runs for {duration} and can be extended only in writing.",
      "Either party may exit with 30 days' written notice; shared assets and data will be divided as recorded in writing.",
      "Confidential information shared under this MoU stays private (see NDA template).",
    ],
    checklist: ["Roles of each partner", "Money and ownership in writing", "Decision-making rule", "Exit terms", "IP ownership"],
    risks: ["An MoU is usually not a full partnership deed — register properly when money or IP is involved."],
  },
  legal_notice: {
    id: "legal_notice", title: "Legal Notice (Draft Outline)", audience: "Anyone owed money or facing a broken promise",
    purpose: "Formally demand action within a deadline before approaching a court.",
    keywords: ["legal notice", "notice", "demand", "cheque bounce", "payment due"],
    clauses: [
      "On behalf of {partyA}, this notice is served to {partyB}.",
      "Facts: {detail}.",
      "You are called upon to resolve the above within {duration} of receiving this notice.",
      "Amount claimed, if any: {amount}.",
      "Failing resolution, {partyA} may pursue lawful remedies at {city} at your risk as to costs.",
    ],
    checklist: ["Exact facts with dates", "Amount claimed with proof", "Clear deadline", "Send by registered post / email and keep proof", "Lawyer review before sending"],
    risks: ["A legal notice is strongest when sent through a lawyer on letterhead.", "Keep postal/email proof of delivery."],
  },
};

const clean = (v) => (typeof v === "string" ? v.trim() : "");

export function listDocuments() {
  return Object.values(TEMPLATES).map(({ id, title, audience, purpose }) => ({ id, title, audience, purpose }));
}
export function listLanguages() { return Object.values(LANGUAGES); }

export function routeIntent(text = "") {
  const t = String(text).toLowerCase();
  let best = null, bestScore = 0;
  for (const tpl of Object.values(TEMPLATES)) {
    let score = 0;
    for (const k of tpl.keywords) if (t.includes(k)) score += k.length;
    if (score > bestScore) { best = tpl; bestScore = score; }
  }
  if (!best) return { documentId: null, confidence: 0, reply: "I can draft: " + listDocuments().map(d => d.title).join(", ") + ". Tell me which one you need, e.g. 'rent agreement for my flat'." };
  return { documentId: best.id, confidence: Math.min(1, bestScore / 12), reply: `That sounds like a ${best.title} — ${best.purpose} Fill the form and I will draft it locally in your browser.` };
}

export function generateDocument(input = {}) {
  const tpl = TEMPLATES[input.documentId];
  if (!tpl) throw new Error(`Unknown documentId: ${input.documentId}. Valid: ${Object.keys(TEMPLATES).join(", ")}`);
  const lang = LANGUAGES[input.language || "en"];
  if (!lang) throw new Error(`Unknown language: ${input.language}. Valid: ${Object.keys(LANGUAGES).join(", ")}`);
  const fields = {
    partyA: clean(input.partyA), partyB: clean(input.partyB), amount: clean(input.amount),
    duration: clean(input.duration), city: clean(input.city), date: clean(input.date), detail: clean(input.detail),
  };
  const missing = [];
  const fill = (s) => s.replace(/\{(\w+)\}/g, (_, k) => {
    if (fields[k]) return fields[k];
    if (!missing.includes(k)) missing.push(k);
    return `[TO FILL: ${k}]`;
  });
  const clauses = tpl.clauses.map(fill);
  const lines = [
    tpl.title.toUpperCase(), lang.heading, "",
    `${lang.parties}: ${fields.partyA || "[TO FILL: partyA]"}  •  ${fields.partyB || "[TO FILL: partyB]"}`,
    `Date: ${fields.date || "[TO FILL: date]"}   Place: ${fields.city || "[TO FILL: city]"}`,
    `Language of headings/disclaimer: ${lang.label} (clause body in English in this open-source demo — get a full translation reviewed before signing)`,
    "",
    ...clauses.map((c, i) => `${i + 1}. ${c}`),
    "",
    "Signatures:",
    `1) ${fields.partyA || "[TO FILL: partyA]"} __________________    Date: __________`,
    `2) ${fields.partyB || "[TO FILL: partyB]"} __________________    Date: __________`,
    "Witness 1: __________________    Witness 2: __________________",
    "",
    lang.disclaimer,
  ];
  return {
    documentId: tpl.id, title: tpl.title, language: lang.code,
    text: lines.join("\n"), clauses, checklist: tpl.checklist, risks: tpl.risks,
    missingFields: missing,
    warnings: [
      ...(missing.length ? [`Missing fields: ${missing.join(", ")} — the draft marks them [TO FILL].`] : []),
      "Template draft only, not legal advice. Lawyer review recommended before signing.",
      ...(lang.code !== "en" ? ["Only headings/disclaimer are localised in this demo; clause body remains English. Do not sign a translation you have not had reviewed."] : []),
    ],
  };
}

// Multi-agent run: front agent delegates to specialists, trace is shown in the UI
// so judges/users can see the network working. Deterministic local execution.
export function runAgentNetwork(request = {}) {
  const trace = [];
  const step = (agent, action, detail) => trace.push({ agent, action, detail });
  step("kanoonai_front", "receive", request.message ? `Message: "${String(request.message).slice(0, 120)}"` : "Structured form request");
  let documentId = request.documentId || null;
  if (!documentId && request.message) {
    const routed = routeIntent(request.message);
    step("document_picker", "route_intent", routed.reply);
    documentId = routed.documentId;
    if (!documentId) return { ok: false, reply: routed.reply, trace, document: null };
  }
  if (!documentId) return { ok: false, reply: routeIntent("").reply, trace, document: null };
  step("document_picker", "select", `Selected ${TEMPLATES[documentId]?.title || documentId}`);
  const doc = generateDocument({ ...request, documentId });
  step("clause_builder", "draft", `Built ${doc.clauses.length} clauses from the open template`);
  step("language_agent", "localise", `Headings/disclaimer in ${LANGUAGES[doc.language].label}`);
  step("risk_checker", "review", doc.warnings.join(" "));
  step("kanoonai_front", "respond", `Draft ready: ${doc.title}`);
  return { ok: true, reply: `Draft ready: ${doc.title}. ${doc.missingFields.length ? "Still to fill: " + doc.missingFields.join(", ") + "." : "All fields filled."}`, trace, document: doc };
}

// Site actions other agents / the page can call (declared in actions.json).
export const SITE_ACTIONS = {
  list_documents: { effect: "read", handler: () => listDocuments() },
  list_languages: { effect: "read", handler: () => listLanguages() },
  draft_document: { effect: "write-local", handler: (args = {}) => runAgentNetwork(args) },
  explain_document: { effect: "read", handler: ({ documentId } = {}) => {
    const t = TEMPLATES[documentId]; if (!t) throw new Error(`Unknown documentId: ${documentId}`);
    return { id: t.id, title: t.title, purpose: t.purpose, audience: t.audience, checklist: t.checklist, risks: t.risks };
  } },
};
export function callSiteAction(name, args = {}) {
  const a = SITE_ACTIONS[name];
  if (!a) throw new Error(`Unknown site action: ${name}. Valid: ${Object.keys(SITE_ACTIONS).join(", ")}`);
  return a.handler(args);
}

// Optional BYOK: build (do not send) an OpenAI-compatible chat request.
// The visitor's key is attached only to the router URL they themselves entered.
export function buildByokRequest({ baseUrl, model, apiKey, prompt } = {}) {
  if (!baseUrl || !model || !prompt) throw new Error("BYOK needs baseUrl, model and prompt");
  const url = String(baseUrl).replace(/\/+$/, "") + "/chat/completions";
  if (!/^https:\/\//.test(url) && !/^http:\/\/(localhost|127\.0\.0\.1)/.test(url)) throw new Error("BYOK router must be HTTPS (or localhost for development)");
  return {
    url, method: "POST",
    headers: { "Content-Type": "application/json", ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}) },
    body: { model, messages: [{ role: "user", content: String(prompt) }], temperature: 0.2 },
  };
}

// Conformance helpers (used by tests and the in-page self-check).
export function validateManifest(m) {
  const errors = [];
  if (!m || typeof m !== "object") return ["manifest is not an object"];
  if (!Array.isArray(m.networks) || !m.networks.length) errors.push("manifest.networks must be a non-empty array");
  for (const n of m.networks || []) {
    if (!n.name) errors.push("network missing name");
    if (!n.front_man) errors.push(`network ${n.name || "?"} missing front_man`);
    if (!n.hocon) errors.push(`network ${n.name || "?"} missing hocon (network definition location)`);
  }
  if (!("peer_policy" in m)) errors.push("manifest missing peer_policy");
  return errors;
}
export function validateNetwork(net) {
  const errors = [];
  if (!net || typeof net !== "object") return ["network is not an object"];
  if (!net.metadata?.description) errors.push("network.metadata.description missing");
  if (!Array.isArray(net.tools) || !net.tools.length) errors.push("network.tools (agents) must be a non-empty array");
  const names = new Set();
  for (const a of net.tools || []) {
    if (!a.name) errors.push("agent missing name");
    if (names.has(a.name)) errors.push(`duplicate agent name: ${a.name}`);
    names.add(a.name);
    if (!a.function?.description) errors.push(`agent ${a.name} missing function.description`);
    if (!a.instructions) errors.push(`agent ${a.name} missing instructions`);
  }
  for (const a of net.tools || []) for (const t of a.tools || []) {
    if (typeof t === "string" && !names.has(t) && !t.startsWith("http")) errors.push(`agent ${a.name} references unknown agent/tool: ${t}`);
  }
  return errors;
}
