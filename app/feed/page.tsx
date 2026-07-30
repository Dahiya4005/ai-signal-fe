import Link from "next/link";
import { getSignals } from "@/lib/api-client";

export default async function FeedPage() {
  const feed = await getSignals();

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl bg-background px-6 py-8 text-foreground lg:px-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link className="text-sm text-muted" href="/">
            &lt; Today Brief
          </Link>
          <h1 className="mt-3 text-3xl font-semibold">Signal Feed</h1>
        </div>
        <p className="text-sm text-muted">Sorted by {feed.filters.sort}</p>
      </div>

      <div className="mt-8 grid gap-4">
        {feed.items.map((signal) => (
          <Link
            className="rounded-lg border border-border bg-surface p-6 transition hover:bg-background"
            href={`/signals/${signal.id}`}
            key={signal.id}
          >
            <p className="text-sm font-medium text-muted">
              {signal.sourceCredibility} / confidence {signal.confidence}
            </p>
            <h2 className="mt-2 text-xl font-semibold">{signal.title}</h2>
            <p className="mt-3 text-muted">{signal.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {signal.topics.map((topic) => (
                <span
                  className="rounded-md border border-border px-2 py-1 text-xs"
                  key={topic}
                >
                  {topic}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
