import Link from "next/link";
import { getSavedItems } from "@/lib/api-client";

export default async function SavedPage() {
  const saved = await getSavedItems();

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl bg-background px-6 py-8 text-foreground lg:px-8">
      <Link className="text-sm text-muted" href="/">
        &lt; Today Brief
      </Link>
      <h1 className="mt-3 text-3xl font-semibold">Saved Items</h1>

      <section className="mt-8 rounded-lg border border-border bg-surface p-6">
        {saved.items.length === 0 ? (
          <p className="text-muted">
            Saved signals will appear here once the save interaction is wired.
          </p>
        ) : (
          <div className="grid gap-4">
            {saved.items.map((item) => (
              <Link href={`/signals/${item.signalId}`} key={item.id}>
                {item.signal.title}
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
