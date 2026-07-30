import Link from "next/link";
import { notFound } from "next/navigation";
import { getSignal } from "@/lib/api-client";

type SignalDetailPageProps = {
  params: Promise<{
    signalId: string;
  }>;
};

export default async function SignalDetailPage({
  params,
}: SignalDetailPageProps) {
  const { signalId } = await params;
  const signal = await getSignal(signalId);

  if (!signal) {
    notFound();
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl bg-background px-6 py-8 text-foreground lg:px-8">
      <Link className="text-sm text-muted" href="/feed">
        &lt; Feed
      </Link>

      <section className="mt-6 rounded-lg border border-border bg-surface p-6">
        <p className="text-sm font-medium text-muted">
          {signal.signalType} / {signal.trustLevel} / confidence{" "}
          {signal.confidence}
        </p>
        <h1 className="mt-3 text-3xl font-semibold">{signal.title}</h1>
        <p className="mt-4 text-muted">{signal.summary}</p>
      </section>

      <section className="mt-6 grid gap-4">
        {[
          ["Why it matters", signal.whyItMatters],
          ["Builder impact", signal.builderImpact],
          ["Beginner explanation", signal.beginnerExplanation],
          ["Technical breakdown", signal.technicalBreakdown],
        ].map(([title, body]) => (
          <div className="rounded-lg border border-border bg-surface p-5" key={title}>
            <h2 className="text-lg font-semibold">{title}</h2>
            <p className="mt-2 text-muted">{body}</p>
          </div>
        ))}
      </section>

      <section className="mt-6 rounded-lg border border-border bg-surface p-5">
        <h2 className="text-lg font-semibold">Sources</h2>
        <div className="mt-3 grid gap-3">
          {signal.sources.map((source) => (
            <a
              className="rounded-md border border-border bg-background p-3 text-sm"
              href={source.url}
              key={source.id}
              rel="noreferrer"
              target="_blank"
            >
              {source.name} / {source.type}
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
