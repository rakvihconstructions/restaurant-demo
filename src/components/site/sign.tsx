import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

const tones = {
  red: "bg-gradient-to-r from-[#f5a623] to-[#f7941d] text-[#140e0a] font-extrabold shadow-[0_10px_28px_-10px_rgba(245,166,35,0.6)] hover:brightness-105",
  cobalt: "bg-gradient-to-r from-[#5b2699] to-[#4e1d84] text-[#faf3ea] shadow-[0_10px_28px_-10px_rgba(91,38,153,0.6)] hover:brightness-110",
  cream: "bg-[#1d1714] text-[#faf3ea] border border-white/[0.12] shadow-sm hover:border-[#f5a623]/45 hover:bg-[#251e1a]",
  coal: "bg-[#1b1512] text-[#faf3ea] border border-white/[0.1] shadow-[0_10px_28px_-10px_rgba(0,0,0,0.5)] hover:bg-[#261f1b]",
  haldi: "bg-[#f5a623] text-[#140e0a] font-extrabold shadow-[0_10px_28px_-10px_rgba(245,166,35,0.55)] hover:bg-[#fbbf24]",
  ghost: "bg-transparent text-current border border-current/25 hover:bg-current/10",
} as const;
export type SignTone = keyof typeof tones;

export function SignButton({
  tone = "red",
  small,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: SignTone; small?: boolean }) {
  return <button {...props} className={cn("sign-btn", small && "sign-btn-sm", tones[tone], className)} />;
}

export function SignLink({
  href,
  tone = "red",
  small,
  className,
  children,
  onClick,
}: {
  href: string;
  tone?: SignTone;
  small?: boolean;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link href={href} onClick={onClick} className={cn("sign-btn", small && "sign-btn-sm", tones[tone], className)}>
      {children}
    </Link>
  );
}

/** The restaurant wordmark. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-sign inline-flex items-baseline leading-none tracking-[-0.045em]", className)}>
      Demo<span className="text-[#d9a03e]">.</span>
    </span>
  );
}

/** Subtle editorial pill badge. */
export function Stamp({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "wide inline-flex items-center gap-2 rounded-full border border-current/20 bg-current/5 px-3.5 py-1.5 text-center text-[10.5px] leading-tight backdrop-blur-md",
        className,
      )}
    >
      {children}
    </span>
  );
}
