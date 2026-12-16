"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Bell,
  ChevronDown,
  Command,
  ExternalLink,
  LogOut,
  Menu,
  Search,
  X,
} from "lucide-react";
import { DEFAULT_BRAND_LOGO } from "@/components/brand";
import { Avatar } from "@/components/ui";
import { notifications } from "@/lib/data";
import { DEFAULT_SITE_CONTENT, useHydrated, useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { adminNav, type NavGroup } from "./nav";

export function Shell({
  children,
  user,
  branches,
}: {
  children: ReactNode;
  scope?: "admin";
  user: { name: string; role: string };
  branches?: string[];
}) {
  const nav = adminNav;
  const path = usePathname();
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const mobileOpen = openedAt === path;
  const setMobileOpen = (v: boolean) => setOpenedAt(v ? path : null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="admin-theme min-h-dvh bg-[#f3e2dd] text-[#1f0812]">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[264px] border-r border-white/[0.08] bg-[#240a16]/95 backdrop-blur-xl lg:block">
        <Sidebar nav={nav} />
      </aside>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[65] lg:hidden">
            <motion.div
              className="absolute inset-0 bg-black/70 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 32, stiffness: 320 }}
              className="absolute inset-y-0 left-0 w-[86vw] max-w-[290px] border-r border-white/[0.08] bg-[#240a16] shadow-2xl"
            >
              <Sidebar nav={nav} onClose={() => setMobileOpen(false)} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      <div className="lg:pl-[264px]">
        <Topbar onMenu={() => setMobileOpen(true)} onSearch={() => setPaletteOpen(true)} user={user} branches={branches} />
        <main className="mx-auto w-full max-w-[1480px] px-4 pb-24 pt-6 sm:px-6 lg:px-8 lg:pt-7">{children}</main>
      </div>

      <Palette open={paletteOpen} onClose={() => setPaletteOpen(false)} nav={nav} />
    </div>
  );
}

function Sidebar({ nav, onClose }: { nav: NavGroup[]; onClose?: () => void }) {
  const path = usePathname();
  const router = useRouter();
  const hydrated = useHydrated();
  const tenantLogos = useStore((s) => s.tenantLogos);
  const storedContent = useStore((s) => s.siteContent);
  const adminSignOut = useStore((s) => s.adminSignOut);
  const brandName = (hydrated && storedContent?.name) || DEFAULT_SITE_CONTENT.name;
  const customLogo = (hydrated && tenantLogos["neela"]) || DEFAULT_BRAND_LOGO;
  const isActive = (href: string) => (href === "/admin" ? path === href : path.startsWith(href));

  return (
    <div className="flex h-full flex-col bg-[#240a16] text-[#fcf5f3]">
      {/* Brand Header */}
      <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-white/[0.06] px-4">
        <Link href="/admin" className="flex min-w-0 flex-col" aria-label={brandName}>
          <img
            src={customLogo}
            alt={brandName}
            className="h-10 w-auto max-w-[175px] object-contain object-left drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]"
          />
          <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#b58e99]">
            Admin &amp; POS Console
          </span>
        </Link>
        {onClose && (
          <button
            onClick={onClose}
            className="grid size-8 place-items-center rounded-lg text-[#b58e99] hover:bg-white/[0.06] hover:text-[#fcf5f3]"
            aria-label="Close menu"
          >
            <X className="size-4.5" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="thin-scroll flex-1 overflow-y-auto px-3 pb-4">
        {nav.map((g) => (
          <div key={g.label} className="mt-4 first:mt-3">
            <p className="mb-1.5 px-3 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#986f7b]">
              {g.label}
            </p>
            <div className="space-y-0.5">
              {g.items.map((it) => {
                const active = isActive(it.href);
                return (
                  <Link
                    key={it.href}
                    href={it.href}
                    className={cn(
                      "group relative flex h-10 items-center gap-3 rounded-xl px-3 text-[13.5px] font-medium transition-colors",
                      active
                        ? "bg-gradient-to-r from-[#c5554c] to-[#b5413e] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(181,65,62,0.65)]"
                        : "text-[#be97a2] hover:bg-white/[0.06] hover:text-[#fcf5f3]",
                    )}
                  >
                    <it.icon
                      className={cn(
                        "size-[17px] shrink-0 transition-colors",
                        active ? "text-white" : "text-[#986f7b] group-hover:text-[#e4cbd1]",
                      )}
                      strokeWidth={active ? 2.1 : 1.75}
                    />
                    <span className="flex-1 truncate">{it.label}</span>
                    {it.external && <ArrowUpRight className="size-3.5 text-[#986f7b]" />}
                    {it.badge && (
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[10.5px] font-bold tnum",
                          active ? "bg-[#e64346] text-white" : "bg-[#43182d] text-[#f6c4c7]",
                        )}
                      >
                        {it.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Live Website Shortcut + Sign out */}
      <div className="shrink-0 space-y-2.5 border-t border-white/[0.08] p-3.5 lg:pb-16">
        <Link
          href="/"
          target="_blank"
          className="flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-[#e64346]/30 bg-gradient-to-r from-[#ea4849] to-[#de3740] text-[12.5px] font-bold text-white shadow-[0_8px_20px_-8px_rgba(222,55,64,0.7)] transition hover:brightness-110"
        >
          <ExternalLink className="size-3.5 text-white" /> View {brandName} Website
        </Link>

        <button
          type="button"
          onClick={() => {
            adminSignOut();
            router.push("/admin/login");
          }}
          className="flex h-9 w-full items-center justify-center gap-2 rounded-xl border border-white/[0.09] bg-[#40182c] text-[12.5px] font-semibold text-[#be97a2] transition hover:border-[#f87171]/35 hover:bg-[#4c1324] hover:text-[#f87171]"
        >
          <LogOut className="size-3.5" /> Sign out
        </button>

        <div className="flex items-center justify-between px-1 pt-0.5">
          <span className="text-[11.5px] font-medium text-[#986f7b]">Indiranagar HQ</span>
          <span className="text-[11.5px] font-semibold text-[#34d399]">● Live</span>
        </div>
      </div>
    </div>
  );
}

function Topbar({
  onMenu,
  onSearch,
  user,
  branches,
}: {
  onMenu: () => void;
  onSearch: () => void;
  user: { name: string; role: string };
  branches?: string[];
}) {
  const [bellOpen, setBellOpen] = useState(false);
  const [branch, setBranch] = useState(branches?.[0]);
  const [branchOpen, setBranchOpen] = useState(false);
  const unread = notifications.filter((n) => n.unread).length;

  return (
    <header className="sticky top-0 z-30 border-b border-[#e6cec7] bg-[#fcf6f4]/92 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1480px] items-center gap-2 px-4 sm:gap-3 sm:px-6 lg:px-8">
        <button
          onClick={onMenu}
          className="-ml-1 grid size-10 place-items-center rounded-xl text-[#4c2734] hover:bg-[#f3e2dd] lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="size-5" />
        </button>

        {/* Search Input Trigger */}
        <button
          onClick={onSearch}
          className="hidden h-10 w-full max-w-[380px] items-center gap-2.5 rounded-xl border border-[#e6cec7] bg-[#f6ebe8] px-3.5 text-[13.5px] text-[#6a4b54] transition hover:border-[#e64346]/60 hover:text-[#1f0812] sm:flex"
        >
          <Search className="size-4 text-[#8a6470]" />
          <span className="flex-1 text-left">Search product, order, customer…</span>
          <span className="flex items-center gap-0.5 rounded-md border border-[#e6cec7] bg-[#fcf6f4] px-1.5 py-0.5 font-mono text-[10.5px] text-[#6a4b54]">
            <Command className="size-2.5" />K
          </span>
        </button>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <button
            onClick={onSearch}
            className="grid size-10 place-items-center rounded-xl text-[#4c2734] hover:bg-[#f3e2dd] sm:hidden"
            aria-label="Search"
          >
            <Search className="size-4.5" />
          </button>

          {branches && (
            <div className="relative">
              <button
                onClick={() => setBranchOpen((v) => !v)}
                className="flex h-10 items-center gap-2 rounded-xl border border-[#e6cec7] bg-[#f6ebe8] pl-3 pr-2.5 text-[13px] font-semibold text-[#1f0812] transition hover:border-[#e64346]/60"
              >
                <span className="size-2 rounded-full bg-[#34d399]" />
                <span className="hidden max-w-32 truncate sm:inline">{branch}</span>
                <span className="sm:hidden">Branch</span>
                <ChevronDown className="size-3.5 text-[#a67d89]" />
              </button>
              <AnimatePresence>
                {branchOpen && (
                  <Dropdown onClose={() => setBranchOpen(false)} className="w-60">
                    <p className="px-3 pb-1 pt-2 text-[10.5px] font-bold uppercase tracking-wider text-[#8a6470]">
                      Switch branch
                    </p>
                    {branches.map((b) => (
                      <button
                        key={b}
                        onClick={() => {
                          setBranch(b);
                          setBranchOpen(false);
                        }}
                        className={cn(
                          "flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[13px] transition hover:bg-[#f3e2dd]",
                          b === branch ? "bg-[#f3ddd8] font-semibold text-[#910a21]" : "text-[#4c2734]",
                        )}
                      >
                        {b}
                        {b === branch && <span className="size-1.5 rounded-full bg-[#e64346]" />}
                      </button>
                    ))}
                  </Dropdown>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Notification Bell */}
          <div className="relative">
            <button
              onClick={() => setBellOpen((v) => !v)}
              className="relative grid size-10 place-items-center rounded-xl border border-[#e6cec7] bg-[#f6ebe8] text-[#4c2734] transition hover:border-[#e64346]/60 hover:text-[#1f0812]"
              aria-label="Notifications"
            >
              <Bell className="size-[17px]" />
              {unread > 0 && (
                <span className="absolute -right-1 -top-1 grid size-4.5 place-items-center rounded-full bg-[#ef4444] text-[9.5px] font-bold text-white shadow-xs">
                  {unread}
                </span>
              )}
            </button>
            <AnimatePresence>
              {bellOpen && (
                <Dropdown
                  onClose={() => setBellOpen(false)}
                  className="w-[min(380px,calc(100vw-24px))] max-sm:fixed max-sm:inset-x-3 max-sm:top-16 max-sm:w-auto"
                >
                  <div className="flex items-center justify-between px-3 pb-2 pt-2.5">
                    <p className="text-[15px] font-bold text-[#1f0812]">Live activity</p>
                    <Link href="/admin/notifications" className="text-[12px] font-semibold text-[#910a21] hover:underline">
                      View all
                    </Link>
                  </div>
                  <ul className="max-h-[60vh] overflow-y-auto">
                    {notifications.map((n) => (
                      <li key={n.id} className="flex gap-3 rounded-xl px-3 py-2.5 hover:bg-[#f3e2dd]">
                        <span className={cn("mt-1.5 size-2 shrink-0 rounded-full", n.unread ? "bg-[#e64346]" : "bg-[#d4b6ae]")} />
                        <div className="min-w-0 flex-1">
                          <p className="text-[13px] font-semibold leading-snug text-[#1f0812]">{n.title}</p>
                          <p className="truncate text-[12px] text-[#6a4b54]">{n.body}</p>
                        </div>
                        <span className="shrink-0 font-mono text-[10.5px] text-[#8a6470]">{n.time}</span>
                      </li>
                    ))}
                  </ul>
                </Dropdown>
              )}
            </AnimatePresence>
          </div>

          <div className="hidden text-right text-[11.5px] leading-tight text-[#6a4b54] xl:block">
            <p className="font-semibold text-[#1f0812]">Nov 26, 2026</p>
            <p>Dinner Service</p>
          </div>

          <div className="flex items-center gap-2.5 border-l border-[#e6cec7] pl-3">
            <Avatar name={user.name} tone={0} className="size-9 bg-gradient-to-br from-[#ea4849] to-[#b5413e] text-white ring-1 ring-[#e6cec7]" />
            <div className="hidden leading-tight xl:block">
              <p className="text-[13px] font-bold text-[#1f0812]">{user.name}</p>
              <p className="text-[11px] font-medium text-[#6a4b54]">{user.role}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function Dropdown({ children, onClose, className }: { children: ReactNode; onClose: () => void; className?: string }) {
  useEffect(() => {
    const t = setTimeout(() => window.addEventListener("click", onClose, { once: true }), 0);
    return () => {
      clearTimeout(t);
      window.removeEventListener("click", onClose);
    };
  }, [onClose]);
  return (
    <motion.div
      initial={{ opacity: 0, y: -6, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -4, scale: 0.98 }}
      transition={{ duration: 0.16 }}
      onClick={(e) => e.stopPropagation()}
      className={cn(
        "absolute right-0 top-12 z-50 origin-top-right rounded-2xl border border-[#e6cec7] bg-[#fcf6f4] p-1.5 shadow-[0_24px_60px_-20px_rgba(50,11,27,0.28)]",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}

function Palette({ open, onClose, nav }: { open: boolean; onClose: () => void; nav: NavGroup[] }) {
  return <AnimatePresence>{open && <PaletteBody onClose={onClose} nav={nav} />}</AnimatePresence>;
}

function PaletteBody({ onClose, nav }: { onClose: () => void; nav: NavGroup[] }) {
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const router = useRouter();
  const items = useMemo(
    () =>
      nav
        .flatMap((g) => g.items.map((i) => ({ ...i, group: g.label })))
        .filter((i) => (i.label + i.group).toLowerCase().includes(q.toLowerCase())),
    [nav, q],
  );

  const go = (href: string) => {
    router.push(href);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center px-3 pt-[12vh]">
      <motion.div
        className="absolute inset-0 bg-black/70 backdrop-blur-[3px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        initial={{ opacity: 0, y: -10, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -6, scale: 0.98 }}
        transition={{ type: "spring", damping: 30, stiffness: 400 }}
        className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-[#e6cec7] bg-[#fcf6f4] shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-[#e6cec7] px-4">
          <Search className="size-4.5 text-[#a67d89]" />
          <input
            autoFocus
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setIdx(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setIdx((i) => Math.min(items.length - 1, i + 1));
              }
              if (e.key === "ArrowUp") {
                e.preventDefault();
                setIdx((i) => Math.max(0, i - 1));
              }
              if (e.key === "Enter" && items[idx]) go(items[idx].href);
              if (e.key === "Escape") onClose();
            }}
            placeholder="Jump to a module…"
            className="h-14 flex-1 bg-transparent text-[15px] text-[#1f0812] outline-none placeholder:text-[#8a6470]"
          />
          <kbd className="rounded-md border border-[#e6cec7] bg-[#f6ebe8] px-1.5 py-0.5 font-mono text-[10.5px] text-[#6a4b54]">
            esc
          </kbd>
        </div>
        <ul className="max-h-[50vh] overflow-y-auto p-1.5">
          {items.map((it, i) => (
            <li key={it.href}>
              <button
                onMouseEnter={() => setIdx(i)}
                onClick={() => go(it.href)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition",
                  i === idx ? "bg-[#f3ddd8] font-semibold text-[#910a21]" : "text-[#4c2734]",
                )}
              >
                <it.icon className={cn("size-4", i === idx ? "text-[#f7675b]" : "text-[#986f7b]")} />
                <span className="flex-1 text-[14px]">{it.label}</span>
                <span className={cn("text-[11.5px]", i === idx ? "text-[#f7675b]/75" : "text-[#986f7b]")}>
                  {it.group}
                </span>
              </button>
            </li>
          ))}
          {!items.length && <li className="px-3 py-8 text-center text-sm text-[#986f7b]">No module matches &ldquo;{q}&rdquo;.</li>}
        </ul>
      </motion.div>
    </div>
  );
}
