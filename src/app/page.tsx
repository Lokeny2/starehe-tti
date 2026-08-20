import Image from "next/image";
import Link from "next/link";
import { MandateStrip } from "@/components/mandate-strip"
import { TrackCards } from "@/components/track-cards";

export default function Home() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2">
        <div>
          <p className="inline-block rounded-full bg-mint-100 px-3 py-1 text-xs font-medium text-mint-700">
            Starehe Boys&apos; Centre
          </p>
          <h1 className="mt-4 text-5xl font-semibold leading-[1.05] tracking-tight">
            Six months between KCSE and university — spent well.
          </h1>
          <p className="mt-5 text-lg text-ink-soft">
            Starehe Technical Training Institute equips Form 4 leavers with professional skills
            while they lead, mentor and serve the Centre that raised them.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/admissions" className="rounded-full bg-mint-600 px-6 py-3 text-sm font-medium text-paper hover:bg-mint-700">
              Join the next intake
            </Link>
            <Link href="/programs" className="rounded-full border border-mint-600 px-6 py-3 text-sm font-medium text-mint-700 hover:bg-mint-50">
              Explore the tracks
            </Link>
          </div>
        </div>

        <Image src="/photos/cohort-2026.jpg" alt="The 2026 cohort outside Starehe Boys' Centre hall"
               width={1456} height={819} priority
               className="rounded-2xl border border-line object-cover shadow-sm" />
      </section>
      <MandateStrip />
      <TrackCards />
      {/* tracks, mandate strip, partners, news, CTA */}
    </>
  );
}