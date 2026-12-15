"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  ChefHat,
  Clock,
  Flame,
  MapPin,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Users,
  Utensils,
  Wine,
} from "lucide-react";
import { DietMark, Sheet } from "@/components/ui";
import { categories, menu, type Diet, type MenuItem } from "@/lib/menu";
import { cartTotals, useHydrated, useStore } from "@/lib/store";
import { cn, inr } from "@/lib/utils";
import { ItemSheet } from "./item-sheet";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

function getRichDishDetails(m: MenuItem) {
  const text = `${m.name} ${m.description}`.toLowerCase();

  const ingredients = m.description
    .replace(/\.$/, "")
    .split(/,| and | with /i)
    .map((s) => s.trim())
    .filter((s) => s.length > 2 && s.length < 34)
    .slice(0, 6);

  const allergens: string[] = [];
  if (/prawn|fish|tuna|seer|seafood/.test(text)) allergens.push("Seafood / Shellfish");
  if (/paneer|dahi|curd|butter|ghee|milk|cream|ice cream|chantilly/.test(text)) allergens.push("Dairy");
  if (/cashew|almond|nut/.test(text)) allergens.push("Tree Nuts");
  if (/naan|parotta|pav|kulcha|samosa|papdi|sponge|gateau|bread/.test(text)) allergens.push("Gluten");
  if (m.diet === "egg" || /egg/.test(text)) allergens.push("Egg");
  if (allergens.length === 0) allergens.push("Gluten-Free · Dairy-Free");

  const spiceLevel = m.tags?.includes("spicy")
    ? "Medium – Hot"
    : /chilli|pepper|xacuti|chettinad|podi/.test(text)
      ? "Medium Spiced"
      : "Mild & Aromatic";

  const calories =
    m.category === "thali"
      ? "780 kcal"
      : m.category === "rice"
        ? "620 kcal"
        : m.category === "coastal" || m.category === "tandoor"
          ? "460 kcal"
          : m.category === "bar"
            ? "165 kcal"
            : m.category === "breads"
              ? "240 kcal"
              : "340 kcal";

  const serving =
    m.category === "thali"
      ? "Full Platter (1)"
      : m.category === "rice" || m.category === "coastal" || m.category === "tandoor"
        ? "Serves 1–2"
        : m.category === "bar"
          ? "240 ml Glass"
          : m.category === "desserts"
            ? "1 Portion"
            : "Sharing Plate";

  const pairing =
    m.category === "bar"
      ? "Tuna Kokum Tartare or Papdi Chaat"
      : m.category === "desserts"
        ? "Single-Estate Malabar Filter Coffee"
        : m.category === "coastal"
          ? "Palappam (two) & Kokum Collins"
          : m.category === "tandoor"
            ? "Garlic Butter Naan & Toddy Shop Sour"
            : m.category === "rice"
              ? "Burnt Garlic Raita & Sol Kadhi Spritz"
              : "Sol Kadhi Spritz or Kokum Collins";

  const craftNote =
    m.station === "Tandoor"
      ? "Slow-roasted in our clay tandoor over coconut-shell charcoal right before service."
      : m.station === "Curry"
        ? "Simmered to order in small batches using freshly pressed coconut milk and stone-ground spices."
        : m.station === "Bar"
          ? "House-infused coastal botanicals, fresh-pressed citrus, and hand-carved clear ice."
          : m.station === "Pastry"
            ? "Prepared daily in our pastry kitchen using single-origin jaggery and coastal aromatics."
            : "Plated fresh to order from our cold pass with house-pressed curry-leaf oils.";

  return {
    ingredients: ingredients.length > 0 ? ingredients : ["Fresh Coastal Spices", "Hand-ground Masala", "Curry Leaf"],
    allergens,
    spiceLevel,
    calories,
    serving,
    pairing,
    craftNote,
  };
}

