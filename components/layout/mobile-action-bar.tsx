import Link from "next/link";
import { MessageCircle, PhoneCall, SendHorizontal } from "lucide-react";
import { brand } from "@/lib/theme";

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t bg-white/95 p-2 backdrop-blur lg:hidden">
      <div className="grid grid-cols-3 gap-2">
        <a
          href={`tel:${brand.phone}`}
          className="inline-flex h-11 items-center justify-center gap-1 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700"
        >
          <PhoneCall className="h-4 w-4" /> Call
        </a>
        <a
          href={`https://wa.me/${brand.whatsapp.replace(/\D/g, "")}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-11 items-center justify-center gap-1 rounded-xl border border-emerald-200 bg-emerald-50 text-sm font-semibold text-emerald-700"
        >
          <MessageCircle className="h-4 w-4" /> WhatsApp
        </a>
        <Link
          href="/inquiry"
          className="inline-flex h-11 items-center justify-center gap-1 rounded-xl bg-slate-900 text-sm font-semibold text-white"
        >
          <SendHorizontal className="h-4 w-4" /> Inquire
        </Link>
      </div>
    </div>
  );
}

