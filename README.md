# Portfolio Chatbot

An accessible, full-stack sample project by **Venkata Lakshmi Kothapalli** (Full Stack Developer) — a chat bubble for a portfolio site that answers questions about her **skills, experience, projects, education, and contact details**. It uses transparent, rule-based intent matching over a curated knowledge base: **no external AI service, and no generated facts** — every answer comes verbatim from the knowledge base, unknown questions get an honest "I don't know" fallback, and sensitive topics (salary, work authorization, personal details) are deflected to email instead of being speculated about.

![Architecture diagram](docs/architecture.svg)

```mermaid
flowchart LR
  A[Visitor question<br/>chat bubble / suggestion chips] --> B[Normalize + weighted<br/>keyword intent matching]
  B --> C{Known intent?}
  C -->|yes| D[Answer from curated<br/>knowledge base + links]
  C -->|specific project| E[Project detail +<br/>GitHub link]
  C -->|unknown| F[Honest fallback<br/>suggest topics / email]
  C -->|salary · visa · personal| G[Deflect to email<br/>vlakshmik1106@gmail.com]
  D --> H[Follow-up chips +<br/>helpful feedback]
  E --> H
```

## Features
- **12 intents** (greeting, skills, React/stack, experience, projects, education, certifications, contact, location, accessibility, testing, thanks) plus **per-project detail** answers for 18 sample projects with GitHub links
- **Explainable matching**: every response returns the matched `intent`, a `confidence` score, and the exact `matched` keywords — longer keyword matches weigh more, so "Tell me about your experience" beats a stray short keyword
- **Honesty by design**: unknown questions return a fallback that says so plainly (never a guessed fact); salary / work-authorization / personal questions deflect to email; the knowledge base contains only her actual stack and public career facts (United States location, no invented tools)
- **Conversation state**: per-conversation history, follow-up suggestion chips after every answer, helpful / not-helpful feedback, and aggregate stats (asked, fallback, deflected, by-intent) so unanswered topics are visible
- **Accessible chat UI** (WCAG-minded): `role="log"` + `aria-live` announcements, labelled input, suggestion chips as real buttons, typing indicator, visible focus outlines, text metadata (not colour alone)
- **Input guardrails**: empty messages and messages over 500 characters are rejected with 400

## Tech stack
React.js, TypeScript, JavaScript, HTML5, CSS3, Node.js (REST APIs), Jest/React Testing Library/Playwright-ready structure, WCAG accessibility, Git/GitHub. The runnable demo uses zero-install Node (built-in `http` + test runner) so it works with no `npm install`; `src/` holds the React/TypeScript chat-bubble component. In production the knowledge base would move to MySQL/SQL Server or a CMS so answers can be edited without a deploy, and conversation stats would feed a small analytics view.

## Run it
```bash
node server/server.js   # http://localhost:3018
npm test                # 13 tests, zero install needed
```

## API
- `GET /api/summary` → profile, suggested questions, intent list, project count, stats
- `GET /api/projects` → the 18 sample projects with GitHub URLs
- `POST /api/chat` `{message, conversationId?}` → `{answer, intent, confidence, matched, followUps, links, conversationId}`; 400 for empty/over-long messages
- `POST /api/feedback` `{helpful}` → updated helpful / not-helpful counters
- `GET /api/health`

## Honest limits
Keyword matching is not language understanding: paraphrases outside the keyword lists fall back honestly rather than answering. The knowledge base is curated by hand, so it must be updated when facts change. Conversation history and stats are in-memory and reset on restart; no visitor data is stored beyond the running process. Those limits are stated, not hidden.

## Author
Venkata Lakshmi Kothapalli — Full Stack Developer, United States. Contact: vlakshmik1106@gmail.com · Portfolio: https://venkata-lakshmi-kothapalli.netlify.app/
