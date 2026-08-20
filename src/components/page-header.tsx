import Link from "next/link";

export function PageHeader({ crumb, title, subtitle }: {
  crumb: string; title: string; subtitle: string;
}) {
  return (
    <div className="bg-mint-200">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <p className="text-sm text-ink-soft">
          <Link href="/" className="hover:underline">Home</Link> / {crumb}
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-2 text-ink-soft">{subtitle}</p>
      </div>
    </div>
  );
}