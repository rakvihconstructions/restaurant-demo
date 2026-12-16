"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Building2,
  ChefHat,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  MapPin,
  Phone,
  Sparkles,
  Trees,
  Users,
  UtensilsCrossed,
  Wine,
} from "lucide-react";
import { DietMark } from "@/components/ui";
import { branches, restaurant } from "@/lib/data";
import { menu } from "@/lib/menu";
import { DEFAULT_SITE_CONTENT, useHydrated, useStore } from "@/lib/store";
import { cn, inr } from "@/lib/utils";

type HeroBanner = {
  id: string;
  image: string;
  mobileImage?: string;
  alt: string;
  label: string;
  href: string;
  badge?: string;
  eyebrow?: string;
  title?: string;
  highlight?: string;
  subtitle?: string;
  cta?: string;
};

const HERO_BANNERS: HeroBanner[] = [
  {
    id: "seafood-25-wide",
    image: "/img/Gemini_Generated_Image-8.png",
    mobileImage: "/img/Gemini_Generated_Image-4.png",
    alt: "Demo Restaurant — Flat 25% Off on all seafood and charcoal grilled dishes",
    label: "Flat 25% Off · Seafood & Grill",
    href: "/menu",
  },
  {
    id: "flagship-restaurant-banner",
    image: "/img/Twilight Glow at Demo Restaurant.png",
    mobileImage: "/img/Twilight Glow at Demo Restaurant.png",
    alt: "Demo Restaurant — Flagship twilight exterior and string-lit garden patio in Indiranagar",
    label: "Flagship Outlet · Indiranagar",
    href: "/visit",
    badge: "FLAGSHIP OUTLET · 12TH MAIN, INDIRANAGAR",
    eyebrow: "TWILIGHT PATIO & DINING ROOM",
    title: "STEP INTO",
    highlight: "WARM GOLDEN EVENINGS",
    subtitle:
      "Dark marble, warm timber, and a string-lit garden verandah built for unhurried coastal dining.",
    cta: "VISIT & HOURS",
  },
  {
    id: "feast-50-wide",
    image: "/img/Gemini_Generated_Image-9.png",
    mobileImage: "/img/Gemini_Generated_Image-5.png",
    alt: "Demo Restaurant — Flat 50% Off on all biryanis, grand thalis and tandoor feasts",
    label: "Flat 50% Off · Biryanis & Thalis",
    href: "/menu",
  },
  {
    id: "live-kitchen-banner",
    image: "/img/chef-flame.jpg",
    mobileImage: "/img/chef-flame.jpg",
    alt: "Demo Restaurant — Open charcoal hearth and live fire kitchen",
    label: "Inside Our Live Kitchens",
    href: "/about",
    badge: "OPEN CULINARY WORKSHOPS · 4 LIVE STATIONS",
    eyebrow: "CHARCOAL HEARTH & CLAY-POT PASS",
    title: "CRAFTED OVER",
    highlight: "450°C LIVE FIRE",
    subtitle:
      "Tamarind-wood grills, seasoned earthenware curries, and fresh-ground coastal spices finished to order.",
    cta: "EXPLORE KITCHENS",
  },
  {
    id: "combo-dessert-wide",
    image: "/img/Gemini_Generated_Image-7.png",
    mobileImage: "/img/Gemini_Generated_Image-6.png",
    alt: "Demo Restaurant — Special combo offer, free dessert with every combo meal",
    label: "Free Dessert · Combo Meals",
    href: "/menu",
  },
];

const BRANCH_HIGHLIGHTS: Record<string, { style: string; summary: string }> = {
  b1: {
    style: "Restored 1960s Bungalow",
    summary: "Double-height teak dining room, forty-year-old rain tree verandah, and our flagship open charcoal hearth.",
  },
  b2: {
    style: "Waterfront Sunset Terrace",
    summary: "Open-air coastal deck overlooking the Arabian Sea with live grill counters and evening tasting tables.",
  },
  b3: {
    style: "Brass & Wine Lounge",
    summary: "Intimate slatted-brass dining room, curated coastal wine wall, and late-evening botanical cocktail bar.",
  },
  b4: {
    style: "Botanical Courtyard",
    summary: "Lush indoor-outdoor garden room designed for long Sunday lunches, family feasts, and private gatherings.",
  },
};

