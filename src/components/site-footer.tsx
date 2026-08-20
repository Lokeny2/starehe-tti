import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail, ChevronRight } from "lucide-react";

const QUICK = [["/", "Home"], ["/admissions", "Admissions"], ["/programs", "Programs"],
               ["/partners", "Partners"], ["/news", "News & Events"]] as const;

export function SiteFooter() {
  return (
    <footer className="bg-gradient-to-r from-mint-700 to-mint-600 text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <h2 className="text-lg font-semibold">Contact Us</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3"><MapPin size={18} className="mt-0.5 shrink-0" />
              General Waruinge Street, Starehe, Nairobi, Kenya. P.O. Box 30178 00100 GPO, Nairobi</li>
            <li className="flex gap-3"><Phone size={18} className="shrink-0" />
              <a href="tel:+254723391467" className="hover:underline">+254 723 391 467</a> (Dean)</li>
            <li className="flex gap-3"><Mail size={18} className="shrink-0" />
              <a href="mailto:info@stareheboyscentre.ac.ke" className="hover:underline">info@stareheboyscentre.ac.ke</a></li>
          </ul>
        </div>

        <div className="text-center">
          <Image src="/logos/sbc-crest.png" alt="" width={70} height={82} className="mx-auto" />
          <p className="mt-4 text-sm">
            To provide care and education for boys in need and inspire them to transform into
            productive and exemplary members of society.
          </p>
        </div>

        <div className="md:justify-self-end">
          <h2 className="text-lg font-semibold">Quick Links</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {QUICK.map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="inline-flex items-center gap-2 hover:underline">
                  <ChevronRight size={16} />{label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/20 px-5 py-6 text-center text-sm">
        <p className="italic font-medium">
          Starehe Boys&apos; Centre is a charitable institution established in 1959 under the
          Children and Young Persons Act and registered under the Society&apos;s Act.
        </p>
        <p className="mt-3 opacity-90">
          Starehe Technical Training Institute © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}