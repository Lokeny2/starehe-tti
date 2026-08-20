// src/components/leader-message.tsx
import Image from "next/image";

export function LeaderMessage({
  name,
  role,
  paragraphs,
}: {
  name: string;
  role: string;
  paragraphs: string[];
}) {
  return (
    <article className="relative overflow-hidden rounded-2xl border border-line bg-white p-8">
      {/* decorative only — empty alt so screen readers skip it */}
      <Image
        src="/logos/sbc-crest.png"
        alt=""
        width={180}
        height={210}
        aria-hidden
        className="pointer-events-none absolute -right-6 -top-6 opacity-[0.06]"
      />
      <div className="relative space-y-4 text-ink-soft">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <footer className="relative mt-6 border-t border-line pt-4">
        <p className="font-semibold text-ink">{name}</p>
        <p className="text-sm text-ink-soft">{role}</p>
      </footer>
    </article>
  );
}