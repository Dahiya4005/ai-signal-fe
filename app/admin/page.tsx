import Link from "next/link";
import { getPendingCurationItems } from "@/lib/api-client";

export default async function AdminPage() {
  const curation = await getPendingCurationItems();

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl bg-background px-6 py-8 text-foreground lg:px-8">
      <Link className="text-sm text-muted" href="/">
        &lt; Today Brief
      </Link>
      <h1 className="mt-3 text-3xl font-semibold">Curation Queue</h1>

      <section className="mt-8 grid gap-4">
        {curation.items.map((signal) => (
          <div
            className="rounded-lg border border-border bg-surface p-6"
            key={signal.id}
          >
            <p className="text-sm font-medium text-muted">
              {signal.trustLevel} / confidence {signal.confidence}
            </p>
            <h2 className="mt-2 text-xl font-semibold">{signal.title}</h2>
            <p className="mt-3 text-muted">{signal.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-md border border-border px-3 py-2 text-sm">
                Approve endpoint ready
              </span>
              <span className="rounded-md border border-border px-3 py-2 text-sm">
                Reject endpoint ready
              </span>
              <span className="rounded-md border border-border px-3 py-2 text-sm">
                Regenerate endpoint ready
              </span>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