const KITCHENS = [
  {
    title: "Charcoal & Tandoor Hearth",
    station: "Live Fire Kitchen",
    lead: "Tandoor Chef Ramesh Gowda",
    image: "/img/chef-flame.jpg",
    desc: "Seasoned clay tandoors and tamarind-wood coal pits running at 450°C for blistered coastal grills and smoky breads.",
  },
  {
    title: "The Open Chef's Pass",
    station: "Clay-Pot & Plating Line",
    lead: "Head Chef Vikram Menon",
    image: "/img/chef-plating.jpg",
    desc: "Every curry is slow-simmered in seasoned earthenware and finished to order under warm copper pass lamps.",
  },
  {
    title: "Morning Spice & Prep Larder",
    station: "6:00 AM Daily Prep",
    lead: "Sous Chef Fatima Sheikh",
    image: "/img/chopping.jpg",
    desc: "Whole Tellicherry pepper, sun-dried Byadagi chillies, cold-pressed coconut milk, and fresh morning catch prepped from scratch.",
  },
  {
    title: "Botanical Coastal Bar",
    station: "Craft Cocktail Studio",
    lead: "Head Bartender Tenzin Dorje",
    image: "/img/bar.jpg",
    desc: "House-infused kokum shrubs, curry-leaf distillations, smoked palm jaggery syrups, and cellar-aged coastal pairings.",
  },
];

function branchStatusStyle(status: (typeof branches)[number]["status"]) {
  if (status === "open") {
    return {
      label: "Open Now",
      cls: "border-[#34d399]/35 bg-[#0f2920]/90 text-[#6ee7b7]",
      dot: "bg-[#34d399]",
    };
  }
  if (status === "closing-soon") {
    return {
      label: "Evening Service",
      cls: "border-[#f7675b]/40 bg-[#320b1b]/90 text-[#ff9b8f]",
      dot: "bg-[#f7675b]",
    };
  }
  return {
    label: "Reopening Soon",
    cls: "border-[#e4cbd1]/30 bg-[#240a16]/90 text-[#f6ebe8]",
    dot: "bg-[#ff8e83]",
  };
}

