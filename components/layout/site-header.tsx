"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Mail, MapPin, Menu, Phone, Scale, X } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { usePropertyStore } from "@/lib/store";
import { brand } from "@/lib/theme";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/agents", label: "Agents" },
  { href: "/sell", label: "Sell" },
  { href: "/inquiry", label: "Book Viewing" },
  { href: "/blog", label: "Resources" },
  { href: "/contact", label: "Contact" },
  { href: "/neighborhoods", label: "Areas" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const favoritesCount = usePropertyStore((state) => state.favorites.length);
  const compareCount = usePropertyStore((state) => state.compare.length);
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
      <div className="hidden border-b bg-slate-950 text-slate-200 lg:block">
        <div className="container-tight flex h-10 items-center justify-between text-xs">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5"><Phone className="h-3.5 w-3.5 text-amber-300" />{brand.phone}</span>
            <span className="inline-flex items-center gap-1.5"><Mail className="h-3.5 w-3.5 text-amber-300" />{brand.email}</span>
            <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-amber-300" />{brand.address}</span>
          </div>
          <span>{brand.hours}</span>
        </div>
      </div>
      <div className="container-tight flex h-20 items-center justify-between">
        <Link href="/" className="font-heading text-2xl tracking-tight text-slate-900">
          Apex <span className="text-amber-700">Real Estate</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium text-slate-600 transition hover:text-slate-950",
                pathname === item.href && "text-slate-950"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Heart className="h-4 w-4" />
                Saved {favoritesCount > 0 && <span>({favoritesCount})</span>}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href="/favorites">Open favorites</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/properties">Browse listings</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="outline" asChild>
            <Link href="/properties?view=compare" className="gap-2">
              <Scale className="h-4 w-4" /> Compare ({compareCount})
            </Link>
          </Button>
          <ThemeToggle />
          <Button asChild>
            <Link href="/inquiry">Inquire</Link>
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="lg:hidden" aria-label="Menu">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <div className="flex items-center justify-between pt-2">
              <span className="font-heading text-xl">Apex Real Estate</span>
              <Button size="icon" variant="ghost" onClick={() => setOpen(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            <nav className="mt-8 grid gap-4">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-xl px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-100",
                    pathname === item.href && "bg-slate-100 text-slate-950"
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <Link href="/favorites" onClick={() => setOpen(false)} className="rounded-xl px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-100">
                Favorites ({favoritesCount})
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

