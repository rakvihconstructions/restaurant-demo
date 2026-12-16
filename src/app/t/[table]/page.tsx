"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { BellRing, ChefHat, ClipboardList, Minus, Plus, Receipt, Sparkles, UtensilsCrossed } from "lucide-react";
import { toast } from "sonner";
import { DEFAULT_BRAND_LOGO } from "@/components/brand";
import { MenuBrowser } from "@/components/site/menu-browser";
import { DietMark, Sheet } from "@/components/ui";
import { menuById } from "@/lib/menu";
import { cartTotals, lineUnit, useHydrated, useStore } from "@/lib/store";
import { cn, inr } from "@/lib/utils";

type Tab = "menu" | "orders" | "service";

export default function QrTable() {
  const { table } = useParams<{ table: string }>();
  const [tab, setTab] = useState<Tab>("menu");
  const [cartOpen, setCartOpen] = useState(false);
  const hydrated = useHydrated();
  const cart = useStore((s) => s.cart);
  const setQty = useStore((s) => s.setQty);
  const clear = useStore((s) => s.clear);
  const placeOrder = useStore((s) => s.placeOrder);
  const liveOrders = useStore((s) => s.liveOrders);
  const tenantLogos = useStore((s) => s.tenantLogos);
  const customLogo = (hydrated && tenantLogos["neela"]) || DEFAULT_BRAND_LOGO;
  const mine = hydrated ? liveOrders.filter((o) => o.table === table) : [];
  const t = cartTotals(cart);
  const [rating, setRating] = useState(0);
  const [guestName, setGuestName] = useState("");

  const sendToKitchen = () => {
    if (!cart.length) return;
    if (!guestName.trim()) {
      toast.error("Please enter your name", { description: "So our kitchen & server know who ordered." });
      return;
    }
    const o = placeOrder({
      source: "QR",
      table,
      mode: "Dine-in",
      customer: `${guestName.trim()} · Table ${table}`,
      total: t.total,
      lines: cart.map((l) => ({
        name: menuById[l.itemId].name,
        qty: l.qty,
        mods: [l.variant?.label, ...l.addons.map((a) => a.label)].filter(Boolean) as string[],
        station: menuById[l.itemId].station,
      })),
    });
    clear();
    setCartOpen(false);
    setTab("orders");
    toast.success("Order sent to the kitchen!", { description: `${o.id} · Table ${table}` });
  };

  return (
    <div className="min-h-dvh bg-[#320b1b] sm:py-6">
      <div className="relative mx-auto min-h-dvh max-w-[480px] bg-[#f3e2dd] text-[#1f0812] sm:min-h-[calc(100dvh-48px)] sm:overflow-hidden sm:rounded-[32px] sm:border sm:border-[#e4cac2] sm:shadow-[0_28px_70px_-20px_rgba(0,0,0,0.85)]">
        <header className="sticky top-0 z-40 flex h-[64px] items-center justify-between border-b border-white/[0.1] bg-[#320b1b] px-4 text-[#fcf5f3]">
          <div className="flex items-center">
            <img
              src={customLogo}
              alt="Demo Restaurant"
              className="h-10 w-auto max-w-[150px] object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]"
            />
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e64346]/30 bg-[#f7dfd9] px-3.5 py-1.5 text-[#910a21] shadow-xs">
            <span className="size-1.5 rounded-full bg-[#34d399]" />
            <span className="text-[12px] font-bold">Table {table}</span>
          </div>
        </header>

        {tab === "menu" && (
          <>
            <div className="mx-4 mt-4 overflow-hidden rounded-3xl border border-white/[0.12] bg-gradient-to-br from-[#3e111d] via-[#320b1b] to-[#200a17] p-5 text-[#fcf5f3] shadow-lg">
              <p className="flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#ff8e83]">
                <Sparkles className="size-3" /> Table {table} · Scan &amp; Order
              </p>
              <p className="mt-2 text-[25px] font-extrabold leading-tight tracking-[-0.03em] text-[#fcf5f3]">
                Order right from your table.
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#e4cbd1]">
                Add dishes to your table cart and fire them straight to Demo Restaurant&apos;s kitchen — no login needed.
              </p>
            </div>
            <div className="px-4">
              <MenuBrowser variant="qr" onOpenCart={() => setCartOpen(true)} />
            </div>
          </>
        )}

        {tab === "orders" && (
          <div className="px-4 pb-32 pt-6">
            <p className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#910a21]">Live Kitchen Sync</p>
            <h1 className="mt-1 text-[28px] font-extrabold tracking-[-0.035em] text-[#1f0812]">Table {table} Orders</h1>
            {mine.length === 0 ? (
              <div className="mt-6 rounded-3xl border border-dashed border-[#e0c3ba] bg-[#fcf6f4] p-8 text-center">
                <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-[#f5dce1] text-[#b5413e]">
                  <ClipboardList className="size-5" />
                </span>
                <p className="mt-4 text-[14.5px] font-medium text-[#6a4b54]">
                  Nothing sent yet. Add dishes to your cart from the menu and fire them straight to the kitchen.
                </p>
                <button
                  onClick={() => setTab("menu")}
                  className="mt-5 inline-flex h-10 items-center rounded-full bg-gradient-to-r from-[#ea4849] to-[#de3740] px-6 text-[13.5px] font-extrabold text-white"
                >
                  Browse menu
                </button>
              </div>
            ) : (
              <div className="mt-6 space-y-3.5">
                {mine.map((o) => {
                  const stage = ["new", "preparing", "ready", "served"].indexOf(o.status);
                  return (
                    <div key={o.id} className="overflow-hidden rounded-3xl border border-[#e4cac2] bg-[#fcf6f4] shadow-xs">
                      <div
                        className={cn(
                          "flex items-center justify-between px-4 py-3",
                          stage >= 2 ? "bg-[#dcfce7] text-[#15803d]" : "bg-[#f5dce1] text-[#910a21]",
                        )}
                      >
                        <span className="font-mono text-[11.5px] font-bold">{o.id}</span>
                        <span className="rounded-full bg-[#ebd4cd] px-2.5 py-0.5 text-[11px] font-bold text-[#1f0812]">
                          {["With the kitchen", "Being cooked", "Coming to you", "Served"][stage]}
                        </span>
                      </div>
                      <div className="grid grid-cols-4 gap-1.5 px-4 pt-3.5">
                        {[0, 1, 2, 3].map((i) => (
                          <span key={i} className={cn("h-1.5 rounded-full", i <= stage ? "bg-[#e64346]" : "bg-[#ebd4cd]")} />
                        ))}
                      </div>
                      <ul className="space-y-1.5 px-4 py-3.5 text-[14.5px] text-[#1f0812]">
                        {o.lines.map((l, i) => (
                          <li key={i}>
                            <span className="font-bold text-[#910a21]">{l.qty}×</span> {l.name}
                          </li>
                        ))}
                      </ul>
                      <p className="flex items-baseline justify-between border-t border-[#e6cec7] bg-[#fcf6f4] px-4 py-3 text-[14.5px] font-extrabold text-[#1f0812]">
                        <span>Total</span>
                        <span className="text-[#910a21] tnum">{inr(o.total)}</span>
                      </p>
                    </div>
                  );
                })}
                <p className="pt-2 text-center text-[12.5px] text-[#7a535f]">
                  Open Kitchen Display (`/kitchen`) in another tab and bump the ticket — this screen updates live.
                </p>
              </div>
            )}
          </div>
        )}

        {tab === "service" && (
          <div className="px-4 pb-32 pt-6">
            <p className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#910a21]">Table Service</p>
            <h1 className="mt-1 text-[28px] font-extrabold tracking-[-0.035em] text-[#1f0812]">Need anything?</h1>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <ServiceBtn
                icon={BellRing}
                label="Call Rahul"
                note="Your captain tonight"
                tone="border border-[#f4979c]/25 bg-[#f5dce1] text-[#1f0812]"
                onClick={() => toast.success("Rahul is on his way", { description: `Table ${table}` })}
              />
              <ServiceBtn
                icon={Receipt}
                label="Request Bill"
                note="Split, UPI or card"
                tone="bg-[#fcf6f4] text-[#1f0812] border border-[#e4cac2]"
                onClick={() => toast.success("Bill requested", { description: "It'll be with you in a minute." })}
              />
              <ServiceBtn
                icon={UtensilsCrossed}
                label="Water & Plates"
                note="Cutlery, napkins"
                tone="bg-[#fcf6f4] text-[#1f0812] border border-[#e4cac2]"
                onClick={() => toast("On its way")}
              />
              <ServiceBtn
                icon={ChefHat}
                label="Allergy Note"
                note="Straight to the chef"
                tone="border border-[#e64346]/30 bg-[#f7dfd9] text-[#910a21]"
                onClick={() => toast("The chef has been notified")}
              />
            </div>

            <div className="mt-6 rounded-3xl border border-[#e4cac2] bg-[#fcf6f4] p-5 shadow-xs">
              <p className="text-[19px] font-extrabold tracking-[-0.025em] text-[#1f0812]">How was your meal?</p>
              <p className="mt-0.5 text-[13px] text-[#6a4b54]">Sent directly to Ananya, our General Manager.</p>
              <div className="mt-4 grid grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    onClick={() => setRating(n)}
                    aria-label={`${n} out of 5`}
                    className={cn(
                      "rounded-xl border py-2.5 text-[17px] font-extrabold transition tnum",
                      n <= rating
                        ? "border-[#e64346] bg-[#e64346] text-white"
                        : "border-[#e4cac2] bg-[#f6ebe8] text-[#6a4b54]",
                    )}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <textarea className="site-input mt-3 h-22 resize-none py-3" placeholder="Anything we should know?" />
              <button
                disabled={!rating}
                onClick={() => toast.success("Thank you", { description: "Ananya reads every note." })}
                className="mt-3 flex h-11 w-full items-center justify-center rounded-full bg-gradient-to-r from-[#ea4849] to-[#de3740] text-[14px] font-extrabold text-white transition hover:brightness-105 disabled:opacity-45"
              >
                Send feedback
              </button>
            </div>
          </div>
        )}

        <nav className="safe-bottom fixed inset-x-0 bottom-0 z-30 mx-auto grid max-w-[480px] grid-cols-3 border-t border-[#e6cec7] bg-[#fcf6f4]/95 backdrop-blur-xl sm:absolute">
          {([
            ["menu", "Menu", UtensilsCrossed],
            ["orders", "Orders", ClipboardList],
            ["service", "Service", BellRing],
          ] as const).map(([k, l, Icon]) => (
            <button
              key={k}
              onClick={() => {
                setTab(k);
                window.scrollTo({ top: 0 });
              }}
              className={cn(
                "relative flex flex-col items-center gap-1 py-2.5 text-[11px] font-bold transition",
                tab === k ? "text-[#910a21]" : "text-[#7a535f]",
              )}
            >
              <Icon className="size-5" strokeWidth={tab === k ? 2.2 : 1.7} />
              {l}
              {tab === k && <span className="absolute top-0 h-0.5 w-10 rounded-full bg-[#e64346]" />}
              {k === "orders" && mine.length > 0 && <span className="absolute right-[32%] top-2 size-2 rounded-full bg-[#e64346]" />}
            </button>
          ))}
        </nav>

        <Sheet
          open={cartOpen}
          onClose={() => setCartOpen(false)}
          side="bottom"
          dark
          title={`Table ${table} Cart`}
          subtitle="Review items before sending to kitchen"
          footer={
            <div className="space-y-3">
              <label className="block">
                <span className="mb-1 block text-[11.5px] font-bold uppercase tracking-wider text-[#6a4b54]">
                  Your Name *
                </span>
                <input
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Enter your name to place order…"
                  className="h-11 w-full rounded-xl border border-[#dfc1b8] bg-[#f6ebe8] px-3.5 text-[14px] text-[#1f0812] placeholder:text-[#8a6470] outline-none focus:border-[#e64346]"
                />
              </label>
              <p className="flex items-baseline justify-between text-[15px]">
                <span className="text-[#6a4b54]">Items + GST 5%</span>
                <span className="font-extrabold text-[#910a21] tnum">{inr(t.total)}</span>
              </p>
              <button
                onClick={sendToKitchen}
                disabled={!cart.length}
                className="flex h-12 w-full items-center justify-center rounded-full bg-gradient-to-r from-[#ea4849] to-[#de3740] text-[14.5px] font-extrabold text-white shadow-lg transition hover:brightness-105 disabled:opacity-45"
              >
                Send Order to Kitchen · {inr(t.total)}
              </button>
            </div>
          }
        >
          <ul className="divide-y divide-[#e6cec7] px-5">
            {cart.map((l) => {
              const item = menuById[l.itemId];
              return (
                <li key={l.key} className="flex items-center gap-3 py-3.5">
                  <DietMark diet={item.diet} />
                  <div className="min-w-0 flex-1">
                    <p className="text-[14.5px] font-bold text-[#1f0812]">{item.name}</p>
                    {(l.variant || l.addons.length > 0) && (
                      <p className="truncate text-[12px] text-[#7a535f]">
                        {[l.variant?.label, ...l.addons.map((a) => a.label)].filter(Boolean).join(" · ")}
                      </p>
                    )}
                  </div>
                  <div className="flex h-8 items-center rounded-full border border-[#dfc1b8] bg-[#f6ebe8]">
                    <button className="grid h-full w-8 place-items-center text-[#910a21]" onClick={() => setQty(l.key, l.qty - 1)} aria-label="Less">
                      <Minus className="size-3.5" />
                    </button>
                    <span className="w-5 text-center text-[13.5px] font-bold text-[#1f0812] tnum">{l.qty}</span>
                    <button className="grid h-full w-8 place-items-center text-[#910a21]" onClick={() => setQty(l.key, l.qty + 1)} aria-label="More">
                      <Plus className="size-3.5" />
                    </button>
                  </div>
                  <span className="w-16 text-right text-[14px] font-bold text-[#1f0812] tnum">{inr(lineUnit(l) * l.qty)}</span>
                </li>
              );
            })}
          </ul>
        </Sheet>
      </div>
    </div>
  );
}

function ServiceBtn({
  icon: Icon,
  label,
  note,
  onClick,
  tone,
}: {
  icon: typeof BellRing;
  label: string;
  note: string;
  onClick: () => void;
  tone: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn("flex flex-col items-start rounded-2xl p-4 text-left shadow-xs transition active:scale-[0.98]", tone)}
    >
      <Icon className="size-5" />
      <span className="mt-5 text-[16px] font-extrabold tracking-[-0.02em]">{label}</span>
      <span className="mt-0.5 text-[12px] opacity-75">{note}</span>
    </button>
  );
}
