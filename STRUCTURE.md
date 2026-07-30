# AI Signal Frontend — Structure

This repo contains the Next.js app for AI Signal.

## Runtime Shape

```text
Next.js app       user-facing UI and admin UI
Backend REST API  `/v1` endpoints from ai-signal-be
Clerk             auth/session boundary (planned)
```

## Folder Map

```text
app/
├── page.tsx                    # Today brief
├── feed/page.tsx               # Signal feed and filters
├── signals/[signalId]/page.tsx # Signal detail
├── saved/page.tsx              # Saved/read-later items
├── copilot/page.tsx            # Interactive Q&A
├── admin/page.tsx              # Curation queue
├── layout.tsx                  # Root metadata/global shell
└── globals.css                 # Tailwind v4 tokens and global styles

lib/
└── api-client.ts               # Backend REST client, response types, mock fallback
```

## Current Product Screens

- Today brief: daily summary, streak, top signals.
- Feed: latest signals with trust/source metadata.
- Signal detail: summaries for different audiences and source context.
- Saved: read-later list.
- Copilot: chat UI over AI Signal context.
- Admin: pending curation review.

## Ownership Rules

- Routes can fetch data and compose UI, but reusable logic should move to `lib/` or components.
- Keep backend response types close to the API client until the app grows.
- Shared UI primitives should be introduced deliberately, ideally through shadcn-style components when installed.
- The frontend never owns source ingestion, trust scoring, summarization, queues, or provider integrations.

