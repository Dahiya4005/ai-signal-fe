import Link from "next/link";

export default function CopilotPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl bg-background px-6 py-8 text-foreground lg:px-8">
      <Link className="text-sm text-muted" href="/">
        &lt; Today Brief
      </Link>
      <h1 className="mt-3 text-3xl font-semibold">AI News Copilot</h1>

      <section className="mt-8 rounded-lg border border-border bg-surface p-6">
        <p className="text-muted">
          The backend mock conversation endpoints are ready. The next UI slice
          will add a client-side chat composer and citation rendering.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {[
            "What changed in AI agents today?",
            "Explain this for a beginner",
            "What could I build from today's news?",
            "What are the risks?",
          ].map((prompt) => (
            <button
              className="rounded-md border border-border bg-background p-3 text-left text-sm"
              key={prompt}
            >
              {prompt}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
