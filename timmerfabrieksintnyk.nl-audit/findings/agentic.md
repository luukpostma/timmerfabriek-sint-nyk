# Agent-readiness findings: timmerfabrieksintnyk.nl (audit only, checked 2026-11-28)

## Lighthouse Agentic Browsing
Not runnable: PSI HTTP 429 (daily quota, mobile and desktop, no API key). Fraction X/N unavailable. Re-run with a Google API key.
Paths that would add a counted audit: publish a valid /llms.txt (currently 404, audit dropped as not-applicable); WebMCP tools and ai-catalog.json are optional.

## Agent-UX heuristic (separate from Lighthouse): 96/100, complete (contact page)
- Accessibility tree present, 254 nodes, 38 interactive, 0 unnamed interactive.
- 12 semantic landmarks, 0 div-onclick widgets, 5 nav toggles with aria-expanded="false" at load (correct initial state; runtime toggling not verified).
- Issue: 1 input without accessible label (-4).

## Findings
P1 Contact form inputs rely on placeholder only (#first-name, #last-name, #email, #phone have placeholders; check for real <label for>). Fix: ensure a visible or programmatic label for every field, including the one the check flagged, and the hCaptcha/message field.
P1 Content-Signal not repeated in named bot groups (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot). Per RFC 9309 a named group is read alone. Impact is low because those groups are Disallow: / anyway. Cloudflare-managed block, edit only in Cloudflare settings.
P1 WAF treatment inconsistent with robots.txt: ClaudeBot UA gets HTTP 403, GPTBot UA gets 200 despite Disallow (robots is advisory, no WAF block). Claude-User and ChatGPT-User get 200. UA-string probes only, not verified-bot behaviour. Decide intent and align WAF rules.
P2 No /llms.txt (404), optional.
P2 No Markdown delivery (no Accept: text/markdown, no alternate link, /index.md 404), opportunity only.
P2 No WebMCP (0 registerTool, 0 forms annotated). The Web3Forms form posts cross-origin with hCaptcha, so a WebMCP tool would not be able to pass the captcha; low value. WebMCP is a W3C Community Group draft, not a standard (checked 2026-09-23).
P3 No ai-catalog.json, api-catalog, OAuth, A2A, UCP files: not applicable for a brochure site (404 returns real 404, no soft-404).
Passes: server-rendered (711 words without JS), robots.txt 200 (33 groups), real 404 status, no search crawlers blocked at root.

## Access policy lines
- Training: blocked in robots.txt (GPTBot, ClaudeBot, anthropic-ai, Claude-Web, Google-Extended, Applebot-Extended, CCBot, Bytespider, Amazonbot, meta-externalagent, etc.); Content-Signal ai-train=no. ClaudeBot also WAF-blocked (403); GPTBot not.
- Search: allowed (User-agent: * Allow: /, search=yes). Search crawlers not blocked at root.
- User-triggered agents: not blocked in robots.txt, 200 for ChatGPT-User and Claude-User UAs. Vendor behaviour: Claude-User honours robots, ChatGPT-User may not apply, Perplexity-User and Google-Agent generally ignore.
- ai-input signal is not declared (neither granted nor restricted); use=reference.

## Standards status notes (vendor-matrix checked 2026-09-23)
Content-Signal: Cloudflare CC0 policy plus IETF draft, preference not enforcement, Google says it does not act on it. WebMCP: W3C CG draft. ai-catalog.json (ARD 1.0): draft, Lighthouse 13.5 treats absence as not applicable. llms.txt: community proposal.
No ranking, citation or traffic effects are implied.

## Notes
Page rendered by the scripts; no sandbox warning was reported. The Web3Forms access key in the form is the public form ID (by design); not a finding.
