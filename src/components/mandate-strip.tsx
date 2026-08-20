import { GraduationCap, Users, HandHeart } from "lucide-react";

const MANDATE = [
  {
    icon: GraduationCap,
    title: "Gain real skills",
    body: "Professional qualifications you carry into university and beyond, not a filler course.",
  },
  {
    icon: Users,
    title: "Lead the younger boys",
    body: "You guide and mentor those coming up through the Centre, especially the Grade 10s finding their feet.",
  },
  {
    icon: HandHeart,
    title: "Serve the Centre",
    body: "You show up for the Centre on days that matter, such as Grade 10 admission, the way senior students once showed up for you.",
  },
];

export function MandateStrip() {
  return (
    <section className="bg-mint-50 border-y border-line">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-mint-700">
            What we ask of you
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink">
            Three things every gentleman here is here to do
          </h2>
        </div>

        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {MANDATE.map(({ icon: Icon, title, body }) => (
            <li
              key={title}
              className="rounded-2xl border border-line bg-paper p-6 shadow-sm"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-mint-100 text-mint-700">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
