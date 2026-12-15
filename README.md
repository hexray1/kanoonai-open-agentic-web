# KanoonAI — Open Agentic Website

An **open agentic website** for the [Cognizant Open Agentic Web Challenge](https://cognizant-agenticweb.devpost.com/):
a legal-document agent network published as plain JSON, running entirely in the visitor's browser.

**Built by Pankach Ray, solo founder of Infinex (India)** — one of 25 AI products including KanoonAI
(legal documents), Aurevon (AI workspace) and ZINGO (Telegram). This open-source demo ships **8 document
templates** and **6 languages** locally; it is a working slice of the KanoonAI idea, not a claim about
the full product. No users or revenue are claimed.

## What it does

Tell the front agent what you need ("rent agreement for my flat"), pick a language, fill the parties —
five agents (front, document picker, clause builder, language, risk checker) draft the document locally,
show their trace, and add a signing checklist and plain-language risk notes. Missing fields are marked
`[TO FILL]` — never invented. Drafts are templates for discussion, **not legal advice**.

Templates: rent agreement, freelance contract, NDA, affidavit, personal loan, employment offer,
partnership MoU, legal notice outline.
Languages (headings + disclaimer localised; clause body English in this demo, stated honestly in the UI):
English, हिन्दी, অসমীয়া, বাংলা, தமிழ், తెలుగు.

## How it follows the open agentic web specification (MVP Profile 0.3)

| Requirement | This site |
|---|---|
| Public `.json` describing an agent network + capabilities | `kanoonai.network.json` (Neuro SAN-style data model: agents with `function.description`, `instructions`, `tools`, JSON-Schema inputs) + `agent.json` card |
| Manifest | `agent-manifest.json` — networks (`name`, `front_man`, `hocon`), LLM/BYOK metadata, `peer_policy: consent`, `allowed_peers: []` |
| Runtime that runs the network in the browser | `runtime/runtime.js` — zero-dependency ES module; validates manifest/network, routes intent, delegates front → specialists, returns trace + draft |
| Interface for users/agents | `index.html` + `app.js`; other agents use `actions.json` site actions or `window.OpenAgenticWeb.run/callTool` |
| Optional LLM/key configuration | BYOK panel: visitor's own OpenAI-compatible router (e.g. Mozilla Otari); key stays in their tab, sent only to their router. Local path needs no key and no server |
| Peer linking | `links.json` (no peers bound by default) + consent policy; `.well-known/agent-card.json` discovery card |
| Agent interacts with the website | Drafting updates the page draft, checklist, risks and trace live; copy/download actions |

## Run it

```bash
npm run serve        # python3 -m http.server 8080
# open http://127.0.0.1:8080/
npm test             # node tests/run-tests.mjs — conformance + behaviour checks
```

Any static HTTPS host works (Vercel/GitHub Pages/Netlify). `vercel.json` adds CORS headers so other
agent sites can fetch the public JSON. No build step, no backend, no dependencies.

## Privacy & safety

- Drafting is 100% local: names/amounts typed in the form never leave the page.
- BYOK key is held in the tab only, attached only to the router URL the visitor entered (HTTPS enforced).
- No peer site is contacted by default; peer policy is explicit consent.
- Every draft carries a "not legal advice — lawyer review before signing" disclaimer, localised.

## Licence

MIT — see `LICENSE`. Everything here is open source, as the challenge requires.
