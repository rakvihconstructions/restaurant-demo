"use client";

import Link from "next/link";
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { DEFAULT_BRAND_LOGO } from "@/components/brand";
import { DEFAULT_SITE_CONTENT, useHydrated, useStore } from "@/lib/store";

export function SiteFooter() {
  const hydrated = useHydrated();
  const tenantLogos = useStore((s) => s.tenantLogos);
  const storedContent = useStore((s) => s.siteContent);
  const content = hydrated && storedContent ? storedContent : DEFAULT_SITE_CONTENT;
  const logoUrl = (hydrated && tenantLogos["neela"]) || DEFAULT_BRAND_LOGO;

  return (
    <footer className="mt-8 rounded-t-[32px] border-t border-white/[0.08] bg-gradient-to-b from-[#17111c] to-[#0d0a08] text-[#faf3ea] sm:mt-10">
      <div className="mx-auto max-w-[1380px] px-5 pb-28 pt-9 sm:px-8 sm:pt-11 lg:pb-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-block" aria-label={content.name}>
              <img
                src={logoUrl}
                alt={content.name}
                className="h-14 w-auto object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.65)]"
              />
            </Link>
            <p className="mt-4 max-w-sm text-[14.5px] leading-relaxed text-[#b8afa6]">
              {content.tagline}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/menu"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-gradient-to-r from-[#f5a623] to-[#f7941d] px-5 text-[13.5px] font-extrabold text-[#140e0a] shadow-[0_8px_22px_-6px_rgba(245,166,35,0.55)] transition hover:brightness-105"
              >
                Explore Menu <ArrowUpRight className="size-4" />
              </Link>
              <Link
                href="/visit"
                className="inline-flex h-10 items-center rounded-full border border-white/15 bg-white/[0.04] px-5 text-[13.5px] font-bold text-[#faf3ea] transition hover:border-[#f5a623]/40 hover:bg-white/[0.08]"
              >
                Visit &amp; Contact
              </Link>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#f5a623]">Explore</p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#c4b9ae]">
              <li><Link href="/" className="transition hover:text-[#f5a623]">Home</Link></li>
              <li><Link href="/about" className="transition hover:text-[#f5a623]">About Us</Link></li>
              <li><Link href="/menu" className="transition hover:text-[#f5a623]">Menu Showcase</Link></li>
              <li><Link href="/visit" className="transition hover:text-[#f5a623]">Visit &amp; Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#f5a623]">Location &amp; Hours</p>
            <ul className="mt-4 space-y-3 text-[14px] text-[#c4b9ae]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-[#f5a623]" />
                <span>{content.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 size-4 shrink-0 text-[#f5a623]" />
                <span>{content.hours}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="size-4 shrink-0 text-[#f5a623]" />
                <span className="font-mono text-[#faf3ea]">{content.phone}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5 text-[12.5px] text-[#8d8277]">
          <span>© 2026 {content.name}. All rights reserved.</span>

          <a
            href="https://www.rakvih.in"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 font-semibold text-[#b8afa6] transition-all duration-300 hover:text-[#facc15] hover:drop-shadow-[0_0_12px_rgba(250,204,21,0.95)]"
          >
            <span>Designed &amp; Developed by:-</span>
            <span className="font-extrabold tracking-wide text-[#f5a623] transition-all duration-300 group-hover:text-[#fde047]">
              Rakvih
            </span>
          </a>

          <Link href="/admin" className="font-semibold text-[#c4b9ae] transition hover:text-[#f5a623]">
            Staff &amp; Admin Portal →
          </Link>
        </div>
      </div>
    </footer>
  );
}