export default function RestaurantHome() {
  const hydrated = useHydrated();
  const storedContent = useStore((s) => s.siteContent);
  const content = hydrated && storedContent ? storedContent : DEFAULT_SITE_CONTENT;
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  const banners = useMemo(() => {
    const custom = content.desktopBannerImage || content.mobileBannerImage;
    if (!custom) return HERO_BANNERS;
    return [
      {
        id: "custom-admin",
        image: content.desktopBannerImage || custom,
        mobileImage: content.mobileBannerImage || custom,
        alt: `${content.name} featured banner`,
        label: content.accent || "Featured Offer",
        href: "/menu",
      },
      ...HERO_BANNERS,
    ];
  }, [content.desktopBannerImage, content.mobileBannerImage, content.name, content.accent]);

  const safeSlide = slide % banners.length;
  const totalTables = useMemo(() => branches.reduce((sum, b) => sum + b.tables, 0), []);
  const featuredMenu = useMemo(
    () => menu.filter((m) => m.tags?.includes("chef") || m.tags?.includes("bestseller")).slice(0, 6),
    [],
  );

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setSlide((s) => (s + 1) % banners.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused, banners.length]);

  const prevSlide = () => setSlide((s) => (s - 1 + banners.length) % banners.length);
  const nextSlide = () => setSlide((s) => (s + 1) % banners.length);

  return (
    <div className="mx-auto max-w-[1380px] px-4 pb-6 pt-3 sm:px-8 sm:pt-4">
      {/* Full-Width Ultra-Wide Hero Banner */}
      <section
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="group relative overflow-hidden rounded-[22px] border border-white/[0.12] bg-[#200a17] shadow-[0_24px_56px_-22px_rgba(0,0,0,0.85)] sm:rounded-[28px]"
      >
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${safeSlide * 100}%)` }}
        >
          {banners.map((b, i) => {
            const mobileImg = "mobileImage" in b && b.mobileImage ? b.mobileImage : b.image;
            const isEditorial = Boolean("title" in b && b.title);
            if (isEditorial && "title" in b) {
              return (
                <Link
                  key={b.id}
                  href={b.href}
                  aria-label={b.alt}
                  className="relative block aspect-[16/9] w-full shrink-0 overflow-hidden bg-[#200a17] md:aspect-[2640/840]"
                >
                  <div className="absolute inset-0 md:left-[36%]">
                    <Image
                      src={b.image}
                      alt={b.alt}
                      fill
                      priority={i === 0}
                      sizes="(max-width: 1380px) 100vw, 1380px"
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#200a17] via-[#200a17]/92 via-35% to-[#200a17]/20 md:via-[#200a17]/95 md:via-40% md:to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#200a17]/85 via-transparent to-transparent md:hidden" />

                  <div className="relative z-10 flex h-full flex-col justify-center px-5 py-4 sm:px-10 md:max-w-[56%] md:px-14 lg:px-16">
                    {b.badge && (
                      <span className="inline-flex w-fit items-center rounded-full border border-[#e64346]/45 bg-[#2b0c1a]/85 px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#ff8e83] sm:px-3.5 sm:py-1 sm:text-[10.5px]">
                        {b.badge}
                      </span>
                    )}
                    {b.eyebrow && (
                      <p className="mt-2 hidden text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#f2dfe3] sm:block md:text-[13px]">
                        {b.eyebrow}
                      </p>
                    )}
                    <h2 className="mt-1.5 text-[20px] font-black uppercase leading-[1.03] tracking-[-0.02em] text-[#fcf5f3] sm:mt-2 sm:text-[30px] lg:text-[42px]">
                      {b.title}{" "}
                      <span className="block bg-gradient-to-r from-[#ff9b8f] via-[#f7675b] to-[#ea4849] bg-clip-text text-transparent">
                        {b.highlight}
                      </span>
                    </h2>
                    {b.subtitle && (
                      <p className="mt-1.5 hidden max-w-md text-[12px] leading-relaxed text-[#e4cbd1] sm:mt-2 sm:block md:text-[13.5px]">
                        {b.subtitle}
                      </p>
                    )}
                    {b.cta && (
                      <div className="mt-2.5 flex items-center gap-2 sm:mt-4">
                        <span className="inline-flex h-8 items-center gap-1.5 rounded-full bg-gradient-to-r from-[#ea4849] to-[#de3740] px-3.5 text-[11px] font-extrabold uppercase tracking-[0.06em] text-white shadow-[0_8px_20px_-6px_rgba(230,67,70,0.6)] sm:h-10 sm:px-5 sm:text-[12.5px]">
                          {b.cta} <ArrowRight className="size-3.5 sm:size-4" />
                        </span>
                      </div>
                    )}
                  </div>
                </Link>
              );
            }

            return (
              <Link
                key={b.id}
                href={b.href}
                aria-label={b.alt}
                className="relative block aspect-[16/9] w-full shrink-0 overflow-hidden bg-[#200a17] md:aspect-[2640/840]"
              >
                {b.image.startsWith("data:") ? (
                  <img src={b.image} alt={b.alt} className="hidden size-full object-cover md:block" />
                ) : (
                  <Image
                    src={b.image}
                    alt={b.alt}
                    fill
                    priority={i === 0}
                    sizes="(max-width: 1380px) 100vw, 1380px"
                    className="hidden object-cover md:block"
                  />
                )}
                {mobileImg.startsWith("data:") ? (
                  <img src={mobileImg} alt={b.alt} className="size-full object-cover md:hidden" />
                ) : (
                  <Image
                    src={mobileImg}
                    alt={b.alt}
                    fill
                    priority={i === 0}
                    sizes="100vw"
                    className="object-cover md:hidden"
                  />
                )}
              </Link>
            );
          })}
        </div>

        {banners.length > 1 && (
          <>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous banner"
              className="absolute left-3 top-1/2 z-10 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-[#200a17]/65 text-[#fcf5f3] backdrop-blur-md transition hover:border-[#e64346]/60 hover:bg-[#200a17]/90 sm:size-10 sm:opacity-0 sm:group-hover:opacity-100"
            >
              <ChevronLeft className="size-4.5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next banner"
              className="absolute right-3 top-1/2 z-10 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-[#200a17]/65 text-[#fcf5f3] backdrop-blur-md transition hover:border-[#e64346]/60 hover:bg-[#200a17]/90 sm:size-10 sm:opacity-0 sm:group-hover:opacity-100"
            >
              <ChevronRight className="size-4.5" />
            </button>
            <div className="pointer-events-none absolute inset-x-0 bottom-3 z-10 flex justify-center">
              <div className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-white/10 bg-[#200a17]/70 px-2.5 py-1.5 backdrop-blur-md">
                {banners.map((b, i) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setSlide(i)}
                    aria-label={b.label}
                    className={cn(
                      "h-1.5 rounded-full transition-all",
                      safeSlide === i ? "w-6 bg-[#e64346]" : "w-1.5 bg-white/35 hover:bg-white/65",
                    )}
                  />
                ))}
              </div>
            </div>
          </>
        )}
      </section>

      {/* Hospitality Credentials Strip (Warm Blush-Peach Cards matching reference) */}
      <section className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4 lg:grid-cols-4">
        {[
          {
            icon: Building2,
            valueTone: "text-[#1f0812]",
            value: `${branches.length} Outlets`,
            label: "Bengaluru · Kovalam · Mumbai · Hyderabad",
          },
          {
            icon: Users,
            valueTone: "text-[#910a21]",
            value: `${totalTables} Tables`,
            label: "Dining rooms, verandahs & sea decks",
          },
          {
            icon: Flame,
            valueTone: "text-[#1f0812]",
            value: "4 Live Kitchens",
            label: "Tandoor, clay-pot pass, larder & bar",
          },
          {
            icon: Sparkles,
            valueTone: "text-[#910a21]",
            value: "Est. 2019",
            label: "Heirloom coastal hospitality",
          },
        ].map((stat) => (
          <div
            key={stat.value}
            className="flex items-start gap-3.5 rounded-[22px] border border-[#e8d2cc] bg-[#f6ebe8] p-4 shadow-[0_14px_34px_-20px_rgba(14,2,8,0.65)] sm:p-5"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#f3ddd8] text-[#d94e4a]">
              <stat.icon className="size-5" />
            </span>
            <div className="min-w-0">
              <p className={cn("text-[20px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[22px]", stat.valueTone)}>
                {stat.value}
              </p>
              <p className="mt-1 text-[12px] leading-snug text-[#6a4b54]">{stat.label}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Flagship Restaurant Exterior & Architecture Showcase */}
      <section className="mt-6 overflow-hidden rounded-[28px] border border-white/12 bg-[#240a16] shadow-[0_28px_64px_-24px_rgba(0,0,0,0.9)] sm:mt-8">
        <div className="relative aspect-[16/9] w-full overflow-hidden lg:aspect-[2/1]">
          <Image
            src="/img/Twilight Glow at Demo Restaurant.png"
            alt={`Exterior facade of ${content.name} on 12th Main, Indiranagar`}
            fill
            sizes="(max-width: 1380px) 100vw, 1380px"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#200a17]/92 via-[#200a17]/25 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-1.5 rounded-full border border-[#e64346]/40 bg-[#200a17]/80 px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#ff8e83] backdrop-blur-md">
                  <Trees className="size-3.5" /> Flagship Exterior · 12th Main, Indiranagar
                </p>
                <h1 className="mt-3 text-[26px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#fcf5f3] sm:text-[38px]">
                  Dark marble, warm timber, and a string-lit patio built for evening dining.
                </h1>
                <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-[#e4cbd1] sm:text-[14.5px]">
                  Step into warm golden light, open kitchen fire, and breezy al-fresco tables crafted for unhurried
                  coastal evenings.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href="/visit"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#ea4849] to-[#de3740] px-5 text-[13.5px] font-extrabold text-white shadow-[0_10px_24px_-8px_rgba(230,67,70,0.6)] transition hover:brightness-105"
                >
                  Directions &amp; Hours <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-[#200a17]/75 px-5 text-[13.5px] font-bold text-[#fcf5f3] backdrop-blur-md transition hover:border-[#ff8e83]/60 hover:text-[#ff8e83]"
                >
                  Our Story
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Flagship Outlets & Branches */}
      <section className="mt-8 sm:mt-10">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#ff8e83]">
              Our Branches &amp; Outlets
            </p>
            <h2 className="mt-1 text-[25px] font-extrabold tracking-[-0.03em] text-[#fcf5f3] sm:text-[32px]">
              Four Destinations Across India
            </h2>
          </div>
          <Link
            href="/visit"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#ff8e83] transition hover:text-[#fcf5f3]"
          >
            Hours, Directions &amp; Bookings <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {branches.map((b) => {
            const st = branchStatusStyle(b.status);
            const meta = BRANCH_HIGHLIGHTS[b.id];
            return (
              <article
                key={b.id}
                className="group flex flex-col overflow-hidden rounded-[26px] border border-[#e8d2cc] bg-[#f6ebe8] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.85)] transition hover:-translate-y-0.5 hover:border-[#e64346]/45"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#200a17]">
                  <Image
                    src={b.image}
                    alt={`${b.name} — ${b.city}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#200a17]/88 via-[#200a17]/15 to-transparent" />
                  <span
                    className={cn(
                      "absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px] font-extrabold backdrop-blur-md",
                      st.cls,
                    )}
                  >
                    <span className={cn("size-1.5 rounded-full", st.dot)} />
                    {st.label}
                  </span>
                  <div className="absolute bottom-3 left-3.5 right-3.5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#ff8e83]">
                      {b.city}
                    </p>
                    <h3 className="mt-0.5 text-[17px] font-extrabold leading-tight text-white">
                      {b.area}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  {meta && (
                    <p className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#b5413e]">
                      {meta.style}
                    </p>
                  )}
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#6a4b54]">
                    {meta?.summary ?? `Signature coastal dining room in ${b.area}, ${b.city}.`}
                  </p>

                  <div className="mt-4 space-y-1.5 border-t border-[#e6cec7] pt-3.5 text-[12px] text-[#4c2734]">
                    <p className="flex items-center justify-between gap-2">
                      <span className="text-[#6a4b54]">Timings</span>
                      <span className="font-semibold text-[#1f0812]">{b.hours}</span>
                    </p>
                    <p className="flex items-center justify-between gap-2">
                      <span className="text-[#6a4b54]">Seating</span>
                      <span className="font-semibold text-[#1f0812]">{b.tables} Tables</span>
                    </p>
                    <p className="flex items-center justify-between gap-2">
                      <span className="text-[#6a4b54]">Outlet Host</span>
                      <span className="font-semibold text-[#1f0812]">{b.manager}</span>
                    </p>
                  </div>

                  <Link
                    href="/visit"
                    className="mt-4 inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-[#e64346]/25 bg-[#f3ddd8] text-[12px] font-bold text-[#910a21] transition group-hover:border-[#e64346] group-hover:bg-[#e64346] group-hover:text-white"
                  >
                    Visit Outlet <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Curated Fine-Dining Menu Preview Section */}
      <section className="mt-8 rounded-[28px] border border-[#e8d2cc] bg-[#f6ebe8] px-5 py-7 shadow-[0_22px_50px_-24px_rgba(14,2,8,0.7)] sm:mt-10 sm:px-9 sm:py-9">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#e6cec7] pb-5">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#910a21]">
              <UtensilsCrossed className="size-3.5 text-[#d94e4a]" /> From Tonight&apos;s Dining Menu
            </p>
            <h2 className="mt-1 font-display text-[28px] italic leading-tight text-[#1f0812] sm:text-[34px]">
              Signature Coastal Plates
            </h2>
            <p className="mt-1 text-[13.5px] text-[#6a4b54]">
              A glimpse of our kitchen&apos;s heirloom curries, charcoal grills, and coastal classics.
            </p>
          </div>
          <Link
            href="/menu"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-gradient-to-r from-[#ea4849] to-[#de3740] px-5 text-[13px] font-extrabold text-white shadow-[0_8px_20px_-6px_rgba(230,67,70,0.55)] transition hover:brightness-105"
          >
            View All <ArrowRight className="size-4" />
          </Link>
        </div>

        <ul className="mt-6 grid grid-cols-1 gap-x-12 gap-y-6 lg:grid-cols-2">
          {featuredMenu.map((m) => (
            <li key={m.id}>
              <Link
                href="/menu"
                className="group -mx-2 flex items-start gap-3.5 rounded-xl p-2 transition hover:bg-[#efe0db]/75"
              >
                <div className="relative mt-0.5 size-14 shrink-0 overflow-hidden rounded-full border border-[#e6cec7] bg-[#f3ddd8] transition group-hover:border-[#e64346]/45">
                  {m.image ? (
                    <Image
                      src={m.image}
                      alt={m.name}
                      fill
                      sizes="56px"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <span className="grid h-full place-items-center font-display text-lg italic text-[#6a4b54]">
                      {m.name[0]}
                    </span>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2">
                    <DietMark diet={m.diet} className="relative top-[1px]" />
                    <h3 className="text-[15.5px] font-semibold tracking-[-0.01em] text-[#1f0812] transition group-hover:text-[#910a21]">
                      {m.name}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="mb-1 hidden flex-1 border-b border-dotted border-[#dfc1b8] sm:block"
                    />
                    <span className="ml-auto shrink-0 text-[15px] font-bold text-[#910a21] tnum sm:ml-0">
                      {inr(m.price)}
                    </span>
                  </div>

                  <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-[#6a4b54]">
                    {m.description}
                  </p>

                  <p className="mt-1.5 text-[11px] text-[#7a535f]">
                    {m.tags?.includes("chef") ? (
                      <span className="font-semibold text-[#910a21]">Chef&apos;s pick · </span>
                    ) : m.tags?.includes("bestseller") ? (
                      <span className="font-semibold text-[#b5413e]">House favourite · </span>
                    ) : null}
                    {m.prep} min · {m.station}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex justify-center border-t border-[#e6cec7] pt-6">
          <Link
            href="/menu"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[#e64346]/30 bg-[#f3ddd8] px-6 text-[13px] font-bold text-[#910a21] transition hover:border-[#e64346] hover:bg-[#e64346] hover:text-white"
          >
            Explore Complete Dining Menu <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      {/* Inside Our Live Kitchens (Floating Blush-Peach Cards on Deep Wine Canvas) */}
      <section className="mt-8 sm:mt-10">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#ff8e83]">
              <ChefHat className="size-3.5" /> Open Culinary Workshops
            </p>
            <h2 className="mt-1 text-[25px] font-extrabold tracking-[-0.03em] text-[#fcf5f3] sm:text-[32px]">
              Inside Our Live Kitchens
            </h2>
            <p className="mt-1.5 max-w-2xl text-[14px] text-[#d5b6be]">
              Every outlet is anchored by four visible kitchen stations — built so guests can watch the fire, smell the
              fresh-ground spices, and see every plate finished to order.
            </p>
          </div>
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#ff8e83] transition hover:text-[#fcf5f3]"
          >
            Meet Our Kitchen Team <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KITCHENS.map((k) => (
            <article
              key={k.title}
              className="group flex flex-col overflow-hidden rounded-[24px] border border-[#e8d2cc] bg-[#f6ebe8] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.8)] transition hover:-translate-y-0.5 hover:border-[#e64346]/45"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#200a17]">
                <Image
                  src={k.image}
                  alt={k.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#200a17]/85 via-transparent to-transparent" />
                <span className="absolute left-3 top-3 rounded-full border border-[#ff8e83]/35 bg-[#200a17]/80 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#ff8e83] backdrop-blur-md">
                  {k.station}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <h3 className="text-[16.5px] font-extrabold text-[#1f0812]">{k.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#6a4b54]">{k.desc}</p>
                <p className="mt-auto pt-3.5 text-[11.5px] font-bold text-[#910a21]">{k.lead}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Private Dining & Atmospheric Spaces Banner */}
      <section className="mt-8 overflow-hidden rounded-[28px] border border-[#e8d2cc] bg-[#f6ebe8] p-5 shadow-[0_22px_50px_-24px_rgba(14,2,8,0.7)] sm:mt-10 sm:px-8 sm:py-8">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#910a21]">
              <Wine className="size-3.5 text-[#d94e4a]" /> Celebrations &amp; Private Tables
            </p>
            <h2 className="mt-1.5 text-[26px] font-extrabold leading-tight tracking-[-0.03em] text-[#1f0812] sm:text-[34px]">
              Host family feasts, sunset tastings, and intimate evenings with us.
            </h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-[#6a4b54]">
              Reserve a breezy rain-tree table in Indiranagar, a candlelit brass booth in Bandra, or a full-table coastal
              tasting menu on our Kovalam Sea Deck. Our hosts tailor seating, wine pairings, and chef&apos;s courses to
              your gathering.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/visit"
                className="inline-flex h-11 items-center gap-2.5 rounded-full bg-gradient-to-r from-[#ea4849] to-[#de3740] pl-5 pr-2 text-[13.5px] font-extrabold text-white shadow-[0_10px_24px_-8px_rgba(230,67,70,0.6)] transition hover:brightness-105"
              >
                <span>Reserve or Visit an Outlet</span>
                <span className="grid size-7 place-items-center rounded-full bg-white/20 text-white">
                  <ArrowRight className="size-3.5" strokeWidth={2.5} />
                </span>
              </Link>
              <Link
                href="/menu"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[#e0c3ba] bg-[#fcf6f4] px-5 text-[13.5px] font-bold text-[#1f0812] transition hover:border-[#e64346]/45 hover:text-[#910a21]"
              >
                <UtensilsCrossed className="size-4 text-[#d94e4a]" /> Browse The Menu
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] border border-[#e6cec7] shadow-lg">
              <Image
                src="/img/interior-dark.jpg"
                alt="Evening dining room atmosphere"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] border border-[#e6cec7] shadow-lg">
              <Image
                src="/img/guests.jpg"
                alt="Guests dining together at Demo Restaurant"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Visit & Timings Bar */}
      <section className="mt-5 grid grid-cols-1 gap-4 rounded-[28px] border border-[#e8d2cc] bg-[#f6ebe8] p-5 shadow-[0_18px_40px_-24px_rgba(14,2,8,0.65)] sm:mt-6 md:grid-cols-4 md:items-center">
        <div className="flex items-start gap-3 md:col-span-2">
          <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-[#f3ddd8] text-[#d94e4a]">
            <MapPin className="size-5" />
          </span>
          <div>
            <p className="text-[14px] font-extrabold text-[#1f0812]">{content.name} · Flagship</p>
            <p className="mt-0.5 text-[13px] text-[#6a4b54]">{content.address}</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-[#f3ddd8] text-[#d94e4a]">
            <Clock className="size-5" />
          </span>
          <div>
            <p className="text-[14px] font-extrabold text-[#1f0812]">Opening Hours</p>
            <p className="mt-0.5 text-[13px] text-[#6a4b54]">{content.hours}</p>
            <p className="mt-0.5 flex items-center gap-1 text-[12px] text-[#4c2734]">
              <Phone className="size-3 text-[#910a21]" /> {restaurant.phone}
            </p>
          </div>
        </div>
        <div className="flex justify-start md:justify-end">
          <Link
            href="/visit"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-[#e64346]/30 bg-[#f3ddd8] px-5 text-[13.5px] font-bold text-[#910a21] transition hover:border-[#e64346] hover:bg-[#e64346] hover:text-white"
          >
            All Outlets &amp; Map <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
