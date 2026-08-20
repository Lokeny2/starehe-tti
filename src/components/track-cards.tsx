// src/components/track-cards.tsx
import Link from "next/link";
import { ArrowRight, Calculator, Code2 } from "lucide-react";

const TRACKS = [
  {
    slug: "cpa",
    title: "CPA Track",
    icon: Calculator,
    summary:
      "Start your professional accounting journey with the KASNEB Foundation Course, then continue the remaining CPA levels at university.",
    pills: ["KASNEB Foundation", "Financial Accounting", "Business Law", "Economics"],
  },
  {
    slug: "technology",
    title: "Full-Stack Development & AI Literacy",
    icon: Code2,
    summary:
      "Build modern web applications from the ground up and learn how to work responsibly with AI tools.",
    pills: ["HTML", "CSS", "JavaScript", "Version Control", "React.js", "Node.js", "MongoDB", "AI Literacy"],
  },
];

export function TrackCards() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="text-sm font-medium text-mint-700">Career tracks</p>
          <h2 className="mt-1 text-3xl font-semibold tracking-tight">Choose your path</h2>
        </div>
        <Link href="/programs" className="hidden text-sm font-medium text-mint-700 hover:underline sm:block">
          View all programs
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {TRACKS.map((track) => {
          const Icon = track.icon;
          return (
            <div
              key={track.slug}
              className="group flex flex-col rounded-2xl border border-line bg-paper p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-mint-100 text-mint-700">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-xl font-semibold">{track.title}</h3>
                </div>
              </div>

              <p className="mt-4 flex-1 text-ink-soft">{track.summary}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {track.pills.map((pill) => (
                  <span key={pill} className="rounded-full bg-mint-50 px-3 py-1 text-xs font-medium text-mint-700">
                    {pill}
                  </span>
                ))}
              </div>

              <Link
                href={`/programs/${track.slug}`}
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-mint-700 hover:underline"
              >
                Learn more <ArrowRight size={16} />
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}
