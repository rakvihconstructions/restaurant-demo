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
    <div className="mx-auto max-w-[1160px] px-4 pb-12 pt-5 sm:px-8 sm:pt-8">
      {/* Fine-Dining Editorial Menu Masthead */}
      <header className="relative text-center">
        <div className="mx-auto flex max-w-md items-center justify-center gap-3 text-[11px] font-bold uppercase tracking-[0.26em] text-[#f5a623]">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#f5a623]/50" />
          <span>Coastal Indian Kitchen</span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#f5a623]/50" />
        </div>

        <h1 className="mt-3 font-display text-[44px] italic leading-[1.02] tracking-[-0.02em] text-[#faf3ea] sm:text-[62px]">
          The Dining Menu
        </h1>

        <p className="mx-auto mt-3 max-w-xl text-[14.5px] leading-relaxed text-[#b5aba0] sm:text-[15.5px]">
          Heirloom recipes from Mangalore, Cochin &amp; Goa — fresh-pressed coconut milk, hand-ground spice pastes, and charcoal-fired coastal catch prepared to order.
        </p>

        {/* Quiet Service Hours & Dietary Legend */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] text-[#9a8f85]">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-3.5 text-[#f5a623]" />
            Lunch 12:00 – 15:30 · Dinner 18:30 – 23:30
          </span>
          <span className="hidden text-white/15 sm:inline">|</span>
          <span className="inline-flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <DietMark diet="veg" /> Vegetarian
            </span>
            <span className="inline-flex items-center gap-1.5">
              <DietMark diet="nonveg" /> Non-Veg
            </span>
            <span className="inline-flex items-center gap-1.5">
              <DietMark diet="egg" /> Egg
            </span>
          </span>
          <span className="hidden text-white/15 sm:inline">|</span>
          <Link href="/visit" className="inline-flex items-center gap-1 font-semibold text-[#f5a623] hover:underline">
            <MapPin className="size-3.5" /> Indiranagar · 12th Main
          </Link>
        </div>
      </header>

      <div className="mt-7 sm:mt-9">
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