export function MenuBrowser({
  variant = "web",
  initialQuery = "",
  onOpenCart,
}: {
  variant?: "web" | "qr";
  initialQuery?: string;
  onOpenCart: () => void;
}) {
  const [q, setQ] = useState(initialQuery);
  const [selectedCat, setSelectedCat] = useState<string>("all");
  const [dietFilter, setDietFilter] = useState<"all" | Diet>("all");
  const [chefOnly, setChefOnly] = useState(false);
  const [activeQrCat, setActiveQrCat] = useState(categories[0].id);
  const [item, setItem] = useState<MenuItem | null>(null);

  const hydrated = useHydrated();
  const cart = useStore((s) => s.cart);
  const totals = cartTotals(cart);
  const catBar = useRef<HTMLDivElement>(null);
  const qr = variant === "qr";

  const hasActiveFilters = !!q || selectedCat !== "all" || dietFilter !== "all" || chefOnly;

  const resetFilters = () => {
    setQ("");
    setSelectedCat("all");
    setDietFilter("all");
    setChefOnly(false);
  };

  const baseFiltered = useMemo(() => {
    return menu.filter((m) => {
      if (dietFilter !== "all" && m.diet !== dietFilter) return false;
      if (chefOnly && !m.tags?.includes("chef") && !m.tags?.includes("bestseller")) return false;
      if (q && !(m.name + " " + m.description + " " + m.station).toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [q, dietFilter, chefOnly]);

  const chefSignatures = useMemo(
    () => menu.filter((m) => m.tags?.includes("chef")).slice(0, 3),
    [],
  );

  const visibleCategories = useMemo(() => {
    if (qr || selectedCat === "all") return categories;
    return categories.filter((c) => c.id === selectedCat);
  }, [qr, selectedCat]);

  const totalVisibleCount = useMemo(
    () => (qr || selectedCat === "all" ? baseFiltered.length : baseFiltered.filter((m) => m.category === selectedCat).length),
    [qr, selectedCat, baseFiltered],
  );

  useEffect(() => {
    if (!qr) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (vis) setActiveQrCat(vis.target.id.replace("cat-", ""));
      },
      { rootMargin: "-160px 0px -60% 0px" },
    );
    document.querySelectorAll("[data-cat]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [qr, baseFiltered]);

  useEffect(() => {
    if (!qr) return;
    const bar = catBar.current;
    const btn = bar?.querySelector<HTMLElement>(`[data-chip="${activeQrCat}"]`);
    if (bar && btn) bar.scrollTo({ left: btn.offsetLeft - 16, behavior: "smooth" });
  }, [qr, activeQrCat]);

  const jumpQr = (id: string) => {
    const el = document.getElementById(`cat-${id}`);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 130, behavior: "smooth" });
  };

  const qtyOf = (id: string) => (hydrated ? cart.filter((c) => c.itemId === id).reduce((s, c) => s + c.qty, 0) : 0);
  const dishMeta = item ? getRichDishDetails(item) : null;

  return (
    <div className="min-w-0">
      {/* Understated Sticky Chapter Navigation & Quiet Filter Strip */}
      <div
        className={cn(
          "sticky z-30 border-b border-white/[0.08] bg-[#0d0a08]/95 backdrop-blur-xl",
          qr ? "top-[60px] -mx-4 px-4 pb-3 pt-2.5" : "top-[72px] pb-3.5 pt-2 lg:top-[76px]",
        )}
      >
        {/* Editorial Chapter Tabs (thin golden underline — like printed menu courses) */}
        <div ref={catBar} className="no-scrollbar flex items-center gap-6 overflow-x-auto border-b border-white/[0.06] sm:justify-center">
          {!qr && (
            <button
              type="button"
              onClick={() => setSelectedCat("all")}
              className={cn(
                "relative shrink-0 pb-3 text-[13.5px] font-semibold tracking-wide transition",
                selectedCat === "all" ? "text-[#f5a623]" : "text-[#a69b90] hover:text-[#faf3ea]",
              )}
            >
              Full Menu
              {selectedCat === "all" && (
                <span className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#f5a623]" />
              )}
            </button>
          )}
          {categories.map((c) => {
            const cnt = baseFiltered.filter((m) => m.category === c.id).length;
            const isActive = qr ? activeQrCat === c.id : selectedCat === c.id;
            return (
              <button
                key={c.id}
                type="button"
                data-chip={c.id}
                onClick={() => (qr ? jumpQr(c.id) : setSelectedCat(c.id))}
                className={cn(
                  "relative shrink-0 pb-3 text-[13.5px] font-semibold tracking-wide transition",
                  isActive ? "text-[#f5a623]" : "text-[#a69b90] hover:text-[#faf3ea]",
                  cnt === 0 && !isActive && "opacity-40",
                )}
              >
                {c.name}
                {isActive && (
                  <span className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#f5a623]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Quiet Search + Minimal Dietary Toggles */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <label className="flex h-9 min-w-[200px] flex-1 items-center gap-2 border-b border-white/[0.12] px-1 transition focus-within:border-[#f5a623] sm:max-w-xs">
            <Search className="size-3.5 shrink-0 text-[#8d8277]" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Find a dish or ingredient…"
              className="min-w-0 flex-1 bg-transparent text-[13px] text-[#faf3ea] outline-none placeholder:text-[#7c7268]"
            />
          </label>

          <div className="flex flex-wrap items-center gap-1.5">
            {([
              ["all", "All", null],
              ["veg", "Veg", "#34d399"],
              ["nonveg", "Non-Veg", "#f87171"],
              ["egg", "Egg", "#f5a623"],
            ] as const).map(([val, lbl, dot]) => {
              const on = dietFilter === val;
              return (
                <button
                  key={val}
                  type="button"
                  onClick={() => setDietFilter(val)}
                  className={cn(
                    "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[12px] font-semibold transition",
                    on
                      ? val === "veg"
                        ? "border-[#34d399]/60 bg-[#0f2920] text-[#34d399]"
                        : val === "nonveg"
                          ? "border-[#f87171]/60 bg-[#2c1414] text-[#f87171]"
                          : "border-[#f5a623]/60 bg-[#291e12] text-[#f5a623]"
                      : "border-white/[0.08] bg-transparent text-[#a69b90] hover:border-white/20 hover:text-[#faf3ea]",
                  )}
                >
                  {dot && <span className="size-1.5 rounded-full" style={{ backgroundColor: dot }} />}
                  {lbl}
                </button>
              );
            })}

            {!qr && (
              <button
                type="button"
                onClick={() => setChefOnly((v) => !v)}
                className={cn(
                  "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[12px] font-semibold transition",
                  chefOnly
                    ? "border-[#c084fc]/60 bg-[#241536] text-[#e9d5ff]"
                    : "border-white/[0.08] bg-transparent text-[#a69b90] hover:border-white/20 hover:text-[#faf3ea]",
                )}
              >
                <Sparkles className="size-3 text-[#f5a623]" />
                Chef&apos;s Signatures
              </button>
            )}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                aria-label="Reset filters"
                className="inline-flex h-8 items-center gap-1 rounded-full px-2.5 text-[12px] font-semibold text-[#f87171] hover:bg-[#2c1414]"
              >
                <RotateCcw className="size-3" /> Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* QR Table Ordering View (keeps compact add-to-order rows) */}
      {qr ? (
        <div className="pb-32">
          {visibleCategories.map((c) => {
            const items = baseFiltered.filter((m) => m.category === c.id);
            if (!items.length) return null;
            return (
              <section key={c.id} id={`cat-${c.id}`} data-cat className="pt-8 first:pt-6">
                <div className="mb-4 border-b border-white/[0.08] pb-3">
                  <h2 className="font-display text-[26px] italic text-[#faf3ea]">{c.name}</h2>
                  <p className="text-[12.5px] text-[#9a8f85]">{c.note}</p>
                </div>
                <ul className="space-y-3">
                  {items.map((m) => (
                    <QrDishRow key={m.id} m={m} qty={qtyOf(m.id)} onOpen={() => setItem(m)} />
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      ) : (
        /* Fine-Dining Printed Menu Folio (Web) */
        <div className="mt-7 pb-12">
          {/* Chef's Signatures Inset Box (only on unfiltered Full Menu view) */}
          {!hasActiveFilters && chefSignatures.length > 0 && (
            <section className="mb-8 rounded-[24px] border border-[#f5a623]/25 bg-gradient-to-br from-[#211429]/80 via-[#181214] to-[#1e1510] p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f5a623]/15 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <ChefHat className="size-4.5 text-[#f5a623]" />
                  <h2 className="font-display text-[24px] italic leading-none text-[#faf3ea]">
                    Chef Vikram&apos;s Signatures
                  </h2>
                </div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#f5a623]">
                  Tonight&apos;s Recommendations
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
                {chefSignatures.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setItem(m)}
                    className="group flex items-start gap-3.5 text-left transition"
                  >
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-full border border-[#f5a623]/30 bg-[#1f1a16]">
                      {m.image ? (
                        <Image src={m.image} alt={m.name} fill sizes="64px" className="object-cover transition duration-500 group-hover:scale-110" />
                      ) : (
                        <span className="grid h-full place-items-center text-lg font-bold text-[#f5a623]">{m.name[0]}</span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="truncate text-[14.5px] font-bold text-[#faf3ea] group-hover:text-[#f5a623]">
                          {m.name}
                        </span>
                        <span className="shrink-0 text-[14px] font-extrabold text-[#f5a623] tnum">
                          {inr(m.price)}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-[#a69b90]">
                        {m.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Main Dark-Linen & Gold-Hairline Menu Folio */}
          <div className="rounded-[28px] border border-[#f5a623]/15 bg-gradient-to-b from-[#161210] via-[#130f0d] to-[#110d0b] px-5 py-7 shadow-[0_32px_80px_-28px_rgba(0,0,0,0.9)] sm:px-10 sm:py-12">
            {visibleCategories.map((c, catIdx) => {
              const items = baseFiltered.filter((m) => m.category === c.id);
              if (!items.length) return null;
              const roman = ROMAN[categories.findIndex((x) => x.id === c.id)] ?? `${catIdx + 1}`;
              return (
                <section
                  key={c.id}
                  id={`cat-${c.id}`}
                  data-cat
                  className="border-b border-white/[0.07] py-9 first:pt-1 last:border-b-0 last:pb-2"
                >
                  {/* Classic Fine-Dining Course Header */}
                  <div className="mb-7 text-center sm:mb-8">
                    <span className="font-display text-[13px] italic tracking-[0.25em] text-[#f5a623]">
                      Course {roman}
                    </span>
                    <h2 className="mt-1 font-display text-[30px] italic leading-tight text-[#faf3ea] sm:text-[38px]">
                      {c.name}
                    </h2>
                    <p className="mx-auto mt-1.5 max-w-lg text-[13.5px] italic text-[#9a8f85]">
                      {c.note}
                    </p>
                    <div className="mx-auto mt-4 flex max-w-[180px] items-center justify-center gap-2">
                      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#f5a623]/45" />
                      <span className="size-1.5 rotate-45 bg-[#f5a623]/70" />
                      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#f5a623]/45" />
                    </div>
                  </div>

                  {/* Authentic 2-Column Fine-Dining Menu Dish Rows with Dotted Price Leaders */}
                  <ul className="grid grid-cols-1 gap-x-12 gap-y-6 lg:grid-cols-2">
                    {items.map((m) => (
                      <li key={m.id}>
                        <button
                          type="button"
                          onClick={() => setItem(m)}
                          className="group flex w-full items-start gap-4 rounded-2xl p-2 -mx-2 text-left transition hover:bg-white/[0.025]"
                        >
                          {/* Tasteful Small Circular Dish Thumbnail */}
                          <div className="relative mt-0.5 size-15 shrink-0 overflow-hidden rounded-full border border-white/[0.1] bg-[#1e1815] transition group-hover:border-[#f5a623]/50 sm:size-17">
                            {m.image ? (
                              <Image
                                src={m.image}
                                alt={m.name}
                                fill
                                sizes="68px"
                                className="object-cover transition duration-500 group-hover:scale-110"
                              />
                            ) : (
                              <span className="grid h-full place-items-center bg-[#241536] font-display text-xl italic text-[#f5a623]">
                                {m.name[0]}
                              </span>
                            )}
                          </div>

                          {/* Dish Name ······· Price + Tasting Notes */}
                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline gap-2">
                              <DietMark diet={m.diet} className="relative top-[1px]" />
                              <h3 className="text-[16px] font-bold tracking-[-0.015em] text-[#faf3ea] transition group-hover:text-[#f5a623] sm:text-[17px]">
                                {m.name}
                              </h3>
                              <span
                                aria-hidden="true"
                                className="mb-1 hidden flex-1 border-b border-dotted border-white/[0.16] sm:block"
                              />
                              <span className="ml-auto shrink-0 text-[16px] font-extrabold text-[#f5a623] tnum sm:ml-0 sm:text-[17px]">
                                {inr(m.price)}
                              </span>
                            </div>

                            <p className="mt-1.5 text-[13px] leading-relaxed text-[#a69b90]">
                              {m.description}
                            </p>

                            {/* Quiet Menu Metadata (Chef's Pick, Signature, Spiced, Prep) */}
                            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold tracking-wide">
                              {m.tags?.includes("chef") && (
                                <span className="uppercase tracking-[0.12em] text-[#f5a623]">
                                  ★ Chef&apos;s Pick
                                </span>
                              )}
                              {m.tags?.includes("bestseller") && (
                                <span className="uppercase tracking-[0.12em] text-[#c084fc]">
                                  House Signature
                                </span>
                              )}
                              {m.tags?.includes("new") && (
                                <span className="uppercase tracking-[0.12em] text-[#34d399]">
                                  New Season
                                </span>
                              )}
                              {m.tags?.includes("spicy") && (
                                <span className="inline-flex items-center gap-1 text-[#f87171]">
                                  <Flame className="size-3" /> Spiced
                                </span>
                              )}
                              <span className="text-[#7c7268]">{m.prep} min · {m.station}</span>
                            </div>
                          </div>
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}

            {totalVisibleCount === 0 && (
              <div className="py-16 text-center">
                <p className="font-display text-[26px] italic text-[#faf3ea]">
                  No dishes match your selection.
                </p>
                <p className="mt-1.5 text-[13.5px] text-[#9a8f85]">
                  Clear your search or dietary filter to view the complete menu.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 rounded-full bg-[#f5a623] px-6 py-2.5 text-[13px] font-extrabold text-[#140e0a]"
                >
                  View Full Menu
                </button>
              </div>
            )}

            {/* Classic Fine-Dining Menu Footer Note */}
            {totalVisibleCount > 0 && (
              <footer className="mt-10 border-t border-white/[0.08] pt-6 text-center">
                <p className="text-[12px] italic text-[#8d8277]">
                  All prices are in Indian Rupees. Applicable GST extra. Please inform your server of any allergies or spice preferences.
                </p>
                <div className="mt-4 flex justify-center">
                  <Link
                    href="/visit"
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-[#f5a623]/35 bg-[#291e12] px-5 text-[12.5px] font-bold text-[#f5a623] transition hover:bg-[#f5a623] hover:text-[#140e0a]"
                  >
                    <MapPin className="size-3.5" /> Visit Indiranagar Dining Room
                  </Link>
                </div>
              </footer>
            )}
          </div>
        </div>
      )}

      {/* QR In-Restaurant Floating Bag Bar ONLY */}
      {qr && hydrated && totals.count > 0 && (
        <div className="fixed inset-x-4 bottom-[calc(72px+env(safe-area-inset-bottom))] z-40 mx-auto max-w-[456px]">
          <button
            onClick={onOpenCart}
            className="flex h-15 w-full items-center justify-between rounded-full border border-[#f5a623]/30 bg-[#241536] pl-5 pr-2 text-white shadow-[0_20px_44px_-12px_rgba(0,0,0,0.75)]"
          >
            <span className="text-left">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#f5a623]">
                {totals.count} item{totals.count > 1 ? "s" : ""}
              </span>
              <span className="text-[16px] font-extrabold tnum">{inr(totals.subtotal)}</span>
            </span>
            <span className="inline-flex h-11 items-center rounded-full bg-[#f5a623] px-5 text-[13.5px] font-extrabold text-[#140e0a]">
              Review order
            </span>
          </button>
        </div>
      )}

      {/* QR uses ItemSheet; Public Website uses Tasting Notes Popup */}
      {qr ? (
        <ItemSheet item={item} onClose={() => setItem(null)} />
      ) : (
        <Sheet
          open={!!item}
          onClose={() => setItem(null)}
          side="center"
          width="max-w-xl"
          dark
          title={item?.name}
          subtitle={
            item
              ? `${categories.find((c) => c.id === item.category)?.name ?? "Coastal"} · ${item.station} Kitchen`
              : ""
          }
          footer={
            item && (
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href="/visit"
                  onClick={() => setItem(null)}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#f5a623] to-[#f7941d] px-5 text-[14px] font-extrabold text-[#140e0a] shadow-md transition hover:brightness-105"
                >
                  <MapPin className="size-4" />
                  Visit &amp; Directions
                </Link>
                <button
                  type="button"
                  onClick={() => setItem(null)}
                  className="inline-flex h-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] px-5 text-[13px] font-bold text-[#faf3ea] hover:border-[#f5a623]/40"
                >
                  Close
                </button>
              </div>
            )
          }
        >
          {item && dishMeta && (
            <div className="space-y-5 p-5 sm:p-6">
              {item.image && (
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#1f1a16]">
                  <Image src={item.image} alt={item.name} fill sizes="560px" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags?.includes("chef") && (
                        <span className="rounded-full bg-[#f5a623] px-3 py-1 text-[10.5px] font-extrabold text-[#140e0a]">
                          CHEF&apos;S PICK
                        </span>
                      )}
                      {item.tags?.includes("bestseller") && (
                        <span className="rounded-full bg-[#5b2699] px-3 py-1 text-[10.5px] font-extrabold text-white">
                          HOUSE SIGNATURE
                        </span>
                      )}
                    </div>
                    <span className="rounded-full bg-[#161210]/90 px-3.5 py-1 text-[16px] font-extrabold text-[#f5a623] ring-1 ring-[#f5a623]/30 tnum">
                      {inr(item.price)}
                    </span>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {[
                  { icon: Clock, label: "Prep Time", val: `${item.prep} min` },
                  { icon: Users, label: "Portion", val: dishMeta.serving },
                  { icon: Flame, label: "Spice", val: dishMeta.spiceLevel },
                  { icon: Utensils, label: "Energy", val: dishMeta.calories },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-white/[0.08] bg-[#120e0c] p-3">
                    <p className="flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-wider text-[#8d8277]">
                      <stat.icon className="size-3 text-[#f5a623]" /> {stat.label}
                    </p>
                    <p className="mt-1 text-[13px] font-extrabold text-[#faf3ea]">{stat.val}</p>
                  </div>
                ))}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <DietMark diet={item.diet} />
                  <p className="text-[12px] font-extrabold uppercase tracking-wider text-[#f5a623]">
                    Tasting Notes
                  </p>
                </div>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#d6cbc0]">{item.description}</p>
                <p className="mt-2.5 flex items-start gap-2 rounded-xl border border-[#9333ea]/25 bg-[#241536]/60 p-3 text-[12.5px] leading-relaxed text-[#e9d5ff]">
                  <ChefHat className="mt-0.5 size-4 shrink-0 text-[#c084fc]" />
                  <span>{dishMeta.craftNote}</span>
                </p>
              </div>

              <div>
                <p className="text-[11.5px] font-extrabold uppercase tracking-wider text-[#8d8277]">
                  Key Ingredients
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {dishMeta.ingredients.map((ing) => (
                    <span
                      key={ing}
                      className="rounded-full border border-white/[0.1] bg-[#120e0c] px-3 py-1 text-[12px] font-semibold capitalize text-[#d6cbc0]"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#f5a623]/25 bg-[#2b1f0f]/60 p-3.5">
                  <p className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#f5a623]">
                    <Wine className="size-3.5" /> Chef&apos;s Pairing
                  </p>
                  <p className="mt-1 text-[13px] font-bold text-[#faf3ea]">{dishMeta.pairing}</p>
                </div>
                <div className="rounded-2xl border border-white/[0.08] bg-[#120e0c] p-3.5">
                  <p className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#a69b90]">
                    <AlertCircle className="size-3.5" /> Dietary &amp; Allergens
                  </p>
                  <p className="mt-1 text-[13px] font-bold text-[#faf3ea]">{dishMeta.allergens.join(" · ")}</p>
                </div>
              </div>
            </div>
          )}
        </Sheet>
      )}
    </div>
  );
}

function QrDishRow({ m, qty, onOpen }: { m: MenuItem; qty: number; onOpen: () => void }) {
  return (
    <li className="group flex gap-4 rounded-2xl border border-white/[0.08] bg-[#161210] p-4 transition hover:border-[#f5a623]/35 sm:gap-5 sm:p-5">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <DietMark diet={m.diet} />
          {m.tags?.includes("bestseller") && (
            <span className="rounded-full border border-[#f5a623]/30 bg-[#2b1f0f] px-2.5 py-0.5 text-[10px] font-bold text-[#f5a623]">
              Signature
            </span>
          )}
          {m.tags?.includes("chef") && (
            <span className="rounded-full bg-[#f5a623] px-2.5 py-0.5 text-[10px] font-bold text-[#140e0a]">
              Chef&apos;s pick
            </span>
          )}
          {m.tags?.includes("spicy") && <Flame className="size-3.5 text-[#f87171]" aria-label="Spicy" />}
        </div>

        <button onClick={onOpen} className="mt-2 block text-left">
          <h3 className="text-[17px] font-extrabold tracking-[-0.02em] text-[#faf3ea] group-hover:text-[#f5a623]">
            {m.name}
          </h3>
        </button>

        <p className="mt-1 flex flex-wrap items-baseline gap-x-2.5 text-[15px]">
          <span className="font-extrabold text-[#faf3ea] tnum">{inr(m.price)}</span>
          <span className="text-[12px] text-[#8d8277]">{m.prep} min</span>
        </p>

        <p className="mt-1.5 line-clamp-2 max-w-lg text-[13px] leading-relaxed text-[#9a8f85]">{m.description}</p>
      </div>

      <div className="relative w-28 shrink-0">
        <button
          onClick={onOpen}
          className="relative block aspect-square w-full overflow-hidden rounded-2xl bg-[#1f1a16]"
          aria-label={`Open ${m.name}`}
        >
          {m.image ? (
            <Image src={m.image} alt={m.name} fill sizes="112px" className="object-cover" />
          ) : (
            <span className="grid h-full place-items-center bg-[#241536] text-2xl font-extrabold text-[#f5a623]">
              {m.name[0]}
            </span>
          )}
        </button>
        <button
          onClick={onOpen}
          className={cn(
            "absolute -bottom-2.5 left-1/2 flex h-8.5 -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full px-3.5 text-[12px] font-bold shadow-md transition",
            qty > 0
              ? "bg-[#f5a623] text-[#140e0a]"
              : "border border-[#f5a623]/30 bg-[#161210] text-[#f5a623] hover:bg-[#f5a623] hover:text-[#140e0a]",
          )}
        >
          {qty > 0 ? `${qty} added` : <><Plus className="size-3.5" /> Add</>}
        </button>
      </div>
    </li>
  );
}
