<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# AI Signal Frontend — Agent Guide

This repo owns the Next.js UI for AI Signal. Build the actual product screens first: daily brief, signal feed/detail, saved items, copilot, onboarding, and admin review.

Primary context:
- `STRUCTURE.md` — app routes, shared code, and ownership
- `SKILLS.md` — documentation/commenting expectations
- `.cursor/rules/` — architecture and design rules

## Default Workflow

1. Read the relevant local Next guide in `node_modules/next/dist/docs/` before changing routing, data fetching, or config.
2. Search for existing route/component/API-client patterns before adding new ones.
3. Keep routes thin: compose data fetches and render UI; move reusable logic to `lib/` or components when it repeats.
4. Keep API access in `lib/api-client.ts` or domain service modules. Do not call backend URLs ad hoc from components.
5. Verify with `make check` before finishing.

## Layer Rules

```text
app/ pages and layouts  ->  components  ->  lib/services  ->  backend REST API
```

- `app/` owns route composition and server/client boundaries.
- `components/` should render reusable UI only.
- `lib/` owns API clients, pure helpers, mappers, and mock fallbacks.
- No LLM provider SDKs, scrape code, provider secrets, or private prompts belong in the frontend.

## Diff Budget

| Change | Target |
| --- | --- |
| UI tweak | 1-3 files |
| Existing screen feature | 3-8 files |
| New screen | route + focused components/API types |
| New dependency | `package.json` + one adapter/helper |

Pause and explain why if a change grows beyond 15 files.

## Commit Style

Use Conventional Commits:

```text
feat(feed): add signal trust filters
fix(brief): handle empty daily summary
chore(ci): add frontend pr checks
```

Do not add co-author trailers unless explicitly requested.
