"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { DEFAULT_BRAND_LOGO } from "@/components/brand";
import { DEFAULT_SITE_CONTENT, useHydrated, useStore } from "@/lib/store";

const DEMO_EMAIL = "admin@demorestaurant.in";
const DEMO_PASS = "admin123";

export default function AdminLoginPage() {
  const router = useRouter();
  const hydrated = useHydrated();
  const adminAuthed = useStore((s) => s.adminAuthed);
  const adminSignIn = useStore((s) => s.adminSignIn);
  const tenantLogos = useStore((s) => s.tenantLogos);
  const storedContent = useStore((s) => s.siteContent);

  const brandName = (hydrated && storedContent?.name) || DEFAULT_SITE_CONTENT.name;
  const customLogo = (hydrated && tenantLogos["neela"]) || DEFAULT_BRAND_LOGO;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (hydrated && adminAuthed) {
      router.replace("/admin");
    }
  }, [hydrated, adminAuthed, router]);

  const completeLogin = (label?: string) => {
    setError("");
    adminSignIn();
    toast.success(`Welcome back to ${brandName}`, {
      description: label ?? "Signed in to the Admin & POS Console.",
    });
    router.replace("/admin");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const em = email.trim().toLowerCase();
    const pw = password.trim();
    if (!em || !pw) {
      setError("Please enter your email and password.");
      return;
    }
    if (em !== DEMO_EMAIL || pw !== DEMO_PASS) {
      setError("Invalid credentials. Use the demo credentials below or tap One-Click Demo Login.");
      return;
    }
    completeLogin();
  };

  const handleOneClickDemo = () => {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASS);
    completeLogin("Signed in with One-Click Demo Login.");
  };

  return (
    <div className="admin-theme relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-[#0d0a08] px-4 py-10 text-[#faf3ea]">
      {/* Subtle Royal Plum & Warm Amber Ambient Accents */}
      <div className="pointer-events-none absolute -left-24 -top-24 size-96 rounded-full bg-[#5b2699]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -right-24 size-96 rounded-full bg-[#f5a623]/14 blur-3xl" />

      <div className="relative w-full max-w-[440px]">
        {/* Brand Header */}
        <div className="mb-6 flex flex-col items-center text-center">
          <img
            src={customLogo}
            alt={brandName}
            className="h-18 w-auto max-w-[260px] object-contain drop-shadow-[0_4px_16px_rgba(0,0,0,0.75)]"
          />
          <h1 className="sr-only">{brandName}</h1>
          <p className="mt-2 text-[13px] font-semibold text-[#9a8f85]">
            Admin &amp; POS Console · Staff Sign In
          </p>
        </div>

        {/* Main Login Card */}
        <div className="rounded-[24px] border border-white/[0.09] bg-[#161210] p-6 shadow-[0_28px_64px_-24px_rgba(0,0,0,0.85)] sm:p-7">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-[18px] font-bold tracking-[-0.02em] text-[#faf3ea]">
                Sign in to Admin Panel
              </h2>
              <p className="mt-0.5 text-[12.5px] text-[#9a8f85]">
                Manage orders, menu, enquiries, and reports.
              </p>
            </div>
            <span className="grid size-9 place-items-center rounded-xl bg-[#241536] text-[#c084fc]">
              <ShieldCheck className="size-4.5" />
            </span>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-[12px] font-semibold text-[#c4b9ae]">
                Admin Email
              </span>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#7c7268]" />
                <input
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  placeholder={DEMO_EMAIL}
                  className="h-11 w-full rounded-xl border border-white/[0.1] bg-[#120e0c] pl-10 pr-3.5 text-[14px] text-[#faf3ea] outline-none transition placeholder:text-[#6b6158] focus:border-[#f5a623] focus:ring-4 focus:ring-[#f5a623]/15"
                />
              </div>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-[12px] font-semibold text-[#c4b9ae]">
                Password
              </span>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#7c7268]" />
                <input
                  type={showPass ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  placeholder="Enter password"
                  className="h-11 w-full rounded-xl border border-white/[0.1] bg-[#120e0c] pl-10 pr-10 text-[14px] text-[#faf3ea] outline-none transition placeholder:text-[#6b6158] focus:border-[#f5a623] focus:ring-4 focus:ring-[#f5a623]/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label={showPass ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7c7268] hover:text-[#f5a623]"
                >
                  {showPass ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </label>

            {error && (
              <p className="rounded-xl border border-[#f87171]/30 bg-[#2c1414] px-3.5 py-2.5 text-[12.5px] font-medium text-[#f87171]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#f5a623] to-[#f7941d] px-5 text-[14px] font-extrabold text-[#140e0a] shadow-[0_12px_26px_-8px_rgba(245,166,35,0.6)] transition hover:brightness-105"
            >
              Sign in <ArrowRight className="size-4" />
            </button>
          </form>

          {/* Demo Credentials & One-Click Demo Login */}
          <div className="mt-5 rounded-2xl border border-[#f5a623]/20 bg-[#2b1f0f]/55 p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#f5a623]">
                <KeyRound className="size-3.5" /> Demo Credentials
              </p>
              <span className="rounded-full bg-[#241536] px-2.5 py-0.5 text-[10.5px] font-bold text-[#d8b4fe]">
                Admin Access
              </span>
            </div>

            <div className="mt-2.5 space-y-1.5 rounded-xl border border-white/[0.06] bg-[#120e0c] px-3 py-2.5 text-[12.5px]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#8d8277]">Email</span>
                <code className="font-mono font-semibold text-[#faf3ea]">{DEMO_EMAIL}</code>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#8d8277]">Password</span>
                <code className="font-mono font-semibold text-[#faf3ea]">{DEMO_PASS}</code>
              </div>
            </div>

            <button
              type="button"
              onClick={handleOneClickDemo}
              className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-[#f5a623]/35 bg-gradient-to-r from-[#4e1d84] to-[#6a2ca8] text-[13px] font-bold text-white transition hover:brightness-110"
            >
              <Sparkles className="size-4 text-[#f5a623]" /> One-Click Demo Login
            </button>
          </div>
        </div>

        {/* Back to Website */}
        <div className="mt-5 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#9a8f85] transition hover:text-[#f5a623]"
          >
            <ArrowLeft className="size-3.5" /> Back to {brandName} Website
          </Link>
        </div>
      </div>
    </div>
  );
}
