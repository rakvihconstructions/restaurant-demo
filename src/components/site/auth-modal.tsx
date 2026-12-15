"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, Check, Eye, EyeOff, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { clearPending, takePending, useAuthUI, useStore, type User } from "@/lib/store";
import { cn } from "@/lib/utils";
import { SignButton, Wordmark } from "./sign";

type Method = "phone" | "email";
type Stage = "form" | "otp" | "done";

const DEMO_CODE = "2611";

export function AuthModal() {
  const { open, mode, reason, hide } = useAuthUI();

  const close = () => {
    clearPending();
    hide();
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        clearPending();
        useAuthUI.getState().hide();
      }
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="site fixed inset-0 z-[90] flex items-end justify-center !bg-transparent sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Sign in to Demo Restaurant"
        >
          <motion.div
            className="absolute inset-0 bg-black/75 backdrop-blur-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <motion.div
            initial={{ y: 32, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 24, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", damping: 30, stiffness: 340 }}
            className="relative grid max-h-[94dvh] w-full max-w-[900px] grid-cols-1 overflow-hidden rounded-t-3xl border border-white/[0.1] bg-[#161210] text-[#faf3ea] shadow-2xl sm:rounded-3xl md:grid-cols-[0.85fr_1.15fr]"
          >
            <Aside reason={reason} />
            <div className="thin-scroll relative min-h-0 overflow-y-auto bg-[#161210]">
              <button
                onClick={close}
                aria-label="Close"
                className="absolute right-4 top-4 z-10 grid size-9 place-items-center rounded-full border border-white/[0.12] bg-[#1e1815] text-[#faf3ea] transition hover:bg-[#f5a623] hover:text-[#140e0a]"
              >
                <X className="size-4" />
              </button>
              <Body key={mode} initialMode={mode} reason={reason} onDone={hide} />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function Aside({ reason }: { reason?: string }) {
  return (
    <>
      {/* Mobile strip */}
      <div className="flex items-center gap-3 border-b border-white/[0.08] bg-[#120d0c] px-5 py-4 pr-16 text-[#faf3ea] md:hidden">
        <Wordmark className="text-[24px] text-[#faf3ea]" />
        {reason && <p className="text-[13px] text-[#d6cbc0]">Sign in {reason}.</p>}
      </div>
      {/* Desktop panel */}
      <div
        className="relative hidden flex-col border-r border-white/[0.08] bg-[#120d0c] text-[#faf3ea] md:flex"
        style={{
          backgroundImage: "radial-gradient(80% 60% at 20% 0%, rgba(91,38,153,0.28), transparent 65%)",
        }}
      >
        <div className="relative h-56 overflow-hidden">
          <Image src="/img/thalassery-biryani.jpg" alt="" fill sizes="400px" className="object-cover opacity-85" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#120d0c] via-transparent to-transparent" />
          <span className="absolute left-4 top-4 rounded-full border border-[#f5a623]/30 bg-[#140e0a]/80 px-3 py-1 text-[10.5px] font-bold text-[#f5a623] backdrop-blur-md">
            Members dine first
          </span>
        </div>
        <div className="flex flex-1 flex-col p-7">
          <Wordmark className="text-[38px] text-[#faf3ea]" />
          {reason && <p className="mt-3 text-[13.5px] font-semibold text-[#f5a623]">Sign in {reason}</p>}
          <ul className="mt-6 space-y-3.5 text-[14px] text-[#d6cbc0]">
            {[
              "Order home and follow your rider in real time.",
              "Book tables — we remember your preferred room and allergies.",
              "Earn 5% back as Pearl points on every bill.",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-full bg-[#f5a623] text-[#140e0a]">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-auto pt-8 text-[11.5px] text-[#7c7268]">
            Demo mode — no real account is created and no SMS is sent.
          </p>
        </div>
      </div>
    </>
  );
}

function Body({ initialMode, onDone }: { initialMode: "signin" | "register"; reason?: string; onDone: () => void }) {
  const signIn = useStore((s) => s.signIn);
  const [mode, setMode] = useState(initialMode);
  const [method, setMethod] = useState<Method>("phone");
  const [stage, setStage] = useState<Stage>("form");
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);
  const [name, setName] = useState("Ritika Kapoor");
  const [phone, setPhone] = useState("98110 22334");
  const [email, setEmail] = useState("ritika@mail.com");
  const [password, setPassword] = useState("demo-demo");
  const [code, setCode] = useState(["", "", "", ""]);
  const [agree, setAgree] = useState(true);
  const [err, setErr] = useState("");
  const boxes = useRef<(HTMLInputElement | null)[]>([]);

  const wait = (fn: () => void, ms = 900) => {
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      fn();
    }, ms);
  };

  const finish = () => {
    const u: User = {
      name: mode === "register" ? name : "Ritika Kapoor",
      phone: `+91 ${phone}`,
      email,
      since: mode === "register" ? "Nov 2026" : "Mar 2024",
      points: mode === "register" ? 250 : 1840,
    };
    signIn(u);
    setStage("done");
    setTimeout(() => {
      onDone();
      toast.success(mode === "register" ? `Welcome to Demo Restaurant, ${u.name.split(" ")[0]}` : `Welcome back, ${u.name.split(" ")[0]}`, {
        description: mode === "register" ? "250 welcome points added" : `${u.points.toLocaleString("en-IN")} points in your account`,
      });
      takePending()?.();
    }, 900);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    if (mode === "register") {
      if (name.trim().length < 2) return setErr("Tell us your name.");
      if (phone.replace(/\D/g, "").length !== 10) return setErr("That mobile number needs 10 digits.");
      if (!/^\S+@\S+\.\S+$/.test(email)) return setErr("That email doesn't look right.");
      if (password.length < 6) return setErr("Use at least 6 characters for the password.");
      if (!agree) return setErr("Please accept the terms to continue.");
      return wait(() => setStage("otp"));
    }
    if (method === "phone") {
      if (phone.replace(/\D/g, "").length !== 10) return setErr("That mobile number needs 10 digits.");
      return wait(() => setStage("otp"));
    }
    if (!/^\S+@\S+\.\S+$/.test(email) || password.length < 6) return setErr("Check your email and password.");
    wait(finish, 1000);
  };

  const verify = () => {
    if (code.join("") !== DEMO_CODE) return setErr(`That code isn't right. For the demo, use ${DEMO_CODE}.`);
    setErr("");
    wait(finish, 800);
  };

  const setDigit = (i: number, v: string) => {
    const d = v.replace(/\D/g, "").slice(-1);
    setCode((c) => c.map((x, k) => (k === i ? d : x)));
    if (d && i < 3) boxes.current[i + 1]?.focus();
  };

  if (stage === "done") {
    return (
      <div className="grid min-h-[420px] place-items-center p-8 text-center">
        <div>
          <span className="mx-auto grid size-15 place-items-center rounded-2xl bg-[#0f2920] text-[#34d399] shadow-lg">
            <Check className="size-7" strokeWidth={3} />
          </span>
          <p className="mt-5 text-[30px] font-extrabold tracking-[-0.03em] text-[#faf3ea]">You&apos;re in.</p>
          <p className="mt-1 text-[14.5px] text-[#a69b90]">Taking you back to where you were…</p>
        </div>
      </div>
    );
  }

  if (stage === "otp") {
    return (
      <div className="p-6 pt-8 sm:p-10">
        <button
          onClick={() => {
            setStage("form");
            setErr("");
          }}
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#a69b90] hover:text-[#faf3ea]"
        >
          <ArrowLeft className="size-3.5" /> Change number
        </button>
        <h2 className="mt-4 text-[30px] font-extrabold tracking-[-0.035em] text-[#faf3ea] sm:text-[36px]">
          Check your phone.
        </h2>
        <p className="mt-2 text-[14.5px] text-[#a69b90]">
          We sent a 4-digit code to <strong className="text-[#faf3ea]">+91 {phone}</strong> by SMS and WhatsApp.
        </p>
        <div className="mt-7 flex gap-3">
          {code.map((d, i) => (
            <input
              key={i}
              ref={(el) => {
                boxes.current[i] = el;
              }}
              value={d}
              onChange={(e) => setDigit(i, e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Backspace" && !code[i] && i > 0) boxes.current[i - 1]?.focus();
                if (e.key === "Enter") verify();
              }}
              inputMode="numeric"
              autoFocus={i === 0}
              aria-label={`Digit ${i + 1}`}
              className="h-18 w-16 rounded-2xl border border-white/[0.14] bg-[#120e0c] text-center text-[30px] font-extrabold text-[#faf3ea] outline-none transition focus:border-[#f5a623] focus:ring-4 focus:ring-[#f5a623]/20 sm:w-18"
            />
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px]">
          <span className="text-[#a69b90]">
            Demo code:{" "}
            <button
              className="rounded-full border border-[#f5a623]/30 bg-[#291e12] px-2.5 py-0.5 font-mono font-bold text-[#f5a623]"
              onClick={() => setCode(DEMO_CODE.split(""))}
            >
              {DEMO_CODE}
            </button>
          </span>
          <button className="font-medium text-[#9a8f85] hover:text-[#faf3ea]" onClick={() => toast("Code sent again")}>
            Resend in 0:28
          </button>
        </div>
        {err && <p className="mt-4 rounded-xl border border-[#f87171]/30 bg-[#2c1414] px-3.5 py-2.5 text-[13px] font-medium text-[#fca5a5]">{err}</p>}
        <SignButton tone="red" className="mt-7 w-full" onClick={verify} disabled={busy || code.some((c) => !c)}>
          {busy ? <Loader2 className="size-4 animate-spin" /> : mode === "register" ? "Verify & create account" : "Verify & sign in"}
        </SignButton>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="p-6 pt-8 sm:p-10" noValidate>
      <div className="mr-12 grid grid-cols-2 gap-1 rounded-full border border-white/[0.08] bg-[#120e0c] p-1">
        {(["signin", "register"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setMode(m);
              setErr("");
            }}
            className={cn(
              "rounded-full py-2 text-[13px] font-bold transition",
              mode === m ? "bg-[#f5a623] text-[#140e0a] shadow-sm" : "text-[#a69b90] hover:text-[#faf3ea]",
            )}
          >
            {m === "signin" ? "Sign in" : "Create account"}
          </button>
        ))}
      </div>

      <h2 className="mt-7 text-[30px] font-extrabold tracking-[-0.035em] text-[#faf3ea] sm:text-[34px]">
        {mode === "signin" ? "Good to see you." : "Pull up a chair."}
      </h2>
      <p className="mt-1.5 text-[14.5px] text-[#a69b90]">
        {mode === "signin"
          ? "Sign in to order, book tables, and collect Pearl points."
          : "One account for online orders, reservations, and member perks."}
      </p>

      {mode === "signin" && (
        <div className="mt-6 flex gap-5 border-b border-white/[0.08] text-[13.5px]">
          {(["phone", "email"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMethod(m);
                setErr("");
              }}
              className={cn(
                "-mb-px border-b-2 pb-2.5 font-semibold transition",
                method === m ? "border-[#f5a623] text-[#faf3ea]" : "border-transparent text-[#9a8f85]",
              )}
            >
              {m === "phone" ? "Mobile number" : "Email & password"}
            </button>
          ))}
        </div>
      )}

      <div className="mt-6 grid gap-4">
        {mode === "register" && (
          <Field label="Full name">
            <input className="site-input" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
          </Field>
        )}
        {(mode === "register" || method === "phone") && (
          <Field label="Mobile number">
            <div className="flex">
              <span className="grid h-12 shrink-0 place-items-center rounded-l-xl border border-r-0 border-white/[0.12] bg-[#1f1916] px-3.5 text-[14.5px] font-semibold text-[#d6cbc0]">
                +91
              </span>
              <input
                className="site-input rounded-l-none"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                inputMode="tel"
                autoComplete="tel-national"
              />
            </div>
          </Field>
        )}
        {(mode === "register" || method === "email") && (
          <Field label="Email">
            <input className="site-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
          </Field>
        )}
        {(mode === "register" || method === "email") && (
          <Field
            label={mode === "register" ? "Choose a password" : "Password"}
            aside={
              mode === "signin" ? (
                <button
                  type="button"
                  className="text-[12px] font-semibold text-[#f5a623] underline"
                  onClick={() => toast("Reset link sent", { description: email })}
                >
                  Forgot?
                </button>
              ) : undefined
            }
          >
            <div className="relative">
              <input
                className="site-input pr-12"
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={mode === "register" ? "new-password" : "current-password"}
              />
              <button
                type="button"
                onClick={() => setShow((v) => !v)}
                className="absolute right-0 top-0 grid h-12 w-12 place-items-center text-[#9a8f85] hover:text-[#faf3ea]"
                aria-label={show ? "Hide password" : "Show password"}
              >
                {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </Field>
        )}
        {mode === "register" && (
          <label className="flex cursor-pointer items-start gap-3 text-[13px] text-[#a69b90]">
            <button
              type="button"
              role="checkbox"
              aria-checked={agree}
              onClick={() => setAgree((v) => !v)}
              className={cn(
                "mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border",
                agree ? "border-[#f5a623] bg-[#f5a623] text-[#140e0a]" : "border-white/25 bg-[#120e0c]",
              )}
            >
              {agree && <Check className="size-3.5" strokeWidth={3} />}
            </button>
            <span>I agree to the terms and privacy policy, and I&apos;m happy to get order updates on WhatsApp.</span>
          </label>
        )}
      </div>

      {err && <p className="mt-4 rounded-xl border border-[#f87171]/30 bg-[#2c1414] px-3.5 py-2.5 text-[13px] font-medium text-[#fca5a5]">{err}</p>}

      <SignButton tone="red" type="submit" className="mt-7 w-full" disabled={busy}>
        {busy ? (
          <Loader2 className="size-4 animate-spin" />
        ) : mode === "register" ? (
          "Create account"
        ) : method === "phone" ? (
          "Send verification code"
        ) : (
          "Sign in"
        )}
      </SignButton>

      <p className="mt-5 text-center text-[13.5px] text-[#a69b90]">
        {mode === "signin" ? "New to Demo Restaurant? " : "Already have an account? "}
        <button
          type="button"
          className="font-bold text-[#faf3ea] underline decoration-[#f5a623] underline-offset-4"
          onClick={() => {
            setMode(mode === "signin" ? "register" : "signin");
            setErr("");
          }}
        >
          {mode === "signin" ? "Create an account" : "Sign in"}
        </button>
      </p>
    </form>
  );
}

function Field({ label, aside, children }: { label: string; aside?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <span className="mb-1.5 flex items-baseline justify-between text-[12.5px] font-semibold text-[#d6cbc0]">
        {label}
        {aside}
      </span>
      {children}
    </div>
  );
}
