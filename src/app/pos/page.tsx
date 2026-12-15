"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Bookmark,
  ChefHat,
  ClipboardList,
  CreditCard,
  Delete,
  FileDown,
  LayoutGrid,
  Minus,
  PauseCircle,
  Percent,
  Plus,
  Printer,
  ScanBarcode,
  Search,
  Smartphone,
  SplitSquareHorizontal,
  Store,
  Trash2,
  UserRound,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { DEFAULT_BRAND_LOGO } from "@/components/brand";
import { Button, DietMark, Select, Sheet } from "@/components/ui";
import { customers as seedCustomers, tables } from "@/lib/data";
import { categories, menu, type MenuItem } from "@/lib/menu";
import { downloadInvoicePdf, downloadReceiptPdf } from "@/lib/pdf-documents";
import { useHydrated, useStore } from "@/lib/store";
import { cn, inr } from "@/lib/utils";

type Line = { id: string; item: MenuItem; qty: number; variant?: string; extra: number; note?: string };
type Held = { id: string; label: string; lines: Line[] };

export default function POS() {
  const [mode, setMode] = useState<"Dine-in" | "Takeaway">("Dine-in");
  const [table, setTable] = useState("07");
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const [lines, setLines] = useState<Line[]>([]);
  const [discount, setDiscount] = useState(0);
  const [held, setHeld] = useState<Held[]>([
    { id: "H1", label: "Table 03 · Meera", lines: [] },
    { id: "H2", label: "Takeaway · Rohan", lines: [] },
  ]);
  const [payOpen, setPayOpen] = useState(false);
  const [ticketOpen, setTicketOpen] = useState(false);
  const [variantFor, setVariantFor] = useState<MenuItem | null>(null);
  const [customerList, setCustomerList] = useState(() =>
    seedCustomers.map((c) => ({ id: c.id, name: c.name, phone: c.phone, visits: c.visits, tier: c.tier })),
  );
  const [guest, setGuest] = useState<{ name: string; phone: string } | null>(null);
  const [guestOpen, setGuestOpen] = useState(false);
  const [guestTab, setGuestTab] = useState<"existing" | "new">("existing");
  const [guestSearch, setGuestSearch] = useState("");
  const [newGuestName, setNewGuestName] = useState("");
  const [newGuestPhone, setNewGuestPhone] = useState("");
  const hydrated = useHydrated();
  const placeOrder = useStore((s) => s.placeOrder);
  const activeTenant = useStore((s) => s.activeTenant);
  const tenantLogos = useStore((s) => s.tenantLogos);
  const tenantName = hydrated ? activeTenant.name : "Demo Restaurant";
  const tenantCity = hydrated ? activeTenant.city : "Bengaluru";
  const tenantGstin = hydrated ? activeTenant.gstin : "29AAKCN4821M1Z6";
  const tenantSlug = hydrated ? activeTenant.slug : "neela";
  const customLogo = (hydrated && tenantLogos[tenantSlug]) || DEFAULT_BRAND_LOGO;

  const items = useMemo(
    () =>
      menu.filter(
        (m) => (cat === "all" || m.category === cat) && (!q || m.name.toLowerCase().includes(q.toLowerCase())),
      ),
    [cat, q],
  );
  const subtotal = lines.reduce((s, l) => s + (l.item.price + l.extra) * l.qty, 0);
  const disc = Math.round((subtotal * discount) / 100);
  const cgst = Math.round((subtotal - disc) * 0.025);
  const total = subtotal - disc + cgst * 2;
  const count = lines.reduce((s, l) => s + l.qty, 0);

  const add = (item: MenuItem, variant?: { label: string; price: number }) => {
    if (item.variants && !variant) return setVariantFor(item);
    setLines((ls) => {
      const id = item.id + (variant?.label ?? "");
      const ex = ls.find((l) => l.id === id);
      if (ex) return ls.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l));
      return [...ls, { id, item, qty: 1, variant: variant?.label, extra: variant?.price ?? 0 }];
    });
  };
  const qty = (id: string, d: number) =>
    setLines((ls) => ls.flatMap((l) => (l.id === id ? (l.qty + d <= 0 ? [] : [{ ...l, qty: l.qty + d }]) : [l])));

  const sendKot = () => {
    if (!lines.length) return;
    const o = placeOrder({
      source: "POS",
      table: mode === "Dine-in" ? table : undefined,
      mode,
      customer: guest ? `${guest.name} (${guest.phone})` : mode === "Dine-in" ? `Table ${table}` : "Counter guest",
      total,
      lines: lines.map((l) => ({
        name: l.item.name,
        qty: l.qty,
        mods: l.variant ? [l.variant] : [],
        station: l.item.station,
      })),
    });
    toast.success(`KOT sent · ${o.id}`, {
      description: `${count} items → ${Array.from(new Set(lines.map((l) => l.item.station))).join(", ")}`,
    });
    return o.id;
  };

  const hold = () => {
    if (!lines.length) return;
    setHeld((h) => [
      ...h,
      { id: `H${h.length + 1}`, label: `${mode === "Dine-in" ? `Table ${table}` : mode} · ${count} items`, lines },
    ]);
    setLines([]);
    toast("Saved as draft", { description: "Resume it anytime from Held orders." });
  };

  const Ticket = (
    <div className="flex h-full flex-col bg-[#161210] text-[#faf3ea]">
      <div className="space-y-3 border-b border-white/[0.08] p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[16px] font-extrabold tracking-[-0.02em] text-[#faf3ea]">Current Order</h2>
          <span className="rounded-full border border-[#34d399]/25 bg-[#0f2920] px-2.5 py-1 text-[11.5px] font-bold text-[#34d399]">
            {mode === "Dine-in" ? `Table ${table}` : mode}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-1 rounded-xl border border-white/[0.07] bg-[#120e0c] p-1">
          {(["Dine-in", "Takeaway"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={cn(
                "rounded-lg py-1.5 text-[12px] font-bold transition",
                mode === m ? "bg-[#f5a623] text-[#140e0a] shadow-xs" : "text-[#a69b90] hover:text-[#faf3ea]",
              )}
            >
              {m}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2">
          {mode === "Dine-in" ? (
            <Select
              value={table}
              onChange={(e) => setTable(e.target.value)}
              className="h-9 rounded-xl border-white/[0.1] bg-[#120e0c] text-[12.5px] text-[#faf3ea]"
            >
              {tables.map((t) => (
                <option key={t.id} value={t.label} className="bg-[#161210] text-[#faf3ea]">
                  Table {t.label} · {t.status}
                </option>
              ))}
            </Select>
          ) : (
            <Select className="h-9 rounded-xl border-white/[0.1] bg-[#120e0c] text-[12.5px] text-[#faf3ea]">
              <option className="bg-[#161210] text-[#faf3ea]">Pickup · 20 min</option>
            </Select>
          )}
          <button
            onClick={() => setGuestOpen(true)}
            className={cn(
              "flex h-9 items-center gap-2 rounded-xl border px-3 text-left text-[12.5px] font-semibold transition",
              guest
                ? "border-[#5b2699]/45 bg-[#241536] text-[#e9d5ff]"
                : "border-white/[0.1] bg-[#120e0c] text-[#d6cbc0] hover:border-[#f5a623]/40 hover:bg-[#1e1815]",
            )}
          >
            <UserRound className="size-3.5 shrink-0 text-[#c084fc]" />
            <span className="truncate">{guest ? guest.name : "Add customer"}</span>
          </button>
        </div>
        {guest && (
          <div className="flex items-center justify-between gap-2 rounded-xl border border-[#5b2699]/35 bg-[#241536] px-3 py-2 text-[12px]">
            <div className="min-w-0">
              <p className="truncate font-bold text-[#faf3ea]">{guest.name}</p>
              <p className="font-mono text-[11px] text-[#c084fc]">{guest.phone}</p>
            </div>
            <button
              type="button"
              onClick={() => setGuest(null)}
              className="grid size-6 shrink-0 place-items-center rounded-lg text-[#a69b90] hover:bg-white/10 hover:text-[#f87171]"
              aria-label="Remove customer"
            >
              <X className="size-3.5" />
            </button>
          </div>
        )}
      </div>

      <div className="thin-scroll min-h-0 flex-1 overflow-y-auto">
        {lines.length === 0 ? (
          <div className="grid h-full min-h-48 place-items-center p-8 text-center">
            <div>
              <span className="mx-auto grid size-12 place-items-center rounded-2xl border border-[#5b2699]/30 bg-[#241536] text-[#c084fc]">
                <ClipboardList className="size-5" />
              </span>
              <p className="mt-3 text-[16px] font-bold text-[#faf3ea]">New Order</p>
              <p className="mt-1 text-[12.5px] text-[#9a8f85]">
                Tap dishes on the left or scan a barcode to start billing.
              </p>
            </div>
          </div>
        ) : (
          <ul className="divide-y divide-white/[0.07]">
            {lines.map((l) => (
              <li key={l.id} className="flex items-center gap-3 px-4 py-3">
                <div className="relative size-11 shrink-0 overflow-hidden rounded-xl bg-[#211b19]">
                  {l.item.image ? (
                    <Image src={l.item.image} alt="" fill sizes="44px" className="object-cover" />
                  ) : (
                    <span className="grid h-full place-items-center text-sm font-bold text-[#f5a623]">{l.item.name[0]}</span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13.5px] font-bold text-[#faf3ea]">{l.item.name}</p>
                  <p className="text-[11.5px] font-medium text-[#a69b90]">
                    {inr(l.item.price + l.extra)}
                    {l.variant ? ` · ${l.variant}` : ""}
                  </p>
                </div>
                <div className="flex items-center rounded-lg border border-white/[0.1] bg-[#120e0c]">
                  <button
                    className="grid size-7 place-items-center text-[#d6cbc0] hover:text-[#f5a623]"
                    onClick={() => qty(l.id, -1)}
                    aria-label="Less"
                  >
                    <Minus className="size-3" />
                  </button>
                  <span className="w-5 text-center text-[12.5px] font-bold text-[#faf3ea] tnum">{l.qty}</span>
                  <button
                    className="grid size-7 place-items-center text-[#d6cbc0] hover:text-[#f5a623]"
                    onClick={() => qty(l.id, 1)}
                    aria-label="More"
                  >
                    <Plus className="size-3" />
                  </button>
                </div>
                <button
                  onClick={() => qty(l.id, -l.qty)}
                  className="grid size-7 shrink-0 place-items-center rounded-lg text-[#f87171]/75 hover:bg-[#2c1414] hover:text-[#f87171]"
                  aria-label="Remove item"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="safe-bottom border-t border-white/[0.08] bg-[#151110] p-4">
        <div className="mb-3 flex gap-1.5">
          {[0, 10, 15, 20].map((d) => (
            <button
              key={d}
              onClick={() => {
                setDiscount(d);
                if (d > 15) toast("Manager PIN required above 15%", { description: "Approved by Ananya R. (demo)" });
              }}
              className={cn(
                "flex-1 rounded-xl border py-1.5 text-[12px] font-bold transition tnum",
                discount === d
                  ? "border-[#f5a623] bg-[#291e12] text-[#f5a623]"
                  : "border-white/[0.08] bg-[#120e0c] text-[#a69b90] hover:border-white/[0.16] hover:text-[#faf3ea]",
              )}
            >
              {d ? `${d}%` : <span className="inline-flex items-center gap-1"><Percent className="size-3" />0%</span>}
            </button>
          ))}
        </div>

        <dl className="space-y-1.5 text-[13px] text-[#a69b90]">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd className="font-semibold text-[#faf3ea] tnum">{inr(subtotal)}</dd>
          </div>
          {disc > 0 && (
            <div className="flex justify-between text-[#34d399]">
              <dt>Discount ({discount}%)</dt>
              <dd className="font-semibold tnum">− {inr(disc)}</dd>
            </div>
          )}
          <div className="flex justify-between">
            <dt>Tax (GST 5%)</dt>
            <dd className="font-semibold text-[#faf3ea] tnum">{inr(cgst * 2)}</dd>
          </div>
        </dl>

        <div className="mt-3 flex items-baseline justify-between border-t border-white/[0.08] pt-3">
          <span className="text-[14px] font-bold text-[#faf3ea]">Total</span>
          <span className="text-[24px] font-extrabold leading-none text-[#f5a623] tnum">{inr(total)}</span>
        </div>

        <div className="mt-4 space-y-2">
          <button
            onClick={() => {
              setTicketOpen(false);
              setPayOpen(true);
            }}
            disabled={!lines.length}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#f5a623] to-[#f7941d] text-[14.5px] font-extrabold text-[#140e0a] shadow-[0_10px_24px_-8px_rgba(245,166,35,0.65)] transition hover:brightness-105 disabled:opacity-40"
          >
            Charge {lines.length ? inr(total) : ""} <ArrowRight className="size-4" />
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={hold}
              disabled={!lines.length}
              className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#5b2699]/45 bg-[#241536] text-[13px] font-bold text-[#e9d5ff] transition hover:bg-[#311b4a] disabled:opacity-40"
            >
              <Bookmark className="size-3.5" /> Save as Draft
            </button>
            <button
              onClick={sendKot}
              disabled={!lines.length}
              className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#211b19] text-[13px] font-bold text-[#faf3ea] transition hover:border-[#f5a623]/40 hover:bg-[#2a221f] disabled:opacity-40"
            >
              <ChefHat className="size-3.5 text-[#f5a623]" /> Send KOT
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div
      className="admin-theme flex h-dvh overflow-hidden bg-[#120e0d] text-[#faf3ea]"
      style={{
        backgroundImage:
          "radial-gradient(60% 42% at 15% 0%, rgba(91,38,153,0.16), transparent 65%), radial-gradient(45% 35% at 88% 4%, rgba(245,166,35,0.08), transparent 62%)",
      }}
    >
      {/* Dark Espresso Side Rail */}
      <aside className="hidden w-[76px] shrink-0 flex-col items-center gap-2 border-r border-white/[0.08] bg-[#151110]/95 py-4 md:flex">
        <Link
          href="/admin"
          className="mb-4 grid size-10 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-[#5b2699] to-[#4e1d84] text-[#f5a623] shadow-[0_8px_18px_-6px_rgba(91,38,153,0.65)]"
          title={`Back to ${tenantName} Admin`}
        >
          <Store className="size-5" />
        </Link>
        {[
          [LayoutGrid, "POS", "/pos", true],
          [ClipboardList, "Orders", "/admin/orders"],
          [ChefHat, "Kitchen", "/kitchen"],
        ].map(([I, l, h, a]) => {
          const Icon = I as typeof ChefHat;
          return (
            <Link
              key={l as string}
              href={h as string}
              className={cn(
                "flex w-14 flex-col items-center gap-1 rounded-xl py-2.5 text-[10.5px] font-semibold transition",
                a ? "bg-[#291e12] text-[#f5a623]" : "text-[#a69b90] hover:bg-white/[0.05] hover:text-[#faf3ea]",
              )}
            >
              <Icon className="size-5" strokeWidth={a ? 2.1 : 1.75} />
              {l as string}
            </Link>
          );
        })}
        <Link
          href="/admin"
          className="mt-auto flex w-14 flex-col items-center gap-1 rounded-xl py-2.5 text-[10.5px] font-semibold text-[#a69b90] hover:bg-white/[0.05] hover:text-[#faf3ea]"
        >
          <ArrowLeft className="size-5" strokeWidth={1.75} />
          Admin
        </Link>
      </aside>

      {/* Main Catalogue */}
      <section className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 border-b border-white/[0.08] bg-[#161210]/90 px-4 py-2.5 backdrop-blur-md sm:px-6">
          <Link href="/admin" className="flex shrink-0 items-center" aria-label={`Back to ${tenantName} Admin`}>
            <img
              src={customLogo}
              alt={tenantName}
              className="h-10 w-auto max-w-[140px] object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]"
            />
          </Link>
          <div className="hidden border-l border-white/[0.08] pl-3 sm:block">
            <p className="text-[13px] font-extrabold leading-none tracking-[-0.01em] text-[#f5a623]">POS 01</p>
            <p className="mt-1 text-[11.5px] font-medium text-[#9a8f85]">Arjun N. · {tenantCity} · Dinner Service</p>
          </div>
          <label className="ml-auto flex h-10 w-full max-w-sm items-center gap-2 rounded-xl border border-white/[0.1] bg-[#120e0c] px-3.5 focus-within:border-[#f5a623]">
            <Search className="size-4 text-[#9a8f85]" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search menu items or scan…"
              className="min-w-0 flex-1 bg-transparent text-[13.5px] text-[#faf3ea] outline-none placeholder:text-[#7c7268]"
            />
            <ScanBarcode className="size-4 text-[#9a8f85]" />
          </label>
        </header>

        {/* Category Pills */}
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto border-b border-white/[0.08] bg-[#151110]/85 px-4 py-2.5 sm:px-6">
          {[{ id: "all", name: "All Items" }, ...categories].map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className={cn(
                "shrink-0 rounded-xl px-3.5 py-1.5 text-[13px] font-bold transition",
                cat === c.id
                  ? "bg-[#f5a623] text-[#140e0a] shadow-[0_6px_18px_-6px_rgba(245,166,35,0.5)]"
                  : "text-[#a69b90] hover:bg-white/[0.06] hover:text-[#faf3ea]",
              )}
            >
              {c.name}
            </button>
          ))}
        </div>

        {held.length > 0 && (
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto px-4 pt-3 sm:px-6">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#9a8f85]">Drafts</span>
            {held.map((h) => (
              <button
                key={h.id}
                onClick={() => {
                  if (h.lines.length) setLines(h.lines);
                  setHeld((x) => x.filter((y) => y.id !== h.id));
                  toast(`Resumed ${h.label}`);
                }}
                className="flex shrink-0 items-center gap-1.5 rounded-full border border-[#5b2699]/40 bg-[#241536] px-3 py-1 text-[12px] font-semibold text-[#e9d5ff] transition hover:bg-[#311b4a]"
              >
                <PauseCircle className="size-3.5 text-[#c084fc]" /> {h.label}
              </button>
            ))}
          </div>
        )}

        {/* Menu Grid */}
        <div className="thin-scroll min-h-0 flex-1 overflow-y-auto p-4 pb-28 sm:p-6 lg:pb-6">
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {items.map((m) => {
              const inTicket = lines.filter((l) => l.item.id === m.id).reduce((s, l) => s + l.qty, 0);
              return (
                <button
                  key={m.id}
                  onClick={() => add(m)}
                  className={cn(
                    "group relative flex flex-col overflow-hidden rounded-2xl border bg-[#1a1513] p-3 text-left shadow-[0_10px_28px_-14px_rgba(0,0,0,0.75)] transition active:scale-[0.98]",
                    inTicket
                      ? "border-[#f5a623] ring-1 ring-[#f5a623]/40"
                      : "border-white/[0.08] hover:border-[#f5a623]/40",
                  )}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#211b19]">
                    {m.image ? (
                      <Image
                        src={m.image}
                        alt=""
                        fill
                        sizes="220px"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <span className="grid h-full place-items-center text-3xl font-extrabold text-[#f5a623]/35">
                        {m.name[0]}
                      </span>
                    )}
                    {inTicket > 0 && (
                      <span className="absolute right-2 top-2 grid size-6.5 place-items-center rounded-full bg-[#f5a623] text-[11.5px] font-extrabold text-[#140e0a] shadow-md tnum">
                        {inTicket}
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex flex-1 flex-col">
                    <p className="flex items-start gap-1.5 text-[13.5px] font-bold leading-snug text-[#faf3ea]">
                      <DietMark diet={m.diet} className="mt-0.5" />
                      <span className="line-clamp-2">{m.name}</span>
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <span className="text-[14px] font-extrabold text-[#f5a623] tnum">
                        {inr(m.price)}
                        {m.variants && <span className="ml-0.5 text-[11px] font-medium text-[#9a8f85]">+</span>}
                      </span>
                      <span className="grid size-7 place-items-center rounded-full bg-[#291e12] text-[#f5a623] transition group-hover:bg-[#f5a623] group-hover:text-[#140e0a]">
                        <Plus className="size-3.5" strokeWidth={2.5} />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Right Current Order Panel */}
      <aside className="hidden w-[360px] shrink-0 border-l border-white/[0.08] lg:block">{Ticket}</aside>

      {/* Mobile Floating Ticket Bar */}
      <div className="fixed inset-x-3 bottom-3 z-30 lg:hidden">
        <button
          onClick={() => setTicketOpen(true)}
          className="flex h-14 w-full items-center justify-between rounded-2xl border border-[#c084fc]/25 bg-gradient-to-r from-[#5b2699] to-[#4e1d84] pl-5 pr-2 text-white shadow-2xl"
        >
          <span className="text-left">
            <span className="block text-[11px] font-semibold text-white/80">
              {count} items · {mode}
              {mode === "Dine-in" ? ` · T${table}` : ""}
            </span>
            <span className="text-[15.5px] font-extrabold tnum">{inr(total)}</span>
          </span>
          <span className="flex h-10 items-center rounded-xl bg-[#f5a623] px-4 text-[13.5px] font-extrabold text-[#140e0a]">
            View Order
          </span>
        </button>
      </div>

      <Sheet open={ticketOpen} onClose={() => setTicketOpen(false)} side="bottom" dark>
        <div className="h-[80dvh]">{Ticket}</div>
      </Sheet>

      {/* Variant Picker */}
      <Sheet open={!!variantFor} onClose={() => setVariantFor(null)} side="center" width="max-w-sm" title={variantFor?.name} subtitle="Choose a portion" dark>
        <div className="grid gap-2 p-5">
          {variantFor?.variants?.map((v) => (
            <button
              key={v.id}
              onClick={() => {
                add(variantFor, v);
                setVariantFor(null);
              }}
              className="flex items-center justify-between rounded-xl border border-white/[0.1] bg-[#1a1513] px-4 py-3.5 text-left text-[14px] font-semibold text-[#faf3ea] transition hover:border-[#f5a623] hover:bg-[#291e12]"
            >
              {v.label}
              <span className="font-bold text-[#f5a623] tnum">{inr(variantFor.price + v.price)}</span>
            </button>
          ))}
        </div>
      </Sheet>

      {/* New / Existing Customer Picker Sheet */}
      <Sheet
        open={guestOpen}
        onClose={() => setGuestOpen(false)}
        side="center"
        width="max-w-md"
        title="Attach Customer"
        subtitle="Choose an existing customer or register a new one"
        dark
      >
        <div className="p-5">
          <div className="grid grid-cols-2 gap-1 rounded-xl border border-white/[0.08] bg-[#120e0c] p-1">
            {([
              ["existing", "Existing Customer"],
              ["new", "New Customer"],
            ] as const).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setGuestTab(k)}
                className={cn(
                  "rounded-lg py-2 text-[12.5px] font-bold transition",
                  guestTab === k ? "bg-[#f5a623] text-[#140e0a] shadow-xs" : "text-[#a69b90] hover:text-[#faf3ea]",
                )}
              >
                {lbl}
              </button>
            ))}
          </div>

          {guestTab === "existing" ? (
            <div className="mt-4">
              <label className="flex h-10 items-center gap-2 rounded-xl border border-white/[0.1] bg-[#120e0c] px-3 focus-within:border-[#f5a623]">
                <Search className="size-4 text-[#9a8f85]" />
                <input
                  value={guestSearch}
                  onChange={(e) => setGuestSearch(e.target.value)}
                  placeholder="Search by name or phone number…"
                  className="min-w-0 flex-1 bg-transparent text-[13px] text-[#faf3ea] outline-none placeholder:text-[#7c7268]"
                />
              </label>
              <ul className="thin-scroll mt-3 max-h-[290px] divide-y divide-white/[0.07] overflow-y-auto rounded-xl border border-white/[0.08] bg-[#1a1513]">
                {customerList
                  .filter(
                    (c) =>
                      !guestSearch ||
                      (c.name + c.phone).toLowerCase().includes(guestSearch.toLowerCase()),
                  )
                  .map((c) => (
                    <li key={c.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setGuest({ name: c.name, phone: c.phone });
                          setGuestOpen(false);
                          toast.success(`Customer attached: ${c.name}`, { description: c.phone });
                        }}
                        className="flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left transition hover:bg-[#241536]"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-[13.5px] font-bold text-[#faf3ea]">{c.name}</p>
                          <p className="font-mono text-[11.5px] text-[#c084fc]">{c.phone}</p>
                        </div>
                        <span className="shrink-0 rounded-full bg-white/[0.07] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#a69b90]">
                          {c.visits} visits
                        </span>
                      </button>
                    </li>
                  ))}
              </ul>
            </div>
          ) : (
            <form
              className="mt-4 space-y-3.5"
              onSubmit={(e) => {
                e.preventDefault();
                if (!newGuestName.trim() || !newGuestPhone.trim()) return;
                const created = {
                  id: `C-${Date.now()}`,
                  name: newGuestName.trim(),
                  phone: newGuestPhone.trim(),
                  visits: 1,
                  tier: "New" as const,
                };
                setCustomerList((prev) => [created, ...prev]);
                setGuest({ name: created.name, phone: created.phone });
                setNewGuestName("");
                setNewGuestPhone("");
                setGuestOpen(false);
                toast.success(`New customer saved: ${created.name}`, { description: created.phone });
              }}
            >
              <label className="block">
                <span className="mb-1 block text-[12px] font-bold text-[#d6cbc0]">Customer Name *</span>
                <input
                  required
                  value={newGuestName}
                  onChange={(e) => setNewGuestName(e.target.value)}
                  placeholder="e.g. Karthik Sharma"
                  className="h-10 w-full rounded-xl border border-white/[0.1] bg-[#120e0c] px-3 text-[13.5px] text-[#faf3ea] outline-none placeholder:text-[#7c7268] focus:border-[#f5a623]"
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-[12px] font-bold text-[#d6cbc0]">Phone Number *</span>
                <input
                  required
                  value={newGuestPhone}
                  onChange={(e) => setNewGuestPhone(e.target.value)}
                  placeholder="e.g. +91 98450 12345"
                  inputMode="tel"
                  className="h-10 w-full rounded-xl border border-white/[0.1] bg-[#120e0c] px-3 font-mono text-[13.5px] text-[#faf3ea] outline-none placeholder:text-[#7c7268] focus:border-[#f5a623]"
                />
              </label>
              <Button type="submit" className="mt-2 w-full rounded-xl bg-[#f5a623] font-extrabold text-[#140e0a] hover:bg-[#fbbf24]">
                Save &amp; Attach Customer
              </Button>
            </form>
          )}
        </div>
      </Sheet>

      <PaySheet
        open={payOpen}
        onClose={() => setPayOpen(false)}
        total={total}
        lines={lines}
        subtotal={subtotal}
        disc={disc}
        cgst={cgst}
        mode={mode}
        table={table}
        guest={guest}
        tenantName={tenantName}
        tenantCity={tenantCity}
        tenantGstin={tenantGstin}
        tenantSlug={tenantSlug}
        onDone={() => {
          const orderId = sendKot();
          setLines([]);
          setDiscount(0);
          return orderId;
        }}
      />
    </div>
  );
}

function PaySheet({
  open,
  onClose,
  total,
  lines,
  subtotal,
  disc,
  cgst,
  mode,
  table,
  guest,
  tenantName,
  tenantCity,
  tenantGstin,
  tenantSlug,
  onDone,
}: {
  open: boolean;
  onClose: () => void;
  total: number;
  lines: Line[];
  subtotal: number;
  disc: number;
  cgst: number;
  mode: string;
  table: string;
  guest: { name: string; phone: string } | null;
  tenantName: string;
  tenantCity: string;
  tenantGstin: string;
  tenantSlug: string;
  onDone: () => string | undefined;
}) {
  const [method, setMethod] = useState<"cash" | "upi" | "card" | "split">("upi");
  const [tendered, setTendered] = useState("");
  const [done, setDone] = useState(false);
  const [snapshot, setSnapshot] = useState<{ lines: Line[]; total: number; subtotal: number; disc: number; cgst: number } | null>(null);
  const [printMode, setPrintMode] = useState<"receipt" | null>(null);
  const [invoiceNumber, setInvoiceNumber] = useState("INV/2026-27/IND/018342");
  const t = Number(tendered || 0);

  const complete = () => {
    setSnapshot({ lines, total, subtotal, disc, cgst });
    const orderId = onDone();
    if (orderId) setInvoiceNumber(`INV/2026-27/IND/${orderId.replace("NL-", "")}`);
    setDone(true);
  };
  const close = () => {
    onClose();
    setTimeout(() => {
      setDone(false);
      setTendered("");
      setSnapshot(null);
    }, 300);
  };
  const pad = (k: string) => setTendered((v) => (k === "del" ? v.slice(0, -1) : (v + k).slice(0, 6)));
  const paymentLabel = method === "split" ? "Cash + UPI" : method.toUpperCase();
  const dateLabel = new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
  const shortDateLabel = new Date().toLocaleString("en-IN", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  useEffect(() => {
    if (!printMode) return;
    const clearPrintMode = () => setPrintMode(null);
    window.addEventListener("afterprint", clearPrintMode);
    return () => window.removeEventListener("afterprint", clearPrintMode);
  }, [printMode]);

  const printReceipt = () => {
    setPrintMode("receipt");
    window.setTimeout(() => window.print(), 100);
  };

  const saveReceiptPdf = () => {
    if (!snapshot) return;
    try {
      downloadReceiptPdf({
        restaurant: { name: tenantName, city: tenantCity, gstin: tenantGstin },
        receiptNumber: invoiceNumber.replace("INV/", "POS/"),
        date: dateLabel,
        customer: guest?.name ?? (mode === "Dine-in" ? `Table ${table}` : "Counter guest"),
        channel: mode,
        table: mode === "Dine-in" ? table : undefined,
        payment: paymentLabel,
        lines: snapshot.lines.map((l) => ({
          name: `${l.item.name}${l.variant ? ` (${l.variant})` : ""}`,
          qty: l.qty,
          unitPrice: l.item.price + l.extra,
          amount: (l.item.price + l.extra) * l.qty,
        })),
        subtotal: snapshot.subtotal,
        discount: snapshot.disc,
        tax: snapshot.cgst * 2,
        cgst: snapshot.cgst,
        total: snapshot.total,
      });
      toast.success("Receipt PDF downloaded");
    } catch (error) {
      console.error("Receipt PDF generation failed", error);
      toast.error("Could not download the receipt PDF.");
    }
  };

  const saveInvoicePdf = () => {
    if (!snapshot) return;
    try {
      downloadInvoicePdf({
        restaurant: { name: tenantName, city: tenantCity, gstin: tenantGstin },
        invoiceNumber,
        date: dateLabel,
        customer: guest?.name ?? (mode === "Dine-in" ? `Table ${table}` : "Counter guest"),
        phone: guest?.phone,
        channel: mode,
        table: mode === "Dine-in" ? table : undefined,
        payment: paymentLabel,
        lines: snapshot.lines.map((l) => ({
          name: `${l.item.name}${l.variant ? ` (${l.variant})` : ""}`,
          qty: l.qty,
          unitPrice: l.item.price + l.extra,
          amount: (l.item.price + l.extra) * l.qty,
        })),
        subtotal: snapshot.subtotal,
        discount: snapshot.disc,
        tax: snapshot.cgst * 2,
        total: snapshot.total,
      });
      toast.success("Invoice PDF downloaded");
    } catch (error) {
      console.error("Invoice PDF generation failed", error);
      toast.error("Could not download the invoice PDF.");
    }
  };

  return (
    <>
      <Sheet
        open={open}
        onClose={close}
        side="center"
        width="max-w-3xl"
        title={done ? "Payment Received" : `Collect ${inr(total)}`}
        subtitle={done ? "GST receipt ready" : `${mode}${mode === "Dine-in" ? ` · Table ${table}` : ""}`}
        dark
      >
        {!done ? (
          <div className="grid grid-cols-1 md:grid-cols-[220px_1fr]">
            <div className="grid grid-cols-2 gap-2 border-b border-white/[0.08] p-4 md:grid-cols-1 md:border-b-0 md:border-r">
              {([
                ["upi", "UPI QR", Smartphone],
                ["card", "Card", CreditCard],
                ["cash", "Cash", Banknote],
                ["split", "Split Bill", SplitSquareHorizontal],
              ] as const).map(([k, l, I]) => (
                <button
                  key={k}
                  onClick={() => setMethod(k)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl border px-4 py-3 text-[14px] font-bold transition",
                    method === k
                      ? "border-[#f5a623] bg-[#f5a623] text-[#140e0a]"
                      : "border-white/[0.1] bg-[#1a1513] text-[#d6cbc0] hover:border-[#f5a623]/40 hover:text-[#faf3ea]",
                  )}
                >
                  <I className="size-4.5" />
                  {l}
                </button>
              ))}
            </div>
            <div className="p-5">
              {method === "upi" && (
                <div className="flex flex-col items-center text-center">
                  <div className="rounded-2xl border border-white/15 bg-white p-4 shadow-md">
                    <QRCodeSVG value={`upi://pay?pa=${tenantSlug}@razorpay&am=${total}&tn=${encodeURIComponent(tenantName)}`} size={180} />
                  </div>
                  <p className="mt-4 text-[28px] font-extrabold text-[#faf3ea] tnum">{inr(total)}</p>
                  <p className="mt-1 text-[13px] text-[#a69b90]">Guest scans with any UPI app · {tenantSlug}@razorpay</p>
                  <p className="mt-4 flex items-center gap-2 text-[12.5px] font-semibold text-[#f5a623]">
                    <span className="size-2 animate-pulse rounded-full bg-[#f5a623]" /> Waiting for payment confirmation…
                  </p>
                </div>
              )}
              {method === "card" && (
                <div className="grid place-items-center py-8 text-center">
                  <CreditCard className="size-10 text-[#f5a623]" />
                  <p className="mt-4 text-[28px] font-extrabold text-[#faf3ea] tnum">{inr(total)}</p>
                  <p className="mt-1 text-[13px] text-[#a69b90]">Sent to card terminal · Pine Labs Plutus #2</p>
                </div>
              )}
              {method === "cash" && (
                <div>
                  <div className="flex items-baseline justify-between rounded-xl border border-white/[0.08] bg-[#120e0c] p-4">
                    <span className="text-[13px] font-medium text-[#a69b90]">Tendered</span>
                    <span className="text-[32px] font-extrabold text-[#faf3ea] tnum">{inr(t)}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {[total, Math.ceil(total / 100) * 100, Math.ceil(total / 500) * 500, 2000]
                      .filter((v, i, a) => a.indexOf(v) === i)
                      .map((v) => (
                        <button
                          key={v}
                          onClick={() => setTendered(String(v))}
                          className="rounded-full border border-white/[0.1] bg-[#1a1513] px-3 py-1.5 text-[12.5px] font-bold text-[#faf3ea] hover:border-[#f5a623] tnum"
                        >
                          {inr(v)}
                        </button>
                      ))}
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {["1", "2", "3", "4", "5", "6", "7", "8", "9", "00", "0", "del"].map((k) => (
                      <button
                        key={k}
                        onClick={() => pad(k)}
                        className="grid h-12 place-items-center rounded-xl border border-white/[0.1] bg-[#1a1513] font-mono text-lg font-bold text-[#faf3ea] hover:border-[#f5a623]/40 hover:bg-[#241e1b] active:scale-95"
                      >
                        {k === "del" ? <Delete className="size-5" /> : k}
                      </button>
                    ))}
                  </div>
                  <p className={cn("mt-3 text-right text-[14px] font-bold tnum", t >= total ? "text-[#34d399]" : "text-[#9a8f85]")}>
                    {t >= total ? `Change ${inr(t - total)}` : `Short ${inr(total - t)}`}
                  </p>
                </div>
              )}
              {method === "split" && (
                <div className="space-y-3">
                  {[
                    ["Cash", Math.round(total * 0.4)],
                    ["UPI", total - Math.round(total * 0.4)],
                  ].map(([m, a]) => (
                    <div key={m as string} className="flex items-center justify-between rounded-xl border border-white/[0.1] bg-[#1a1513] p-4">
                      <span className="text-[14px] font-semibold text-[#faf3ea]">{m as string}</span>
                      <span className="font-bold text-[#f5a623] tnum">{inr(a as number)}</span>
                    </div>
                  ))}
                  <p className="text-[12.5px] text-[#a69b90]">
                    Or split equally: 2 × {inr(Math.ceil(total / 2))} · 3 × {inr(Math.ceil(total / 3))}
                  </p>
                </div>
              )}
              <Button
                size="lg"
                className="mt-6 w-full rounded-xl bg-gradient-to-r from-[#f5a623] to-[#f7941d] font-extrabold text-[#140e0a] hover:brightness-105"
                disabled={method === "cash" && t < total}
                onClick={complete}
              >
                Complete Payment
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-6 p-5 md:grid-cols-[1fr_auto]">
            <div className="space-y-3">
              <p className="text-[26px] font-extrabold text-[#faf3ea]">
                Paid via {paymentLabel}.
              </p>
              <p className="text-[13.5px] text-[#a69b90]">
                KOT sent to kitchen, table status updated, and stock deducted automatically. Invoice {invoiceNumber}.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <Button variant="outline" className="rounded-xl border-white/[0.12] bg-[#1a1513] text-[#faf3ea] hover:border-[#f5a623]/50" onClick={printReceipt}>
                  <Printer className="size-4" /> Print
                </Button>
                <Button variant="outline" className="rounded-xl border-white/[0.12] bg-[#1a1513] text-[#faf3ea] hover:border-[#f5a623]/50" onClick={saveInvoicePdf}>
                  <FileDown className="size-4" /> Invoice PDF
                </Button>
                <Button variant="outline" className="rounded-xl border-white/[0.12] bg-[#1a1513] text-[#faf3ea] hover:border-[#f5a623]/50" onClick={saveReceiptPdf}>
                  <FileDown className="size-4" /> Receipt PDF
                </Button>
                <Button variant="outline" className="rounded-xl border-white/[0.12] bg-[#1a1513] text-[#faf3ea] hover:border-[#f5a623]/50" onClick={() => toast.success("Sent on WhatsApp")}>
                  <Smartphone className="size-4" /> WhatsApp
                </Button>
                <Button className="rounded-xl bg-[#f5a623] font-extrabold text-[#140e0a] hover:bg-[#fbbf24]" onClick={close}>
                  <X className="size-4" /> New Order
                </Button>
              </div>
            </div>
            {snapshot && (
              <div className="perforated mx-auto w-[280px] rounded-xl border border-white/15 bg-white px-5 pb-6 pt-7 font-mono text-[11.5px] leading-relaxed text-[#0f172a] shadow-lg">
                <p className="text-center text-xl font-extrabold">{tenantName}</p>
                <p className="text-center text-[10px] text-[#64748b]">
                  {tenantCity}
                  <br />
                  GSTIN {tenantGstin}
                </p>
                <p className="my-2 border-t border-dashed border-[#cbd5e1]" />
                <p className="flex justify-between"><span>INV {invoiceNumber.split("/").at(-1)}</span><span>{shortDateLabel}</span></p>
                <p>{mode}{mode === "Dine-in" ? ` · T${table}` : ""} · Arjun</p>
                {guest && <p className="truncate">Guest: {guest.name} ({guest.phone})</p>}
                <p className="my-2 border-t border-dashed border-[#cbd5e1]" />
                {snapshot.lines.map((l) => (
                  <p key={l.id} className="flex justify-between gap-2">
                    <span className="truncate">{l.qty} {l.item.name}</span>
                    <span>{(l.item.price + l.extra) * l.qty}</span>
                  </p>
                ))}
                <p className="my-2 border-t border-dashed border-[#cbd5e1]" />
                <p className="flex justify-between"><span>Subtotal</span><span>{snapshot.subtotal}</span></p>
                {snapshot.disc > 0 && <p className="flex justify-between"><span>Discount</span><span>-{snapshot.disc}</span></p>}
                <p className="flex justify-between"><span>CGST 2.5%</span><span>{snapshot.cgst}</span></p>
                <p className="flex justify-between"><span>SGST 2.5%</span><span>{snapshot.cgst}</span></p>
                <p className="mt-1 flex justify-between text-[14px] font-bold"><span>TOTAL</span><span>₹{snapshot.total}</span></p>
                <p className="my-2 border-t border-dashed border-[#cbd5e1]" />
                <p className="text-center text-[10px] text-[#64748b]">Thank you for dining with us.</p>
              </div>
            )}
          </div>
        )}
      </Sheet>
      {printMode === "receipt" && snapshot && (
        <article className="print-document receipt-print-document" data-print-size="receipt">
          <h1>{tenantName}</h1>
          <p className="text-center">{tenantCity}<br />GSTIN {tenantGstin}</p>
          <hr />
          <p className="flex justify-between"><span>{invoiceNumber.replace("INV/", "POS/")}</span><span>{dateLabel}</span></p>
          <p>{mode}{mode === "Dine-in" ? ` · Table ${table}` : ""} · {paymentLabel}</p>
          <p>Guest: {guest?.name ?? (mode === "Dine-in" ? `Table ${table}` : "Counter guest")}</p>
          <hr />
          {snapshot.lines.map((l) => (
            <p key={l.id} className="flex justify-between gap-2">
              <span>{l.qty} × {l.item.name}{l.variant ? ` (${l.variant})` : ""}</span>
              <span>{inr((l.item.price + l.extra) * l.qty)}</span>
            </p>
          ))}
          <hr />
          <p className="flex justify-between"><span>Subtotal</span><span>{inr(snapshot.subtotal)}</span></p>
          {snapshot.disc > 0 && <p className="flex justify-between"><span>Discount</span><span>- {inr(snapshot.disc)}</span></p>}
          <p className="flex justify-between"><span>CGST</span><span>{inr(snapshot.cgst)}</span></p>
          <p className="flex justify-between"><span>SGST</span><span>{inr(snapshot.cgst)}</span></p>
          <p className="flex justify-between font-bold"><span>Total</span><span>{inr(snapshot.total)}</span></p>
          <hr />
          <p className="text-center">Thank you for dining with us.</p>
        </article>
      )}
    </>
  );
}
