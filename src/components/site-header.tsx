"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/admissions", label: "Admissions" },
  { href: "/partners", label: "Partners" },
  { href: "/news", label: "News & Events" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <Image src="/logos/sbc-crest.png" alt="Starehe Boys' Centre crest"
                 width={44} height={52} priority />
          <span className="hidden leading-tight sm:block">
            <span className="block text-sm font-semibold">Starehe Technical Training Institute</span>
            <span className="block text-xs text-ink-soft">Starehe Boys&apos; Centre</span>
          </span>
        </Link>

        <nav className="ml-auto hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}
              className={cn("rounded-full px-3 py-2 text-sm text-ink-soft hover:bg-mint-100 hover:text-ink",
                pathname === n.href && "bg-mint-100 font-medium text-ink")}>
              {n.label}
            </Link>
          ))}
          <a href="/portal" className="ml-2 rounded-full bg-mint-600 px-4 py-2 text-sm font-medium text-paper hover:bg-mint-700">
            Student Portal
          </a>
        </nav>

        <button onClick={() => setOpen(!open)} aria-label="Menu" className="ml-auto lg:hidden">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-line px-5 pb-4 lg:hidden">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}
                  className="block border-b border-line py-3 text-sm">{n.label}</Link>
          ))}
          <a href="/portal" className="mt-3 block rounded-full bg-mint-600 px-4 py-2 text-center text-sm text-paper">
            Student Portal
          </a>
        </nav>
      )}
    </header>
  );
}