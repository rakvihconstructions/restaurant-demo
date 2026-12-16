"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronRight,
  Home,
  Info,
  MapPin,
  Menu,
  Phone,
  Search,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { DEFAULT_BRAND_LOGO } from "@/components/brand";
import { DEFAULT_SITE_CONTENT, useHydrated, useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const siteLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/menu", label: "Menu" },
  { href: "/visit", label: "Contact" },
];

export function SiteNav() {
  const path = usePathname();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchQ, setSearchQ] = useState("");
  const hydrated = useHydrated();
  const tenantLogos = useStore((s) => s.tenantLogos);
  const storedContent = useStore((s) => s.siteContent);
  const brandName = hydrated && storedContent ? storedContent.name : DEFAULT_SITE_CONTENT.name;
  const neelaLogo = (hydrated && tenantLogos["neela"]) || DEFAULT_BRAND_LOGO;

  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQ.trim();
    router.push(q ? `/menu?q=${encodeURIComponent(q)}` : "/menu");
  };

  return (
    <>
      {/* Desktop & Mobile Top Header */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-[#320b1b]/92 backdrop-blur-xl">
        {/* Desktop Navbar */}
        <div className="mx-auto hidden h-[76px] max-w-[1400px] items-center justify-between gap-4 px-6 lg:flex xl:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label={brandName}>
            <img
              src={neelaLogo}
              alt={brandName}
              className="h-[50px] w-auto object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] transition hover:brightness-105"
            />
          </Link>

          <nav className="flex items-center gap-1.5">
            {siteLinks.map((l) => {
              const active = isActive(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative whitespace-nowrap rounded-full px-5 py-2 text-[13.5px] font-bold tracking-[-0.01em] transition-all",
                    active
                      ? "bg-gradient-to-r from-[#c5554c] to-[#b5413e] text-white shadow-[0_6px_18px_-6px_rgba(181,65,62,0.7)]"
                      : "text-[#fcf5f3] hover:bg-white/[0.08] hover:text-[#ff9b8f]",
                  )}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <form
              onSubmit={submitSearch}
              className="flex h-10 w-[180px] items-center gap-2 rounded-full border border-[#622e49]/80 bg-[#40182c] px-3.5 transition focus-within:border-[#f7675b]/70 xl:w-[225px]"
            >
              <Search className="size-4 shrink-0 text-[#a67d89]" />
              <input
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
                placeholder="Search dishes…"
                className="min-w-0 flex-1 bg-transparent text-[13px] text-[#fcf5f3] outline-none placeholder:text-[#986f7b]"
              />
            </form>

            <Link
              href="/menu"
              className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#e64346]/40 bg-gradient-to-r from-[#ea4849] to-[#de3740] px-5 text-[13px] font-bold text-white shadow-[0_10px_24px_-8px_rgba(222,55,64,0.75)] transition hover:brightness-110"
            >
              <UtensilsCrossed className="size-4 text-white" />
              Explore Menu
            </Link>
          </div>
        </div>

        {/* Mobile Top Bar */}
        <div className="flex h-[72px] items-center justify-between gap-3 px-4 lg:hidden">
          <button
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            className="grid size-11 shrink-0 place-items-center rounded-2xl border border-white/[0.1] bg-[#40182c] text-[#fcf5f3]"
          >
            <Menu className="size-5" />
          </button>

          <Link href="/" className="flex min-w-0 flex-1 items-center justify-center px-1" aria-label={brandName}>
            <img
              src={neelaLogo}
              alt={brandName}
              className="h-11 w-auto max-w-[180px] object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]"
            />
          </Link>

          <Link
            href="/visit"
            aria-label="Contact Demo Restaurant"
            className="grid size-11 shrink-0 place-items-center rounded-2xl border border-[#e64346]/25 bg-[#40182c] text-[#f7675b]"
          >
            <Phone className="size-4.5" />
          </Link>
        </div>
      </header>

      {/* Mobile Slide-out Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-[70] lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 320 }}
              className="absolute inset-y-0 left-0 flex w-[82vw] max-w-[320px] flex-col border-r border-white/10 bg-[#240a16] p-6 text-[#fcf5f3] shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <Link href="/" onClick={() => setDrawerOpen(false)} aria-label={brandName}>
                  <img
                    src={neelaLogo}
                    alt={brandName}
                    className="h-11 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]"
                  />
                </Link>
                <button
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation"
                  className="grid size-9 place-items-center rounded-xl bg-white/10 text-[#fcf5f3]"
                >
                  <X className="size-4.5" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col divide-y divide-white/[0.08]">
                {siteLinks.map((l) => {
                  const active = isActive(l.href);
                  return (
                    <Link
                      key={l.href}
                      href={l.href}
                      onClick={() => setDrawerOpen(false)}
                      className={cn(
                        "flex items-center justify-between py-4 text-[18px] font-bold transition",
                        active ? "text-[#f7675b]" : "text-[#fcf5f3] hover:text-[#f7675b]",
                      )}
                    >
                      {l.label}
                      <ChevronRight className="size-4 opacity-50" />
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-auto space-y-2 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-[12.5px] text-[#caa6b0]">
                <p className="font-bold text-[#f7675b]">Indiranagar Flagship</p>
                <p>12th Main, HAL 2nd Stage, Bengaluru</p>
                <p>Lunch 12:00–15:30 · Dinner 18:30–23:30</p>
                <p className="font-mono text-[#fcf5f3]">+91 80 4718 2290</p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Floating Bottom Navigation Bar */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-white/[0.08] bg-[#320b1b]/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-10px_30px_-14px_rgba(0,0,0,0.65)] backdrop-blur-xl lg:hidden"
      >
        <div className="mx-auto grid h-[68px] max-w-[520px] grid-cols-4 items-center px-2">
          <BottomNavItem href="/" icon={Home} label="Home" active={path === "/"} />
          <BottomNavItem href="/about" icon={Info} label="About" active={path.startsWith("/about")} />

          {/* Elevated Royal Purple Circle CTA -> Menu */}
          <div className="flex flex-col items-center justify-center">
            <Link
              href="/menu"
              className={cn(
                "-mt-7 grid size-14 place-items-center rounded-full border border-[#e64346]/40 bg-gradient-to-br from-[#ea4849] to-[#de3740] text-white shadow-[0_12px_26px_-6px_rgba(222,55,64,0.75)] ring-4 ring-[#320b1b] transition active:scale-95",
                path.startsWith("/menu") && "brightness-110",
              )}
              aria-label="Explore Menu"
            >
              <UtensilsCrossed className="size-6 text-white" />
            </Link>
            <span className="mt-0.5 text-[10.5px] font-bold text-[#f7675b]">Menu</span>
          </div>

          <BottomNavItem href="/visit" icon={MapPin} label="Contact" active={path.startsWith("/visit") || path.startsWith("/story")} />
        </div>
      </nav>
    </>
  );
}

function BottomNavItem({
  href,
  icon: Icon,
  label,
  active,
}: {
  href: string;
  icon: typeof Home;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex flex-col items-center justify-center gap-1 py-1 text-[11px] font-bold transition",
        active ? "text-[#f7675b]" : "text-[#a67d89] hover:text-[#f7675b]",
      )}
    >
      <Icon className="size-5" strokeWidth={active ? 2.3 : 1.8} />
      <span>{label}</span>
    </Link>
  );
}
