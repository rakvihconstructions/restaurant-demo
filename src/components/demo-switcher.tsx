"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ArrowUpRight, Layers, X } from "lucide-react";
import { cn } from "@/lib/utils";

const surfaces = [
  { href: "/", label: "Demo Restaurant Website", note: "Coastal kitchen homepage & highlights", group: "Guest Website" },
  { href: "/menu", label: "Menu Showcase", note: "Browse dishes, ratings & prices", group: "Guest Website" },
  { href: "/t/07", label: "QR Table Ordering", note: "Scan-to-order cart, Table 07", group: "Guest Website" },
  { href: "/admin", label: "Restaurant Admin", note: "Dashboard, menu, tables, inventory & reports", group: "Operations" },
  { href: "/pos", label: "POS & Billing", note: "Cashier counter & GST receipts", group: "Operations" },
  { href: "/kitchen", label: "Kitchen Display (KDS)", note: "Live kitchen station tickets", group: "Operations" },
  { href: "/waiter", label: "Waiter App", note: "Captain's handheld for floor service", group: "Operations" },
];

export function DemoSwitcher() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const onApp = ["/admin", "/pos", "/kitchen"].some((p) => path.startsWith(p));
  const raised = path.startsWith("/t/") || path.startsWith("/waiter") || path.startsWith("/pos") || !onApp;

  return (
    <div
      className={cn(
        "fixed right-3 z-[60] sm:right-5",
        raised ? "bottom-[86px] sm:bottom-5" : "bottom-3 sm:bottom-5",
      )}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ type: "spring", damping: 26, stiffness: 340 }}
            className="absolute bottom-14 right-0 w-[min(320px,calc(100vw-24px))] origin-bottom-right overflow-hidden rounded-2xl border border-[#e64346]/25 bg-[#290b18]/98 text-[#fcf5f3] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          >
            <div className="border-b border-white/[0.08] bg-gradient-to-r from-[#45152a] to-[#360f21] px-4 pb-3 pt-4">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#f7675b]">Demo Restaurant · Restaurant OS</p>
              <p className="mt-1 text-[17px] font-extrabold leading-tight text-[#fcf5f3]">Switch screens</p>
            </div>
            <div className="max-h-[60dvh] overflow-y-auto p-1.5">
              {["Guest Website", "Operations"].map((g) => (
                <div key={g} className="py-1">
                  <p className="px-2.5 pb-1 pt-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#986f7b]">{g}</p>
                  {surfaces
                    .filter((s) => s.group === g)
                    .map((s) => {
                      const active = s.href === "/" ? path === "/" : path.startsWith(s.href);
                      return (
                        <Link
                          key={s.href}
                          href={s.href}
                          onClick={() => setOpen(false)}
                          className={cn(
                            "group flex items-center justify-between rounded-xl px-2.5 py-2 transition",
                            active
                              ? "bg-gradient-to-r from-[#c5554c] to-[#b5413e] text-white shadow-[0_6px_16px_-6px_rgba(181,65,62,0.65)]"
                              : "hover:bg-white/[0.06]",
                          )}
                        >
                          <span>
                            <span className="block text-[13.5px] font-semibold">{s.label}</span>
                            <span className="block text-[11.5px] text-[#b58e99]">{s.note}</span>
                          </span>
                          <ArrowUpRight className="size-4 text-[#986f7b] transition group-hover:text-[#f7675b]" />
                        </Link>
                      );
                    })}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        title="Switch portals"
        className="grid size-11 place-items-center rounded-full border border-[#e64346]/35 bg-gradient-to-r from-[#ea4849] to-[#de3740] text-[#fcf5f3] shadow-[0_12px_28px_-8px_rgba(222,55,64,0.75)] backdrop-blur-md transition hover:scale-105 hover:brightness-110"
        aria-expanded={open}
        aria-label="Switch portals"
      >
        {open ? <X className="size-4.5" /> : <Layers className="size-4.5 text-white" />}
      </button>
    </div>
  );
}
