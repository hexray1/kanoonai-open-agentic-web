# Devpost submission draft — KanoonAI Open Agentic Website
(Deployed 15 Dec 2026. Live: https://kanoonai-open-agentic-web.vercel.app · Repo: https://github.com/hexray1/kanoonai-open-agentic-web · Replace [YOUTUBE URL] after Sir records video. Truthful only.)

**Project name:** KanoonAI — Legal Documents as an Open Agent Network
**Tagline:** A legal-document agent network published as JSON, running entirely in your browser — no server, no sign-up, no key.
**Public URL:** https://kanoonai-open-agentic-web.vercel.app
**GitHub repo (MIT):** https://github.com/hexray1/kanoonai-open-agentic-web
**Video:** [YOUTUBE URL] (<2 min, entrant explaining)

## Inspiration
In India, everyday legal documents — rent agreements, freelance contracts, NDAs, affidavits — are
still copied from random internet formats or skipped entirely, because a lawyer visit feels heavy
for a small need. I am Pankach Ray, solo founder of Infinex (India), building 25 AI products
including KanoonAI for legal documents. The Open Agentic Web asks: what if a website itself
publishes its agents as open JSON, so any person — or any other agent — can discover and use them
right in the browser? KanoonAI is my answer for legal documents.

## What it does
You describe your need in plain words ("rent agreement for my flat"). A front agent routes it to a
document-picker, a clause-builder drafts from an open template using only the fields you gave
(missing fields are marked [TO FILL], never invented), a language agent localises headings and the
disclaimer (English, Hindi, Assamese, Bengali, Tamil, Telugu in this demo), and a risk-checker adds
a signing checklist and plain-language warnings. You see the full agent trace, then copy or download
the draft. Eight templates ship in this open demo: rent, freelance, NDA, affidavit, personal loan,
offer letter, partnership MoU, legal-notice outline. Every draft says clearly: template, not legal
advice, lawyer review before signing.

## How we built it
Standard open web tech only: HTML/CSS/JS, no build step, no backend, no dependencies.
`agent-manifest.json` declares the network (name, front_man, hocon location), BYOK metadata and a
consent peer policy. `kanoonai.network.json` is the resolved network definition in the Neuro SAN
data model (agents with function descriptions, instructions, tools, JSON-Schema inputs).
`runtime/runtime.js` validates the manifest/network, runs front → specialists deterministically in
the browser, and exposes site actions (`actions.json`, `window.OpenAgenticWeb`) so other agents can
call the same capabilities. An optional BYOK panel lets visitors polish a draft with their own
OpenAI-compatible router (e.g. Mozilla Otari); their key stays in their tab. `links.json` and
`.well-known/agent-card.json` provide peer/discovery metadata; no peer is contacted without consent.
Built new during the submission period (December 2026). MIT licensed; tests in `tests/`.

## Challenges
Honesty in a legal product: the runtime must never invent a name, amount or date, and must not
pretend a localised heading is a full legal translation — so missing fields and localisation limits
are surfaced in the draft itself. Making conformance checkable: the page runs the same
manifest/network validators as the test suite and shows the result live.

## Accomplishments
A complete, coherent product experience (not just a proof of concept) that works with zero keys and
zero server cost, is inspectable like HTML source, and is callable by other agents through declared
site actions.

## What we learned
Agents-as-data changes the trust model: users and other agents can read exactly what each agent is
instructed to do before running it. Deterministic local execution is a feature for legal templates —
same input, same draft, auditable.

## What's next
More templates and full reviewed translations, a live peer link to another agentic website (with
consent), and MCP tool support — all staying open source.

## Built with
HTML, CSS, JavaScript (ES modules), JSON, Node (tests). Optional: Mozilla Otari / OpenAI-compatible BYOK.
