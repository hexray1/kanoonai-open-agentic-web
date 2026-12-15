# BUILD STATUS — Cognizant Open Agentic Web Challenge

Updated: 15 Dec 2026 night — **DEPLOYED LIVE: https://kanoonai-open-agentic-web.vercel.app** (Vercel CLI prod, project kanoonai-open-agentic-web, GitHub connected). **Repo public MIT: https://github.com/hexray1/kanoonai-open-agentic-web** (18 files). Verified live 200: /, agent.json, kanoonai.network.json, agent-manifest.json, actions.json, .well-known/agent-card.json, runtime/runtime.js; CORS * on JSON. Tests rerun 29/29 pass. **Nothing submitted to Devpost yet, no video made — Sir's own <2min YouTube video still needed.**

## Verified from official sources (15 Dec 2026)

- Challenge: https://cognizant-agenticweb.devpost.com/ · Rules: https://cognizant-agenticweb.devpost.com/rules
- Spec: https://github.com/cognizant-ai-labs/agentic-web (Minimum Viable Specification, MVP Profile 0.3, 18 Nov 2026; challenge accepts 0.2/0.3)
- **Deadline: 11 Jan 2027, 8:00 am Pacific = 16:00 UTC = 21:30 IST (Monday)**. Judging 11–18 Jan 2027, winners ~19 Jan 2027.
- **Prizes:** 1st $5,000 cash + $1,500 Mozilla Otari credit + swag + social promotion; 2nd $3,000 + $750; 3rd $2,000 + $500; Employee $250 Otari credit.
- **India eligibility: YES.** Open to individuals at/above age of majority, teams, organisations.
  Excluded only: Brazil, Quebec, Russia, Crimea, Cuba, Iran, North Korea, OFAC-sanctioned regions,
  promotion entities/judges/conflicts. India is not excluded. Pankach Ray (DOB 27 Jul 2005, age 21) is eligible as an individual.
- Winners may need W-8BEN (non-US) + affidavit within 10 business days; prize within 60 days of forms.

## Submission requirements → status

| Requirement (official rules) | Status |
|---|---|
| Working open agentic website, standard web tech, conforms to spec | ✅ Built locally (see below); needs public URL |
| Public URL containing conforming `.json` agent network | ✅ LIVE https://kanoonai-open-agentic-web.vercel.app — all JSON endpoints verified 200 + CORS |
| `runtime` file running the network in browser | ✅ `runtime/runtime.js` (deterministic, zero-dep) |
| Interface for users/agents | ✅ `index.html`/`app.js` + `actions.json` + `window.OpenAgenticWeb` |
| Optional LLM/key config interface | ✅ BYOK panel (Otari/OpenAI-compatible, key stays in tab) |
| Agent interacts with website / callable by others | ✅ Live draft/checklist/trace; CORS headers in `vercel.json` for deploy |
| Text description | ✅ Draft ready: `SUBMISSION-DRAFT.md` |
| Screenshots (1+) | ❌ TODO from live URL (desktop + mobile) |
| **Video <2 min, public YouTube, project in browser, entrant explaining (NOT AI-generated voice)** | ❌ **TODO — Sir's own voice/face. Script ready: `VIDEO-SCRIPT.md`. Do not fake with AI voice.** |
| Register on Devpost ("Join Hackathon") + submit form | ❌ TODO (needs Sir's Devpost account action/approval) |
| If Otari used: account email + one problem faced | ⚠️ Only if Sir actually uses Otari — then state truthfully; do not invent |
| English materials (or translation) | ✅ All English |
| Free access for judges until judging ends (18 Jan 2027) | ⚠️ Keep deployed URL live through judging |
| New / significantly updated during submission period | ✅ Built 15 Dec 2026, inside 11 Nov 2026–11 Jan 2027 window; state this in submission |
| Open source | ✅ MIT, public repo https://github.com/hexray1/kanoonai-open-agentic-web |

Judging: Stage 1 pass/fail conformance, then equally weighted Technological Implementation, Design,
Potential Impact, Quality of the Idea.

## Built locally (`~/workspace/competitions/cognizant-agentic/`)

`index.html`, `styles.css`, `app.js` (interface) · `agent-manifest.json`, `kanoonai.network.json`,
`agent.json`, `actions.json`, `links.json`, `.well-known/agent-card.json` (agent network/discovery) ·
`runtime/runtime.js` (5-agent deterministic runtime: front → document_picker → clause_builder →
language_agent → risk_checker; 8 templates, 6 languages, intent routing, BYOK request builder,
manifest/network validators) · `tests/run-tests.mjs` · `README.md`, `LICENSE` (MIT), `package.json`,
`vercel.json` (CORS for public JSON), `SUBMISSION-DRAFT.md`, `VIDEO-SCRIPT.md`, this file.

Truthful scope: demo ships 8 templates / 6 languages locally (headings+disclaimer localised, clause
body English — stated in UI). KanoonAI product context (200 docs/79 languages, 25 Infinex products)
is background only; no users/revenue claimed anywhere.

## Remaining (in order)

1. **Sir approval** of concept + name (KanoonAI) — plan-first rule.
2. **Deploy public URL** (GitHub repo public + Vercel CLI per standing rule) — publishing needs Sir's per-step approval. Verify live: page, all JSON URLs, CORS, mobile.
3. **Screenshots** from the live URL (desktop + mobile, draft + trace visible).
4. **Sir's video** (<2 min, own voice, screen showing live site) → upload public on YouTube. Script in `VIDEO-SCRIPT.md`.
5. **Devpost**: register (Join Hackathon), fill submission from `SUBMISSION-DRAFT.md`, add URL + screenshots + YouTube link, submit **before 11 Jan 2027 21:30 IST** (aim ≥2 days early).
6. Keep site live/free through 18 Jan 2027 judging.

## Blockers

- Publishing/deploy + Devpost registration/submission + YouTube upload: external actions needing Sir's approval/account.
- Video must be Sir himself explaining — cannot be delegated or AI-voiced (rules + main page: "not AI generated").
- Optional upgrade before submit: vendor/adapt the reference nsDeploy runtime or add a live peer link for stronger Stage-1 conformance confidence; current runtime is original, spec-shaped, and self-checking, but judges' conformance check is theirs.
