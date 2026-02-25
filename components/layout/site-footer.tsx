import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { brand } from "@/lib/theme";

const links = [
  { label: "Home", href: "/" },
  { label: "Properties", href: "/properties" },
  { label: "Agents", href: "/agents" },
  { label: "Sell", href: "/sell" },
  { label: "Book Viewing", href: "/inquiry" },
  { label: "Resources", href: "/blog" },
];

export function SiteFooter() {
  return (
    <footer className="border-t bg-slate-950 text-slate-100">
      <div className="container-tight py-14">
        <div className="grid gap-10 lg:grid-cols-4">
          <div className="space-y-4 lg:col-span-2">
            <p className="font-heading text-2xl text-white">{brand.name}</p>
            <p className="max-w-lg text-sm text-slate-300">
              Verified listings, strategic pricing, and expert advisory for buyers, renters, and sellers.
            </p>
            <div className="grid gap-2 text-sm text-slate-300">
              <p className="flex items-center gap-2"><Phone className="h-4 w-4" /> {brand.phone}</p>
              <p className="flex items-center gap-2"><Mail className="h-4 w-4" /> {brand.email}</p>
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {brand.address}</p>
            </div>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">Quick links</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">Newsletter</h3>
            <p className="text-sm text-slate-300">Weekly market brief and new listings.</p>
            <form className="space-y-2">
              <input
                type="email"
                placeholder="Work email"
                className="h-10 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 text-sm text-white placeholder:text-slate-400"
              />
              <button className="h-10 w-full rounded-xl bg-amber-400 text-sm font-semibold text-slate-900 transition hover:bg-amber-300">
                Subscribe
              </button>
            </form>
            <div className="flex gap-3 pt-2">
              {[Facebook, Instagram, Linkedin].map((Icon, index) => (
                <span key={index} className="rounded-full border border-slate-700 p-2 text-slate-300">
                  <Icon className="h-4 w-4" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

