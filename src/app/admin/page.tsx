"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertTriangle,
  ArrowUpRight,
  Download,
  ExternalLink,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Users,
  Wallet,
} from "lucide-react";
import { Bars, Donut, Legend, RevenueArea } from "@/components/charts";
import { Panel, Stat } from "@/components/admin/kit";
import { Badge, Button, Progress, Segmented, StatusPill } from "@/components/ui";
import { channelMix, daily30, hourlyToday, inventory, monthly, orders, tables } from "@/lib/data";
import { menu } from "@/lib/menu";
import { cn, compactInr, inr, num } from "@/lib/utils";

export default function Dashboard() {
  const [range, setRange] = useState<"today" | "30d" | "12m">("today");
  const occupied = tables.filter((t) => t.status === "occupied").length;
  const pending = orders.filter((o) => ["new", "accepted", "preparing"].includes(o.status)).length;
  const completed = orders.filter((o) => o.status === "completed" || o.status === "served").length;
  const cancelled = orders.filter((o) => o.status === "cancelled").length;
  const low = inventory.filter((i) => i.stock < i.min);

  return (
    <>
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow flex flex-wrap items-center gap-2 text-[#910a21]">
            <span className="size-2 rounded-full bg-[#34d399]" />
            Demo Restaurant · Indiranagar, Bengaluru · Dinner Service
          </p>
          <h1 className="mt-1.5 text-[28px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#1f0812] sm:text-[36px]">
            Good evening, Ananya
          </h1>
          <p className="mt-1.5 max-w-xl text-[14px] text-[#6a4b54]">
            Service is running <span className="font-semibold text-[#910a21]">14.6% ahead</span> of last Thursday across dining room, verandah, and bar.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link href="/" target="_blank">
            <Button variant="outline" size="md" className="rounded-xl border-[#e4cac2] bg-[#fcf6f4] text-[#1f0812] hover:border-[#e64346]/40">
              <ExternalLink className="size-4 text-[#910a21]" /> View Website
            </Button>
          </Link>
          <Button variant="outline" size="md" className="rounded-xl border-[#e4cac2] bg-[#fcf6f4] text-[#1f0812] hover:border-[#e64346]/40">
            <Download className="size-4" /> Export
          </Button>
          <Link href="/pos">
            <Button className="rounded-xl bg-gradient-to-r from-[#ea4849] to-[#de3740] font-extrabold text-white shadow-[0_10px_24px_-6px_rgba(230,67,70,0.55)] hover:brightness-105">
              <Plus className="size-4" /> New Order
            </Button>
          </Link>
        </div>
      </div>

      {/* Headline KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          label="Today's Sales"
          value={inr(286420)}
          delta={14.6}
          hint="vs last Thursday"
          tone="turmeric"
          icon={<ShoppingBag className="size-5" />}
        />
        <Stat
          label="Total Orders"
          value={num(166)}
          delta={9.2}
          hint="POS, QR & Takeaway"
          tone="ink"
          icon={<ShoppingCart className="size-5" />}
        />
        <Stat
          label="Guests Served"
          value={num(214)}
          delta={5.4}
          hint="4 dining rooms"
          tone="ink"
          icon={<Users className="size-5" />}
        />
        <Stat
          label="Average Order Value"
          value={inr(1725)}
          delta={4.8}
          hint="Indiranagar flagship"
          tone="leaf"
          icon={<Wallet className="size-5" />}
        />
      </div>

      {/* Service Status Bar */}
      <div className="card mt-4 grid grid-cols-2 overflow-hidden sm:mt-5 md:grid-cols-5">
        {[
          { k: "Pending KOTs", v: pending, note: "in kitchen now", tone: "text-[#910a21]" },
          { k: "Completed", v: completed, note: "served or closed", tone: "text-[#15803d]" },
          { k: "Cancelled", v: cancelled, note: "1 refund pending", tone: "text-[#be123c]" },
          { k: "Active Tables", v: `${occupied}/${tables.length}`, note: "3 cleaning", tone: "text-[#b5413e]" },
          { k: "Reservations", v: "18", note: "tonight · 74 covers", tone: "text-[#1f0812]" },
        ].map((s, i) => (
          <div
            key={s.k}
            className={cn(
              "border-[#e6cec7] p-4 sm:p-5",
              i % 2 === 0 && "border-r md:border-r",
              i < 4 && "md:border-r",
              i < 4 && "border-b md:border-b-0",
              i === 4 && "col-span-2 md:col-span-1",
            )}
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#7a535f]">{s.k}</p>
            <p className={cn("mt-2 text-[26px] font-extrabold leading-none tnum", s.tone)}>{s.v}</p>
            <p className="mt-1.5 text-[12px] text-[#6a4b54]">{s.note}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:mt-5 sm:gap-5 xl:grid-cols-12">
        <Panel
          className="xl:col-span-8"
          title="Revenue Overview"
          subtitle={range === "today" ? "Hourly · Demo Restaurant · Indiranagar" : range === "30d" ? "Daily, last 30 days" : "Monthly, last 12 months"}
          actions={
            <Segmented
              size="sm"
              value={range}
              onChange={setRange}
              options={[
                { value: "today", label: "Today" },
                { value: "30d", label: "30 days" },
                { value: "12m", label: "12 months" },
              ]}
            />
          }
        >
          {range === "today" && (
            <>
              <div className="mb-2 flex flex-wrap gap-4 text-[12px] text-[#6a4b54]">
                <span className="flex items-center gap-1.5">
                  <span className="h-0.5 w-4 rounded bg-[#e64346]" /> Today · {inr(286420)}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-0.5 w-4 border-t-2 border-dashed border-[#a67d89]" /> Last Thursday · {inr(249180)}
                </span>
              </div>
              <RevenueArea
                data={hourlyToday.map((h) => ({
                  h: `${h.h}:00`,
                  today: h.today,
                  lastWeek: h.lastWeek,
                }))}
                x="h"
                series={[
                  { key: "lastWeek", name: "Last Thu", color: "#a67d89", dashed: true },
                  { key: "today", name: "Today", color: "#e64346" },
                ]}
              />
            </>
          )}
          {range === "30d" && (
            <RevenueArea data={daily30} x="date" series={[{ key: "revenue", name: "Revenue", color: "#e64346" }]} />
          )}
          {range === "12m" && (
            <Bars data={monthly} x="m" y="revenue" name="Revenue" color="#f7675b" highlightLast height={260} />
          )}
        </Panel>

        <Panel className="xl:col-span-4" title="Sales by Channel" subtitle="Today, share of revenue">
          <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-2 xl:grid-cols-1">
            <Donut data={channelMix} height={190} center={{ value: compactInr(286420), label: "5 channels" }} />
            <Legend items={channelMix} />
          </div>
        </Panel>

        <LiveOrders />

        <Panel
          className="xl:col-span-5"
          title="Top Dishes · Demo Restaurant"
          subtitle="Units this month"
          actions={
            <Link href="/admin/menu" className="text-[12.5px] font-semibold text-[#910a21] hover:underline">
              Edit menu →
            </Link>
          }
        >
          <ol className="space-y-3.5">
            {menu.slice(0, 6).map((d, i) => (
              <li key={d.id} className="flex items-center gap-3">
                <span className="w-5 font-mono text-[11px] font-bold text-[#8a6470]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="truncate text-[13.5px] font-semibold text-[#1f0812]">{d.name}</p>
                    <p className="shrink-0 font-mono text-[12px] font-semibold text-[#6a4b54]">{248 - i * 29}</p>
                  </div>
                  <Progress className="mt-1.5" value={100 - i * 13} tone={i === 0 ? "turmeric" : "ink"} />
                </div>
              </li>
            ))}
          </ol>
        </Panel>

        <Panel
          className="xl:col-span-6"
          title="Low Stock Alerts"
          subtitle={`${low.length} ingredients below minimum`}
          actions={
            <Link href="/admin/inventory">
              <Button size="sm" variant="outline" className="rounded-xl">
                Reorder
              </Button>
            </Link>
          }
        >
          <ul className="divide-y divide-[#ecd7d0]">
            {low.map((i) => (
              <li key={i.id} className="flex items-center gap-3 py-2.5">
                <AlertTriangle className={cn("size-4 shrink-0", i.stock / i.min < 0.6 ? "text-[#be123c]" : "text-[#910a21]")} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13.5px] font-semibold text-[#1f0812]">{i.name}</p>
                  <p className="text-[11.5px] text-[#8a6470]">{i.supplier}</p>
                </div>
                <p className="shrink-0 font-mono text-[12.5px] font-semibold">
                  <span className={i.stock / i.min < 0.6 ? "text-[#be123c]" : "text-[#1f0812]"}>{i.stock}</span>
                  <span className="text-[#8a6470]"> / {i.min} {i.unit}</span>
                </p>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel
          className="xl:col-span-6"
          title="Recent Transactions"
          actions={
            <Link href="/admin/payments" className="text-[12.5px] font-semibold text-[#910a21] hover:underline">
              All →
            </Link>
          }
        >
          <ul className="divide-y divide-[#ecd7d0]">
            {orders
              .filter((o) => o.payment !== "Unpaid")
              .slice(0, 6)
              .map((o) => (
                <li key={o.id} className="flex items-center justify-between gap-3 py-2.5">
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-semibold text-[#1f0812]">{o.customer}</p>
                    <p className="font-mono text-[11px] text-[#8a6470]">
                      {o.id} · {o.time} · {o.payment}
                    </p>
                  </div>
                  <p className="shrink-0 font-mono text-[13px] font-bold text-[#1f0812]">{inr(o.total)}</p>
                </li>
              ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}

function LiveOrders() {
  const [feed, setFeed] = useState(() => orders.slice(0, 7));
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => {
      setTick((k) => k + 1);
      setFeed((f) => {
        const next = orders[(7 + tick) % orders.length];
        return [{ ...next, id: `ORD-${24817 + tick}`, status: "new" as const, minutesAgo: 0, time: "now" }, ...f].slice(0, 7);
      });
    }, 7000);
    return () => clearInterval(t);
  }, [tick]);

  return (
    <Panel
      className="xl:col-span-7"
      title={
        <span className="flex items-center gap-2">
          Live Orders <Badge tone="red" dot className="animate-pulse">Live</Badge>
        </span>
      }
      subtitle="Demo Restaurant · All channels"
      actions={
        <Link href="/admin/orders" className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#910a21] hover:underline">
          Order board <ArrowUpRight className="size-3.5" />
        </Link>
      }
      flush
    >
      <ul className="divide-y divide-[#ecd7d0] border-t border-[#ecd7d0]">
        <AnimatePresence initial={false}>
          {feed.map((o) => (
            <motion.li
              key={o.id}
              layout
              initial={{ opacity: 0, backgroundColor: "rgba(230,67,70,0.16)" }}
              animate={{ opacity: 1, backgroundColor: "rgba(230,67,70,0)" }}
              transition={{ duration: 1.2 }}
              className="flex items-center gap-3 px-4 py-3 sm:px-5"
            >
              <span className="hidden w-16 shrink-0 font-mono text-[11.5px] text-[#8a6470] sm:block">{o.time}</span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13.5px] font-medium text-[#1f0812]">
                  <span className="font-mono text-[12px] text-[#6a4b54]">{o.id}</span> · {o.lines.map((l) => l.item.name).join(", ")}
                </p>
                <p className="text-[12px] text-[#8a6470]">
                  {o.channel}
                  {o.table ? ` · Table ${o.table}` : ""} · {o.customer}
                </p>
              </div>
              <StatusPill status={o.status} className="hidden sm:inline-flex" />
              <span className="w-20 shrink-0 text-right font-mono text-[13px] font-bold text-[#1f0812]">{inr(o.total)}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </Panel>
  );
}
