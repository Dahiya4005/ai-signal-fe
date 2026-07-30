import Link from "next/link";
import { getHealth, getStreak, getTodayBrief } from "@/lib/api-client";

export default async function Home() {
  const [health, streak, brief] = await Promise.all([
    getHealth(),
    getStreak(),
    getTodayBrief(),
  ]);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="border-b border-border bg-surface">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-8 lg:px-8">
          <nav className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-muted">AI Signal</p>
              <h1 className="mt-2 text-3xl font-semibold text-foreground">
                {brief.headline}
              </h1>
            </div>
            <div className="inline-flex w-fit items-center gap-2 rounded-md border border-border bg-background px-3 py-2 text-sm text-muted">
              <span className="h-2 w-2 rounded-full bg-success" />
              API {health.status}
            </div>
          </nav>

          <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
            <div className="rounded-lg border border-border bg-background p-6">
              <p className="text-sm font-medium text-muted">Daily question</p>
              <h2 className="mt-3 text-2xl font-semibold">
                {brief.quickQuestion}
              </h2>
              <p className="mt-4 max-w-3xl text-base text-muted">
                A source-grounded brief for builders who want signal without
                living inside social feeds.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-background p-6">
              <p className="text-sm font-medium text-muted">Current streak</p>
              <div className="mt-3 flex items-end gap-2">
                <span className="text-4xl font-semibold">
                  {streak.currentStreakDays}
                </span>
                <span className="pb-1 text-sm text-muted">days</span>
              </div>
              <p className="mt-3 text-sm text-muted">
                {streak.hasCheckedInToday
                  ? "Daily learning action completed."
                  : "No check-in recorded today."}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-6 px-6 py-8 lg:grid-cols-[260px_1fr] lg:px-8">
        <aside className="space-y-3">
          {[
            ["Today Brief", "/"],
            ["Feed", "/feed"],
            ["Copilot", "/copilot"],
            ["Saved", "/saved"],
            ["Admin", "/admin"],
          ].map(([item, href]) => (
            <Link
              className="flex w-full items-center justify-between rounded-md border border-border bg-surface px-4 py-3 text-left text-sm font-medium"
              href={href}
              key={item}
            >
              {item}
              <span aria-hidden="true">&gt;</span>
            </Link>
          ))}
        </aside>

        <div className="grid gap-4">
          {brief.topSignals.map((signal) => (
            <Link
              className="rounded-lg border border-border bg-surface p-6 transition hover:bg-background"
              href={`/signals/${signal.id}`}
              key={signal.id}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm font-medium text-muted">
                    {signal.signalType} / {signal.trustLevel}
                  </p>
                  <h2 className="mt-2 text-xl font-semibold">{signal.title}</h2>
                </div>
                <span className="rounded-md border border-border px-3 py-1 text-sm text-muted">
                  {signal.importanceScore}
                </span>
              </div>
              <p className="mt-4 text-muted">{signal.summary}</p>
              <p className="mt-4 text-sm font-medium">
                Builder impact: {signal.builderImpact}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
