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
  Users,
  Utensils,
  Wine,
} from "lucide-react";
import { DietMark, Sheet } from "@/components/ui";
import { categories, menu, type Diet, type MenuItem } from "@/lib/menu";
import { cartTotals, useHydrated, useStore } from "@/lib/store";
import { cn, inr } from "@/lib/utils";
import { ItemSheet } from "./item-sheet";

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
      {/* Minimal Sticky Category Tabs & Filter Row */}
      <div
        className={cn(
          "sticky z-30 backdrop-blur-xl",
          qr
            ? "top-[60px] -mx-4 border-b border-[#e6cec7] bg-[#fcf6f4]/95 px-4 pb-3 pt-2.5 text-[#1f0812]"
            : "top-[72px] border-b border-white/[0.1] bg-[#320b1b]/95 pb-3.5 pt-2 lg:top-[76px]",
        )}
      >
        <div
          ref={catBar}
          className={cn(
            "no-scrollbar flex items-center gap-6 overflow-x-auto sm:justify-center",
            qr ? "border-b border-[#e6cec7]" : "border-b border-white/[0.08]",
          )}
        >
          {!qr && (
            <button
              type="button"
              onClick={() => setSelectedCat("all")}
              className={cn(
                "relative shrink-0 pb-3 text-[13px] font-semibold tracking-wide transition",
                selectedCat === "all" ? "text-[#fcf5f3]" : "text-[#caa6b0] hover:text-[#fcf5f3]",
              )}
            >
              Full Menu
              {selectedCat === "all" && (
                <span className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#ea4849]" />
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
                  "relative shrink-0 pb-3 text-[13px] font-semibold tracking-wide transition",
                  qr
                    ? isActive
                      ? "text-[#910a21]"
                      : "text-[#6a4b54] hover:text-[#1f0812]"
                    : isActive
                      ? "text-[#fcf5f3]"
                      : "text-[#caa6b0] hover:text-[#fcf5f3]",
                  cnt === 0 && !isActive && "opacity-35",
                )}
              >
                {c.name}
                {isActive && (
                  <span className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#ea4849]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Search + Filter Toggles */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <label
            className={cn(
              "flex h-9 min-w-[200px] flex-1 items-center gap-2 border-b px-1 transition sm:max-w-xs",
              qr
                ? "border-[#e0c3ba] focus-within:border-[#910a21]"
                : "border-white/[0.15] focus-within:border-[#ff8e83]",
            )}
          >
            <Search className={cn("size-3.5 shrink-0", qr ? "text-[#7a535f]" : "text-[#caa6b0]")} />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search menu…"
              className={cn(
                "min-w-0 flex-1 bg-transparent text-[13px] outline-none",
                qr
                  ? "text-[#1f0812] placeholder:text-[#8c6672]"
                  : "text-[#fcf5f3] placeholder:text-[#b58e99]",
              )}
            />
          </label>

          <div className="flex flex-wrap items-center gap-1.5">
            {([
              ["all", "All"],
              ["veg", "Veg"],
              ["nonveg", "Non-Veg"],
              ["egg", "Egg"],
            ] as const).map(([val, lbl]) => {
              const on = dietFilter === val;
              return (
                <button
                  key={val}
                  type="button"
                  onClick={() => setDietFilter(val)}
                  className={cn(
                    "inline-flex h-7.5 items-center rounded-full border px-3 text-[12px] font-semibold transition",
                    on
                      ? "border-[#f6ebe8] bg-[#f6ebe8] text-[#240a16]"
                      : qr
                        ? "border-[#e0c3ba] bg-[#f6ebe8] text-[#6a4b54] hover:border-[#e64346]/45 hover:text-[#910a21]"
                        : "border-white/[0.14] bg-white/[0.03] text-[#d5b6be] hover:border-white/30 hover:text-[#fcf5f3]",
                  )}
                >
                  {lbl}
                </button>
              );
            })}

            {!qr && (
              <button
                type="button"
                onClick={() => setChefOnly((v) => !v)}
                className={cn(
                  "inline-flex h-7.5 items-center rounded-full border px-3 text-[12px] font-semibold transition",
                  chefOnly
                    ? "border-[#ea4849] bg-[#ea4849] text-white shadow-sm"
                    : "border-white/[0.14] bg-white/[0.03] text-[#d5b6be] hover:border-[#ff8e83]/50 hover:text-[#fcf5f3]",
                )}
              >
                Chef&apos;s Picks
              </button>
            )}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                aria-label="Reset filters"
                className={cn(
                  "inline-flex h-7.5 items-center gap-1 rounded-full px-2.5 text-[12px] font-semibold transition",
                  qr ? "text-[#910a21] hover:underline" : "text-[#ff8e83] hover:text-[#fcf5f3]",
                )}
              >
                <RotateCcw className="size-3" /> Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* QR Table Ordering View */}
      {qr ? (
        <div className="pb-32">
          {visibleCategories.map((c) => {
            const items = baseFiltered.filter((m) => m.category === c.id);
            if (!items.length) return null;
            return (
              <section key={c.id} id={`cat-${c.id}`} data-cat className="pt-8 first:pt-6">
                <div className="mb-4 border-b border-[#e6cec7] pb-3">
                  <h2 className="font-display text-[26px] italic text-[#1f0812]">{c.name}</h2>
                  <p className="text-[12.5px] text-[#6a4b54]">{c.note}</p>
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
        /* Clean Fine-Dining Menu Folio (Web) */
        <div className="mt-8 pb-12">
          {/* Chef's Signatures Strip */}
          {!hasActiveFilters && chefSignatures.length > 0 && (
            <section className="mb-8 rounded-[24px] border border-[#e8d2cc] bg-[#f6ebe8] p-5 shadow-[0_18px_40px_-24px_rgba(14,2,8,0.65)] sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#e6cec7] pb-3">
                <h2 className="font-display text-[21px] italic text-[#1f0812]">
                  Chef&apos;s Recommendations
                </h2>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#910a21]">
                  House Signatures
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
                {chefSignatures.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setItem(m)}
                    className="group flex items-start gap-3 text-left transition"
                  >
                    <div className="relative size-13 shrink-0 overflow-hidden rounded-full border border-[#e4cac2] bg-[#f3ddd8] transition group-hover:border-[#e64346]/45">
                      {m.image ? (
                        <Image
                          src={m.image}
                          alt={m.name}
                          fill
                          sizes="52px"
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <span className="grid h-full place-items-center text-sm font-medium text-[#6a4b54]">
                          {m.name[0]}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="truncate text-[14px] font-semibold text-[#1f0812] group-hover:text-[#910a21]">
                          {m.name}
                        </span>
                        <span className="shrink-0 text-[13.5px] font-bold text-[#910a21] tnum">
                          {inr(m.price)}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-[#6a4b54]">
                        {m.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Main Matte Warm Blush-Peach Menu Sheet */}
          <div className="rounded-[26px] border border-[#e8d2cc] bg-[#f6ebe8] px-5 py-7 shadow-[0_22px_50px_-24px_rgba(14,2,8,0.75)] sm:px-10 sm:py-11">
            {visibleCategories.map((c, catIdx) => {
              const items = baseFiltered.filter((m) => m.category === c.id);
              if (!items.length) return null;
              const num = String(categories.findIndex((x) => x.id === c.id) + 1 || catIdx + 1).padStart(2, "0");
              return (
                <section
                  key={c.id}
                  id={`cat-${c.id}`}
                  data-cat
                  className="border-b border-[#e6cec7] py-9 first:pt-1 last:border-b-0 last:pb-2"
                >
                  {/* Course Heading */}
                  <div className="mb-7 flex flex-col items-center text-center sm:mb-8">
                    <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#910a21]">
                      {num}
                    </span>
                    <h2 className="mt-1 font-display text-[28px] italic leading-tight text-[#1f0812] sm:text-[34px]">
                      {c.name}
                    </h2>
                    <p className="mt-1 max-w-md text-[13px] text-[#6a4b54]">{c.note}</p>
                    <span className="mt-3.5 h-px w-10 bg-[#e64346]/50" />
                  </div>

                  {/* Clean 2-Column Dish List */}
                  <ul className="grid grid-cols-1 gap-x-12 gap-y-6 lg:grid-cols-2">
                    {items.map((m) => {
                      const tagLabel = m.tags?.includes("chef")
                        ? "Chef's pick"
                        : m.tags?.includes("bestseller")
                          ? "House favourite"
                          : m.tags?.includes("new")
                            ? "Seasonal"
                            : null;
                      return (
                        <li key={m.id}>
                          <button
                            type="button"
                            onClick={() => setItem(m)}
                            className="group -mx-2 flex w-full items-start gap-3.5 rounded-xl p-2 text-left transition hover:bg-[#efe0db]/75"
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

                              <p className="mt-1 text-[13px] leading-relaxed text-[#6a4b54]">
                                {m.description}
                              </p>

                              <p className="mt-1.5 text-[11px] text-[#7a535f]">
                                {tagLabel && <span className="font-semibold text-[#910a21]">{tagLabel} · </span>}
                                {m.tags?.includes("spicy") && <span>Spiced · </span>}
                                {m.prep} min · {m.station}
                              </p>
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              );
            })}

            {totalVisibleCount === 0 && (
              <div className="py-16 text-center">
                <p className="font-display text-[24px] italic text-[#1f0812]">
                  No dishes match your selection.
                </p>
                <p className="mt-1.5 text-[13px] text-[#6a4b54]">
                  Clear your search or dietary filter to see the complete menu.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 rounded-full bg-gradient-to-r from-[#ea4849] to-[#de3740] px-5 py-2 text-[12.5px] font-extrabold text-white shadow-sm transition hover:brightness-105"
                >
                  View Full Menu
                </button>
              </div>
            )}

            {totalVisibleCount > 0 && (
              <footer className="mt-8 border-t border-[#e6cec7] pt-6 text-center">
                <p className="text-[12px] text-[#7a535f]">
                  Prices in INR · Applicable GST extra · Please inform your server of any allergies or spice preferences.
                </p>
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
            className="flex h-15 w-full items-center justify-between rounded-full border border-white/15 bg-[#320b1b] pl-5 pr-2 text-white shadow-[0_20px_44px_-12px_rgba(31,8,18,0.65)]"
          >
            <span className="text-left">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#ff8e83]">
                {totals.count} item{totals.count > 1 ? "s" : ""}
              </span>
              <span className="text-[16px] font-bold tnum">{inr(totals.subtotal)}</span>
            </span>
            <span className="inline-flex h-11 items-center rounded-full bg-gradient-to-r from-[#ea4849] to-[#de3740] px-5 text-[13px] font-bold text-white">
              Review order
            </span>
          </button>
        </div>
      )}

      {/* QR uses ItemSheet; Public Website uses Calm Dish Details Popup */}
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
                  className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ea4849] to-[#de3740] px-5 text-[13.5px] font-bold text-white shadow-sm transition hover:brightness-105"
                >
                  <MapPin className="size-4" />
                  Visit &amp; Directions
                </Link>
                <button
                  type="button"
                  onClick={() => setItem(null)}
                  className="inline-flex h-10 items-center justify-center rounded-full border border-[#e0c3ba] bg-[#fcf6f4] px-5 text-[13px] font-semibold text-[#4c2734] transition hover:border-[#e64346]/45 hover:text-[#910a21]"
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
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#200a17]">
                  <Image src={item.image} alt={item.name} fill sizes="560px" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <span className="rounded-full border border-white/20 bg-[#200a17]/85 px-3 py-1 text-[11px] font-semibold text-[#ff8e83] backdrop-blur-md">
                      {item.tags?.includes("chef")
                        ? "Chef's Pick"
                        : item.tags?.includes("bestseller")
                          ? "House Favourite"
                          : `${item.station} Kitchen`}
                    </span>
                    <span className="rounded-full border border-white/20 bg-[#200a17]/85 px-3.5 py-1 text-[15px] font-bold text-[#fcf5f3] backdrop-blur-md tnum">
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
                  <div key={stat.label} className="rounded-xl border border-[#e6cec7] bg-[#fcf6f4] p-3">
                    <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#7a535f]">
                      <stat.icon className="size-3 text-[#d94e4a]" /> {stat.label}
                    </p>
                    <p className="mt-1 text-[12.5px] font-semibold text-[#1f0812]">{stat.val}</p>
                  </div>
                ))}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <DietMark diet={item.diet} />
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6a4b54]">
                    Tasting Notes
                  </p>
                </div>
                <p className="mt-2 text-[14px] leading-relaxed text-[#4c2734]">{item.description}</p>
                <p className="mt-2.5 flex items-start gap-2 rounded-xl border border-[#e6cec7] bg-[#fcf6f4] p-3 text-[12.5px] leading-relaxed text-[#6a4b54]">
                  <ChefHat className="mt-0.5 size-4 shrink-0 text-[#d94e4a]" />
                  <span>{dishMeta.craftNote}</span>
                </p>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7a535f]">
                  Key Ingredients
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {dishMeta.ingredients.map((ing) => (
                    <span
                      key={ing}
                      className="rounded-full border border-[#e6cec7] bg-[#fcf6f4] px-3 py-1 text-[12px] capitalize text-[#4c2734]"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-[#e6cec7] bg-[#fcf6f4] p-3.5">
                  <p className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-[#6a4b54]">
                    <Wine className="size-3.5 text-[#d94e4a]" /> Suggested Pairing
                  </p>
                  <p className="mt-1 text-[13px] font-medium text-[#1f0812]">{dishMeta.pairing}</p>
                </div>
                <div className="rounded-xl border border-[#e6cec7] bg-[#fcf6f4] p-3.5">
                  <p className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-[#6a4b54]">
                    <AlertCircle className="size-3.5 text-[#6a4b54]" /> Allergens
                  </p>
                  <p className="mt-1 text-[13px] font-medium text-[#1f0812]">{dishMeta.allergens.join(" · ")}</p>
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
    <li className="group flex gap-4 rounded-2xl border border-[#e6cec7] bg-[#f6ebe8] p-4 transition hover:border-[#d8b7ad] sm:gap-5 sm:p-5">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <DietMark diet={m.diet} />
          {m.tags?.includes("chef") && (
            <span className="text-[11px] font-semibold text-[#910a21]">Chef&apos;s pick</span>
          )}
          {m.tags?.includes("bestseller") && !m.tags?.includes("chef") && (
            <span className="text-[11px] font-semibold text-[#6a4b54]">House favourite</span>
          )}
        </div>

        <button onClick={onOpen} className="mt-1.5 block text-left">
          <h3 className="text-[16px] font-semibold tracking-[-0.01em] text-[#1f0812] group-hover:text-[#910a21]">
            {m.name}
          </h3>
        </button>

        <p className="mt-1 flex flex-wrap items-baseline gap-x-2.5 text-[14.5px]">
          <span className="font-semibold text-[#910a21] tnum">{inr(m.price)}</span>
          <span className="text-[12px] text-[#7a535f]">{m.prep} min</span>
        </p>

        <p className="mt-1.5 line-clamp-2 max-w-lg text-[13px] leading-relaxed text-[#6a4b54]">{m.description}</p>
      </div>

      <div className="relative w-26 shrink-0">
        <button
          onClick={onOpen}
          className="relative block aspect-square w-full overflow-hidden rounded-xl bg-[#f3e2dd]"
          aria-label={`Open ${m.name}`}
        >
          {m.image ? (
            <Image src={m.image} alt={m.name} fill sizes="104px" className="object-cover" />
          ) : (
            <span className="grid h-full place-items-center bg-[#f3ddd8] text-xl font-medium text-[#6a4b54]">
              {m.name[0]}
            </span>
          )}
        </button>
        <button
          onClick={onOpen}
          className={cn(
            "absolute -bottom-2.5 left-1/2 flex h-8 -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full px-3.5 text-[12px] font-semibold shadow-md transition",
            qty > 0
              ? "bg-[#e64346] text-white"
              : "border border-[#d8b7ad] bg-[#fcf6f4] text-[#910a21] hover:border-[#e64346] hover:bg-[#e64346] hover:text-white",
          )}
        >
          {qty > 0 ? `${qty} added` : <><Plus className="size-3.5" /> Add</>}
        </button>
      </div>
    </li>
  );
}
