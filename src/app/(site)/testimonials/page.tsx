"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Quote, Sparkles, Star } from "lucide-react";

const FEATURED_STORIES = [
  {
    name: "Priya & Aditya Nambiar",
    occasion: "10th Anniversary · Private Dining Room",
    image: "/img/guests.jpg",
    quote:
      "We hosted 18 family members at Demo Restaurant for our anniversary dinner. Chef Vikram walked out to explain the coastal tasting menu, the clay-pot Meen Curry brought tears to my grandmother's eyes, and the service felt effortless all night.",
    highlight: "5-Course Coastal Tasting",
  },
  {
    name: "Vikramaditya Sengupta",
    occasion: "Food Writer & Culinary Critic",
    image: "/img/chef-plating.jpg",
    quote:
      "Rarely does an Indiranagar kitchen treat Mangalore, Cochin, and Goan techniques with this much restraint and respect. The Malabar Prawn Moilee and hand-slapped parotta belong on every Bengaluru dining list.",
    highlight: "Best Coastal Kitchen · 2026",
  },
  {
    name: "Dr. Kavitha & Family",
    occasion: "Sunday Lunch · The Verandah",
    image: "/img/garden.jpg",
    quote:
      "Sitting under the rain tree on a breezy Sunday afternoon with Demo Restaurant's Coastal Thali and Filter Coffee Sundae has become our monthly family ritual. Warm, unhurried hospitality every single visit.",
    highlight: "Sunday Verandah Thali",
  },
];

const PRESS_QUOTES = [
  {
    outlet: "Condé Nast Traveller India",
    quote: "A jewel box of southern coastal cooking — smokier, brighter, and far more intimate than anything else on 12th Main.",
    badge: "Top 30 Restaurants",
  },
  {
    outlet: "GQ India Food Awards",
    quote: "The Kokum Collins alone justifies the drive to Indiranagar, and the Thalassery Biryani seals the deal.",
    badge: "Editor's Pick",
  },
  {
    outlet: "Architectural Digest",
    quote: "Teak, brass lamps, and a verandah shaded by a forty-year-old rain tree — dining design done with quiet confidence.",
    badge: "Design & Dining",
  },
];

export default function TestimonialsPage() {
  return (
    <div className="mx-auto max-w-[1380px] px-4 pb-8 pt-3 sm:px-8 sm:pt-4">
      {/* Deep Wine Editorial Hero */}
      <header className="relative overflow-hidden rounded-[28px] border border-white/12 bg-gradient-to-br from-[#240a16] via-[#320b1b] to-[#3e111d] text-[#fcf5f3] shadow-[0_24px_56px_-20px_rgba(0,0,0,0.8)]">
        <Image
          src="/img/interior-warm.jpg"
          alt="Demo Restaurant dining room"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#200a17]/92 via-[#2b0c1a]/82 to-[#200a17]/55" />

        <div className="relative grid grid-cols-1 items-center gap-6 p-5 sm:p-8 lg:grid-cols-12 lg:px-12 lg:py-10">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#ff8e83]">
              <Sparkles className="size-3.5" /> Testimonials &amp; Stories
            </p>
            <h1 className="mt-3 text-[34px] font-extrabold leading-[1.04] tracking-[-0.04em] text-[#fcf5f3] sm:text-[54px]">
              Evenings people still talk about.
            </h1>
            <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-[#e4cbd1]">
              Stories from anniversaries, Sunday verandah lunches, private dining celebrations, and culinary critics across India.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/menu"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#ea4849] to-[#de3740] px-6 text-[13.5px] font-extrabold text-white shadow-[0_10px_24px_-8px_rgba(230,67,70,0.6)] transition hover:brightness-105"
              >
                <Sparkles className="size-4" /> Explore Menu
              </Link>
              <Link
                href="/reviews"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-[#200a17]/60 px-5 text-[13.5px] font-bold text-[#fcf5f3] backdrop-blur-md transition hover:border-[#ff8e83]/60 hover:text-[#ff8e83]"
              >
                Read All Guest Reviews <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-5">
            {[
              ["4.9★", "Average guest rating"],
              ["1,420+", "Verified dining stories"],
              ["320+", "Private events hosted"],
              ["3", "National dining awards"],
            ].map(([val, label]) => (
              <div key={label} className="rounded-2xl border border-[#e8d2cc] bg-[#f6ebe8] p-4 shadow-[0_14px_30px_-16px_rgba(0,0,0,0.65)]">
                <p className="text-[28px] font-extrabold leading-none text-[#910a21] sm:text-[32px]">{val}</p>
                <p className="mt-1.5 text-[12px] font-semibold text-[#6a4b54]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Featured Guest Stories */}
      <section className="mt-8 space-y-5 sm:mt-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#ff8e83]">Guest Stories</p>
            <h2 className="mt-1 text-[26px] font-extrabold tracking-[-0.03em] text-[#fcf5f3] sm:text-[32px]">
              From Our Table to Yours
            </h2>
          </div>
          <Link href="/reviews#write-review" className="text-[13.5px] font-bold text-[#ff8e83] transition hover:text-[#fcf5f3]">
            Share your own review →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {FEATURED_STORIES.map((s) => (
            <article
              key={s.name}
              className="flex flex-col overflow-hidden rounded-[26px] border border-[#e8d2cc] bg-[#f6ebe8] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.8)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#200a17]">
                <Image src={s.image} alt={s.name} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" />
                <span className="absolute left-4 top-4 rounded-full border border-[#ff8e83]/40 bg-[#200a17]/85 px-3 py-1 text-[11px] font-bold text-[#ff8e83] backdrop-blur-md">
                  {s.highlight}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <Quote className="size-7 text-[#d94e4a]/35" />
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[#4c2734]">
                  &ldquo;{s.quote}&rdquo;
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-[#e6cec7] pt-4">
                  <div>
                    <p className="text-[14.5px] font-extrabold text-[#1f0812]">{s.name}</p>
                    <p className="text-[12px] text-[#6a4b54]">{s.occasion}</p>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="size-3.5 fill-[#ea4849] text-[#ea4849]" />
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Press & Critic Praise */}
      <section className="mt-8 rounded-[28px] border border-white/10 bg-gradient-to-r from-[#290b18] via-[#3c1124] to-[#2b0c1a] p-5 shadow-[0_24px_56px_-24px_rgba(0,0,0,0.8)] sm:mt-10 sm:p-8">
        <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#ff8e83]">
          <Award className="size-4" /> Press &amp; Culinary Praise
        </div>
        <h2 className="mt-1.5 text-[24px] font-extrabold tracking-[-0.03em] text-[#fcf5f3] sm:text-[30px]">
          What Critics Say About Demo Restaurant
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {PRESS_QUOTES.map((p) => (
            <div key={p.outlet} className="rounded-[22px] border border-[#e8d2cc] bg-[#f6ebe8] p-6">
              <span className="inline-flex rounded-full border border-[#e64346]/30 bg-[#f3ddd8] px-3 py-0.5 text-[11px] font-extrabold text-[#910a21]">
                {p.badge}
              </span>
              <p className="mt-3.5 text-[14.5px] leading-relaxed text-[#4c2734]">&ldquo;{p.quote}&rdquo;</p>
              <p className="mt-4 text-[13px] font-extrabold text-[#910a21]">— {p.outlet}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
