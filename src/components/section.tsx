// src/components/section.tsx
export function Section({
  label,
  title,
  children,
  tone = "paper",
}: {
  label?: string;
  title: string;
  children: React.ReactNode;
  tone?: "paper" | "mint";
}) {
  return (
    <section className={tone === "mint" ? "bg-mint-50" : "bg-paper"}>
      <div className="mx-auto max-w-5xl px-4 py-14 sm:py-20">
        {label && (
          <p className="text-sm font-medium text-mint-700">{label}</p>
        )}
        <h2 className="mt-2 text-2xl font-semibold text-ink sm:text-3xl">{title}</h2>
        <div className="mt-6 space-y-4 text-ink-soft">{children}</div>
      </div>
    </section>
  );
}