"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  ChefHat,
  Clock,
  Flame,
  HeartHandshake,
  Leaf,
  MapPin,
  Sparkles,
  UtensilsCrossed,
  Waves,
} from "lucide-react";
import { branches } from "@/lib/data";
import { DEFAULT_SITE_CONTENT, useHydrated, useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const PILLARS = [
  {
    icon: Waves,
    title: "Coast-to-Table Catch",
    desc: "Line-caught seer fish, tiger prawns, and blue crab sourced daily from Mangalore, Fort Kochi, and Karwar boats.",
  },
  {
    icon: Flame,
    title: "Charcoal & Clay-Pot Craft",
    desc: "Every masala is roasted whole and stone-ground each morning, then slow-simmered in seasoned earthenware or kissed by live tamarind wood.",
  },
  {
    icon: Leaf,
    title: "Heirloom Ingredients",
    desc: "Single-estate Tellicherry black pepper, sun-dried Byadagi chillies, cold-pressed coconut milk, and hand-harvested Malabar kokum.",
  },
  {
    icon: HeartHandshake,
    title: "Unhurried Hospitality",
    desc: "Four distinctive addresses designed for lingering conversations, celebratory family thalis, and warm neighbourhood evenings.",
  },
];

const KITCHENS = [
  {
    title: "Charcoal & Tandoor Hearth",
    station: "Live Fire Station",
    lead: "Ramesh Gowda · Tandoor Chef",
    image: "/img/chef-flame.jpg",
    desc: "Hand-built clay tandoors and glowing tamarind-wood coals sear coastal catch, smoked kebabs, and blistered breads to order.",
  },
  {
    title: "The Open Chef's Pass",
    station: "Clay-Pot Curry Line",
    lead: "Chef Vikram Menon · Head Chef",
    image: "/img/chef-plating.jpg",
    desc: "Seasoned earthenware pots slow-simmer heirloom coastal curries, finished under copper lamps right in view of the dining room.",
  },
  {
    title: "Morning Spice & Prep Larder",
    station: "6:00 AM Daily Prep",
    lead: "Fatima Sheikh · Sous Chef",
    image: "/img/chopping.jpg",
    desc: "Zero pre-made bases: whole spices are roasted and stone-ground each morning alongside cold-pressed coconut milk and fresh herbs.",
  },
  {
    title: "Botanical Coastal Bar",
    station: "Craft Bar & Cellar",
    lead: "Tenzin Dorje · Head Bartender",
    image: "/img/bar.jpg",
    desc: "House-brewed kokum shrubs, curry-leaf infusions, smoked palm jaggery syrups, and coastal wine pairings built for evening service.",
  },
];

const JOURNEY = [
  {
    year: "2019",
    title: "The First Spice Notebook",
    desc: "Founders Ananya Rao and Chef Vikram Menon spent a year travelling the Konkan and Malabar coastline documenting family recipes.",
  },
  {
    year: "2021",
    title: "Opening on 12th Main",
    desc: "We restored a sunlit Indiranagar bungalow with a forty-year-old rain tree and fired up our first charcoal grill and appam tawa.",
  },
  {
    year: "2024",
    title: "Sea Deck & Bandra Launch",
    desc: "Expanded to Kovalam's waterfront sunset terrace and our brass-slatted dining room and botanical bar in Bandra West, Mumbai.",
  },
  {
    year: "2026",
    title: "Four Outlets Across India",
    desc: "Recognised among India's Top 30 Restaurants with four distinct outlets, 100 tables, and open live-fire kitchens in every city.",
  },
];

const SPACES = [
  {
    name: "The Dining Room",
    caption: "Warm teak, brass lamps & open spice bar",
    image: "/img/interior-warm.jpg",
  },
  {
    name: "The Verandah",
    caption: "Breezy garden tables under the rain tree",
    image: "/img/garden.jpg",
  },
  {
    name: "The Coastal Bar",
    caption: "Kokum highballs, toddy infusions & small plates",
    image: "/img/bar.jpg",
  },
  {
    name: "The Sea Deck",
    caption: "Open-air evening terrace for coastal tastings",
    image: "/img/terrace-sea.jpg",
  },
];

const BRANCH_ARCH: Record<string, string> = {
  b1: "Restored 1960s Bungalow · Open Charcoal Hearth",
  b2: "Waterfront Sunset Terrace · Live Sea Grill",
  b3: "Brass-Slatted Dining Room · Wine & Cocktail Wall",
  b4: "Botanical Courtyard · Indoor-Outdoor Verandah",
};

export default function AboutPage() {
  const hydrated = useHydrated();
  const storedContent = useStore((s) => s.siteContent);
  const content = hydrated && storedContent ? storedContent : DEFAULT_SITE_CONTENT;
  const totalTables = branches.reduce((sum, b) => sum + b.tables, 0);

  return (
    <div className="mx-auto max-w-[1380px] px-4 pb-8 pt-3 sm:px-8 sm:pt-4">
      {/* Deep Wine Editorial Hero Banner */}
      <header className="relative overflow-hidden rounded-[28px] border border-white/12 bg-gradient-to-br from-[#240a16] via-[#320b1b] to-[#3e111d] text-[#fcf5f3] shadow-[0_24px_56px_-20px_rgba(0,0,0,0.8)]">
        <Image
          src="/img/chef-flame.jpg"
          alt={`Inside the kitchen at ${content.name}`}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#200a17]/92 via-[#2b0c1a]/82 to-[#200a17]/55" />
        <div className="pointer-events-none absolute -right-14 -top-14 size-72 rounded-full bg-[#e64346]/18 blur-3xl" />

        <div className="relative grid grid-cols-1 items-center gap-6 p-5 sm:p-8 lg:grid-cols-12 lg:px-12 lg:py-10">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#ff8e83]">
              <Sparkles className="size-3.5" /> Our Story · {content.name}
            </p>
            <h1 className="mt-2.5 text-[34px] font-extrabold leading-[1.04] tracking-[-0.04em] text-[#fcf5f3] sm:text-[52px]">
              Coastal heirloom cooking, fired fresh every day.
            </h1>
            <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-[#e4cbd1] sm:text-[15.5px]">
              {content.tagline}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/menu"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#ea4849] to-[#de3740] px-6 text-[13.5px] font-extrabold text-white shadow-[0_10px_24px_-8px_rgba(230,67,70,0.6)] transition hover:brightness-105"
              >
                <UtensilsCrossed className="size-4" /> Explore Tonight&apos;s Menu
              </Link>
              <Link
                href="/visit"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-[#200a17]/60 px-5 text-[13.5px] font-bold text-[#fcf5f3] backdrop-blur-md transition hover:border-[#ff8e83]/60 hover:text-[#ff8e83]"
              >
                Visit Our Outlets <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-5">
            {[
              [`${branches.length}`, "Flagship outlets across India"],
              [`${totalTables}`, "Tables across dining rooms"],
              ["4", "Live open kitchen stations"],
              ["100%", "Fresh-ground coastal masalas"],
            ].map(([val, label]) => (
              <div
                key={label}
                className="rounded-2xl border border-[#e8d2cc] bg-[#f6ebe8] p-4 shadow-[0_14px_30px_-16px_rgba(0,0,0,0.65)]"
              >
                <p className="text-[28px] font-extrabold leading-none text-[#910a21] sm:text-[32px]">
                  {val}
                </p>
                <p className="mt-1.5 text-[12px] font-semibold text-[#6a4b54]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Editorial Story Split */}
      <section className="mt-7 grid grid-cols-1 items-center gap-6 rounded-[28px] border border-[#e8d2cc] bg-[#f6ebe8] p-5 shadow-[0_22px_50px_-24px_rgba(14,2,8,0.7)] sm:mt-8 sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#910a21]">
            The Kitchen Philosophy
          </p>
          <h2 className="mt-1.5 text-[26px] font-extrabold leading-tight tracking-[-0.03em] text-[#1f0812] sm:text-[34px]">
            Where Mangalore, Cochin &amp; Goa meet on one table.
          </h2>
          <p className="mt-3 text-[14.5px] leading-relaxed text-[#6a4b54]">
            At <strong className="font-bold text-[#1f0812]">{content.name}</strong>, our kitchens begin before sunrise
            with the morning catch and whole spices sun-dried along India&apos;s western coast. We never use pre-made
            bases or shortcuts — coconut milk is pressed to order, appam batter ferments naturally overnight, and every
            curry is finished in seasoned clay pots.
          </p>
          <p className="mt-3 text-[14.5px] leading-relaxed text-[#6a4b54]">
            Whether you&apos;re stopping by for a breezy Sunday verandah lunch in Indiranagar or celebrating a sunset
            evening on our Kovalam Sea Deck, our goal is simple: architecture, warmth, and food that feels deeply
            rooted and unmistakably alive.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e64346]/25 bg-[#f3ddd8] px-4 py-2 text-[12.5px] font-bold text-[#910a21]">
              <ChefHat className="size-4 text-[#d94e4a]" /> Led by Chef Vikram Menon
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e0c3ba] bg-[#fcf6f4] px-4 py-2 text-[12.5px] font-bold text-[#1f0812]">
              <Award className="size-4 text-[#d94e4a]" /> Top 30 Restaurants · India
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] border border-[#e6cec7] shadow-md">
            <Image
              src="/img/chef-plating.jpg"
              alt="Chef plating coastal dish"
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative aspect-[4/3] flex-1 overflow-hidden rounded-[22px] border border-[#e6cec7] shadow-md">
              <Image
                src="/img/interior-dark.jpg"
                alt="Brass-slatted dining room interior"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] flex-1 overflow-hidden rounded-[22px] border border-[#e6cec7] shadow-md">
              <Image
                src="/img/chopping.jpg"
                alt="Fresh herbs and spices prep"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Branches & Outlets Across India */}
      <section className="mt-8 sm:mt-10">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#ff8e83]">
              <Building2 className="size-3.5" /> Our Outlets &amp; Branches
            </p>
            <h2 className="mt-1 text-[24px] font-extrabold tracking-[-0.03em] text-[#fcf5f3] sm:text-[30px]">
              Four Homes Across Bengaluru, Kovalam, Mumbai &amp; Hyderabad
            </h2>
          </div>
          <Link href="/visit" className="text-[13.5px] font-bold text-[#ff8e83] transition hover:text-[#fcf5f3]">
            Directions &amp; Timings →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {branches.map((b) => (
            <article
              key={b.id}
              className="group flex flex-col overflow-hidden rounded-[24px] border border-[#e8d2cc] bg-[#f6ebe8] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.8)] transition hover:-translate-y-0.5 hover:border-[#e64346]/45"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#200a17]">
                <Image
                  src={b.image}
                  alt={b.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#200a17]/88 via-[#200a17]/15 to-transparent" />
                <span
                  className={cn(
                    "absolute left-3 top-3 rounded-full border px-2.5 py-0.5 text-[10.5px] font-extrabold backdrop-blur-md",
                    b.status === "open"
                      ? "border-[#34d399]/35 bg-[#0f2920]/90 text-[#6ee7b7]"
                      : b.status === "closing-soon"
                        ? "border-[#f7675b]/40 bg-[#320b1b]/90 text-[#ff9b8f]"
                        : "border-white/25 bg-[#240a16]/90 text-[#f6ebe8]",
                  )}
                >
                  {b.status === "open" ? "Open Now" : b.status === "closing-soon" ? "Evening Service" : "Reopening Soon"}
                </span>
                <div className="absolute bottom-3 left-3.5 right-3.5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#ff8e83]">{b.city}</p>
                  <h3 className="text-[16.5px] font-extrabold text-white">{b.area}</h3>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <p className="text-[12px] font-semibold text-[#b5413e]">{BRANCH_ARCH[b.id]}</p>
                <div className="mt-3 space-y-1 border-t border-[#e6cec7] pt-3 text-[12px] text-[#6a4b54]">
                  <p className="flex justify-between">
                    <span>Hours</span>
                    <span className="font-semibold text-[#1f0812]">{b.hours}</span>
                  </p>
                  <p className="flex justify-between">
                    <span>Capacity</span>
                    <span className="font-semibold text-[#1f0812]">{b.tables} Tables</span>
                  </p>
                  <p className="flex justify-between">
                    <span>Manager</span>
                    <span className="font-semibold text-[#1f0812]">{b.manager}</span>
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Inside Our Open Kitchens */}
      <section className="mt-8 rounded-[28px] border border-white/10 bg-gradient-to-b from-[#290b18] via-[#240a16] to-[#200a17] p-5 shadow-[0_24px_56px_-24px_rgba(0,0,0,0.8)] sm:mt-10 sm:p-8">
        <div className="mb-5">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#ff8e83]">
            <Flame className="size-3.5" /> Live Culinary Craft
          </p>
          <h2 className="mt-1 text-[24px] font-extrabold tracking-[-0.03em] text-[#fcf5f3] sm:text-[30px]">
            Inside Our Open Kitchens
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KITCHENS.map((k) => (
            <article
              key={k.title}
              className="group flex flex-col overflow-hidden rounded-[22px] border border-[#e8d2cc] bg-[#f6ebe8] transition hover:-translate-y-0.5 hover:border-[#e64346]/45"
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
                <span className="absolute left-3 top-3 rounded-full border border-[#ff8e83]/35 bg-[#200a17]/80 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#ff8e83] backdrop-blur-md">
                  {k.station}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-[15.5px] font-extrabold text-[#1f0812]">{k.title}</h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#6a4b54]">{k.desc}</p>
                <p className="mt-auto pt-3 text-[11.5px] font-bold text-[#910a21]">{k.lead}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Four Craft Pillars */}
      <section className="mt-8 sm:mt-10">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#ff8e83]">
              What Sets Us Apart
            </p>
            <h2 className="mt-0.5 text-[24px] font-extrabold tracking-[-0.03em] text-[#fcf5f3] sm:text-[28px]">
              Four Promises on Every Plate
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p) => (
            <div
              key={p.title}
              className="rounded-[24px] border border-[#e8d2cc] bg-[#f6ebe8] p-5 shadow-[0_16px_36px_-22px_rgba(14,2,8,0.65)] transition hover:-translate-y-0.5 hover:border-[#e64346]/40"
            >
              <span className="grid size-11 place-items-center rounded-2xl bg-[#f3ddd8] text-[#d94e4a]">
                <p.icon className="size-5" />
              </span>
              <h3 className="mt-4 text-[16.5px] font-extrabold text-[#1f0812]">{p.title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#6a4b54]">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Spaces Gallery */}
      <section className="mt-8 sm:mt-10">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#ff8e83]">
              Inside {content.name}
            </p>
            <h2 className="mt-0.5 text-[24px] font-extrabold tracking-[-0.03em] text-[#fcf5f3] sm:text-[28px]">
              Spaces Built for Lingering
            </h2>
          </div>
          <Link href="/visit" className="text-[13.5px] font-bold text-[#ff8e83] transition hover:text-[#fcf5f3]">
            Visit Our Outlets →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SPACES.map((s) => (
            <article
              key={s.name}
              className="group overflow-hidden rounded-[24px] border border-[#e8d2cc] bg-[#f6ebe8] shadow-[0_16px_36px_-22px_rgba(14,2,8,0.65)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#200a17]">
                <Image
                  src={s.image}
                  alt={s.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#200a17]/85 via-transparent to-transparent" />
                <p className="absolute bottom-3 left-3.5 right-3.5 text-[16px] font-extrabold text-white">
                  {s.name}
                </p>
              </div>
              <p className="p-4 text-[13px] leading-snug text-[#6a4b54]">{s.caption}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Deep Wine Journey Timeline */}
      <section className="mt-8 rounded-[28px] border border-white/10 bg-gradient-to-r from-[#290b18] via-[#3c1124] to-[#2b0c1a] p-5 shadow-[0_24px_56px_-24px_rgba(0,0,0,0.8)] sm:mt-10 sm:p-8">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#ff8e83]">
          Our Journey
        </p>
        <h2 className="mt-1 text-[24px] font-extrabold tracking-[-0.03em] text-[#fcf5f3] sm:text-[30px]">
          From a Coastal Notebook to Four Cities
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {JOURNEY.map((j) => (
            <div key={j.year} className="rounded-[22px] border border-[#e8d2cc] bg-[#f6ebe8] p-5">
              <span className="inline-flex rounded-full border border-[#e64346]/30 bg-[#f3ddd8] px-3 py-0.5 font-mono text-[11.5px] font-extrabold text-[#910a21]">
                {j.year}
              </span>
              <h3 className="mt-3 text-[15.5px] font-extrabold text-[#1f0812]">{j.title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#6a4b54]">{j.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Visit Strip */}
      <section className="mt-6 grid grid-cols-1 gap-4 rounded-[28px] border border-[#e8d2cc] bg-[#f6ebe8] p-5 shadow-[0_18px_40px_-24px_rgba(14,2,8,0.65)] sm:mt-7 md:grid-cols-3 md:items-center">
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-[#f3ddd8] text-[#d94e4a]">
            <MapPin className="size-5" />
          </span>
          <div>
            <p className="text-[14px] font-extrabold text-[#1f0812]">{content.name}</p>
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
          </div>
        </div>
        <div className="flex flex-wrap gap-2.5 md:justify-end">
          <Link
            href="/menu"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#ea4849] to-[#de3740] px-5 text-[13.5px] font-extrabold text-white shadow-[0_8px_20px_-6px_rgba(230,67,70,0.55)] transition hover:brightness-105"
          >
            Explore Menu <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/visit"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-[#e0c3ba] bg-[#fcf6f4] px-5 text-[13.5px] font-bold text-[#1f0812] transition hover:border-[#e64346]/45 hover:text-[#910a21]"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
