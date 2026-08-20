// src/app/about/page.tsx
import Image from "next/image";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import {
  UNDER_THE_CENTRE,
  WHY_WE_EXIST,
  MANDATE,
  HOW_IT_RUNS,
} from "@/content/about";
import { LeaderMessage } from "@/components/leader-message";
import { DIRECTOR, DEAN } from "@/content/messages";

export const metadata = {
  title: "About | Starehe Technical Training Institute",
  description:
    "An institute of Starehe Boys' Centre, serving Form 4 leavers in the six months between KCSE and the August university intake.",
  openGraph: {
    title: "About | Starehe Technical Training Institute",
    description:
      "An institute of Starehe Boys' Centre, serving Form 4 leavers in the six months between KCSE and the August university intake.",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        crumb="About"
        title="About the Institute"
        subtitle="An institute of Starehe Boys' Centre, for the young men it has raised."
      />
      <Section label="Our home" title="Under the Centre">
        {UNDER_THE_CENTRE.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </Section>
      <Section tone="mint" label="The gap" title="Why the Institute exists">
        {WHY_WE_EXIST.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </Section>
      <Section label="Our mandate" title="Skills, leadership and service">
        <div className="grid gap-6 sm:grid-cols-3">
          {MANDATE.map((m) => (
            <div
              key={m.title}
              className="rounded-2xl border border-line bg-white p-6"
            >
              <h3 className="text-lg font-semibold text-ink">{m.title}</h3>
              <p className="mt-3 text-sm text-ink-soft">{m.body}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section
        tone="mint"
        label="Practicalities"
        title="How the six months run"
      >
        <dl className="divide-y divide-line rounded-2xl border border-line bg-white">
          {HOW_IT_RUNS.map((row) => (
            <div
              key={row.label}
              className="grid gap-1 p-5 sm:grid-cols-3 sm:gap-4"
            >
              <dt className="text-sm font-semibold text-ink">{row.label}</dt>
              <dd className="text-sm text-ink-soft sm:col-span-2">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </Section>
       <Section label="Welcome" title="From the Director and the Dean">
        <div className="grid gap-6 lg:grid-cols-2">
          <LeaderMessage {...DIRECTOR} />
          <LeaderMessage {...DEAN} />
        </div>
      </Section>
    </main>
  );
}

