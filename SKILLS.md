# AI Signal Frontend — Agent Skills

Companion to `AGENTS.md`. Apply these on every frontend task.

## Product UI Thinking

- AI Signal is a work-focused intelligence app, not a marketing landing page.
- Prioritize scanability: title, source, trust, impact, audience, and "why it matters".
- Let users move quickly between brief, feed, detail, saved, copilot, and admin review.
- Use empty/loading/error states that preserve the page layout.
- Avoid decorative UI that competes with the information.

## API Integration

- Keep REST access in `lib/api-client.ts` until a domain grows enough to deserve `lib/<domain>/`.
- Frontend should consume stable `/v1` backend APIs only.
- Use mock fallback data only to keep Phase 0 development moving when the backend is down.
- Do not call LLM providers, scraping targets, X/GitHub/Reddit APIs, or company blogs from the browser.

## Documentation Comments

Add comments only where they help a reviewer understand intent:

- JSDoc exported `lib/` functions when behavior or API shape is not obvious.
- Short block comments for multi-step UI flows such as save/check-in/copilot submit if they coordinate retries, optimistic state, or fallback behavior.
- Line comments for non-obvious trust/source-display decisions.

Avoid comments that restate JSX or TypeScript.

## Verification

Before finishing frontend changes:

```bash
make check
```

Equivalent npm commands:

```bash
npm run lint
npm run typecheck
npm run build
```

