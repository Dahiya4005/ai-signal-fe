import { getHealth, getStreak } from "@/lib/api-client";

const phaseItems = [
  "Two repo skeleton",
  "Next.js product shell",
  "NestJS API health routes",
  "Streak API contract",
  "Worker process stub",
  "Docker scaffolding",
];

const upcomingApiGroups = [
  "Today brief",
  "Signal feed",
  "Signal detail",
  "Saved items",
  "Copilot conversations",
  "Admin curation",
];

export default async function Home() {
  const [health, streak] = await Promise.all([getHealth(), getStreak()]);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="border-b border-border bg-surface">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-8 lg:px-8">
          <nav className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-muted">AI Signal</p>
              <h1 className="mt-2 text-3xl font-semibold text-foreground">
                Phase 0 Control Room
              </h1>
            </div>
            <div className="inline-flex w-fit items-center gap-2 rounded-md border border-border bg-background px-3 py-2 text-sm text-muted">
              <span className="h-2 w-2 rounded-full bg-success" />
              Backend {health.status}
            </div>
          </nav>

          <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
            <div className="rounded-lg border border-border bg-background p-6">
              <p className="text-sm font-medium text-muted">Build target</p>
              <h2 className="mt-3 text-2xl font-semibold">
                Trusted daily AI signal for builders, PMs, and curious learners.
              </h2>
              <p className="mt-4 max-w-3xl text-base text-muted">
                This shell proves the repo split, API boundary, backend health,
                and streak surface before we add ingestion, curation, and AI
                processing.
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
          {["Today Brief", "Feed", "Copilot", "Saved", "Admin"].map((item) => (
            <button
              className="flex w-full items-center justify-between rounded-md border border-border bg-surface px-4 py-3 text-left text-sm font-medium"
              key={item}
            >
              {item}
              <span aria-hidden="true">&gt;</span>
            </button>
          ))}
        </aside>

        <div className="grid gap-6">
          <section className="rounded-lg border border-border bg-surface p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium text-muted">Phase 0</p>
                <h2 className="mt-1 text-xl font-semibold">
                  Implementation Plan
                </h2>
              </div>
              <p className="text-sm text-muted">API: {health.service}</p>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {phaseItems.map((item) => (
                <div
                  className="rounded-md border border-border bg-background p-4"
                  key={item}
                >
                  <p className="text-sm font-medium">{item}</p>
                  <p className="mt-2 text-sm text-muted">In progress</p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-lg border border-border bg-surface p-6">
              <p className="text-sm font-medium text-muted">Streak API</p>
              <div className="mt-4 grid grid-cols-7 gap-2">
                {streak.weeklyActivity.map((day) => (
                  <div
                    className="flex min-h-16 flex-col justify-between rounded-md border border-border bg-background p-2"
                    key={day.date}
                  >
                    <span className="text-xs text-muted">
                      {day.date.slice(5)}
                    </span>
                    <span
                      className={
                        day.checkedIn
                          ? "h-3 w-3 rounded-full bg-success"
                          : "h-3 w-3 rounded-full bg-border"
                      }
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-border bg-surface p-6">
              <p className="text-sm font-medium text-muted">Next API groups</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {upcomingApiGroups.map((group) => (
                  <span
                    className="rounded-md border border-border bg-background px-3 py-2 text-sm"
                    key={group}
                  >
                    {group}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
