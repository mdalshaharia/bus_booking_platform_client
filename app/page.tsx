import { ArrowRight, Bus } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { label: "Seats held", value: "—" },
  { label: "Trips today", value: "—" },
  { label: "API", value: "Online" },
];

export default function HomePage() {
  return (
    <div className="min-h-dvh bg-muted/40">
      <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-8">
          <span className="flex items-center gap-2 text-lg font-semibold text-foreground">
            <Bus className="size-5 text-primary" />
            BusTix
          </span>
          <span className="rounded-full border px-3 py-1 text-xs font-medium text-muted-foreground">
            PWA
          </span>
        </div>
      </header>

      <main className="mx-auto grid max-w-5xl gap-6 p-4 sm:p-8">
        <section className="rounded-xl border bg-card p-6 shadow-sm">
          <div className="grid gap-4">
            <h1 className="text-2xl font-semibold tracking-tight text-card-foreground">
              Find your next bus
            </h1>
            <p className="text-muted-foreground">
              Search intercity routes, pick your seat, and pay securely.
            </p>
            <div>
              <Button>
                Search trips
                <ArrowRight />
              </Button>
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-xl border bg-card p-6 shadow-sm">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="mt-1 text-2xl font-semibold text-card-foreground">{stat.value}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
