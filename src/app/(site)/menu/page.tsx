"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Clock, MapPin } from "lucide-react";
import { DietMark } from "@/components/ui";
import { MenuBrowser } from "@/components/site/menu-browser";

function MenuContent() {
  const params = useSearchParams();
  const initialQuery = params.get("q") ?? "";

  return (
    <div className="mx-auto max-w-[1120px] px-4 pb-14 pt-6 sm:px-8 sm:pt-10">
      {/* Simple, Understated Fine-Dining Menu Header */}
      <header className="text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9a9086]">
          Coastal Indian Kitchen
        </p>

        <h1 className="mt-2.5 font-display text-[40px] italic leading-[1.05] tracking-[-0.02em] text-[#f5efe6] sm:text-[54px]">
          The Dining Menu
        </h1>

        <p className="mx-auto mt-3 max-w-lg text-[14px] leading-relaxed text-[#9a9086]">
          Heirloom recipes from Mangalore, Cochin &amp; Goa — fresh-pressed coconut milk, hand-ground spices, and charcoal-fired coastal catch.
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] text-[#847a70]">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-3.5 text-[#a69b90]" />
            12:00 – 15:30 · 18:30 – 23:30
          </span>
          <span className="hidden text-white/10 sm:inline">·</span>
          <span className="inline-flex items-center gap-3.5">
            <span className="inline-flex items-center gap-1.5">
              <DietMark diet="veg" /> Veg
            </span>
            <span className="inline-flex items-center gap-1.5">
              <DietMark diet="nonveg" /> Non-Veg
            </span>
            <span className="inline-flex items-center gap-1.5">
              <DietMark diet="egg" /> Egg
            </span>
          </span>
          <span className="hidden text-white/10 sm:inline">·</span>
          <Link href="/visit" className="inline-flex items-center gap-1 text-[#c9bfb4] transition hover:text-[#f5efe6]">
            <MapPin className="size-3.5" /> Indiranagar, 12th Main
          </Link>
        </div>
      </header>

      <div className="mt-8 sm:mt-10">
        <MenuBrowser variant="web" initialQuery={initialQuery} onOpenCart={() => {}} />
      </div>
    </div>
  );
}

export default function MenuPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-[#0d0a08]" />}>
      <MenuContent />
    </Suspense>
  );
}
