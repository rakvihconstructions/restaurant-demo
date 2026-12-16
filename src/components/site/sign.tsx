import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

const tones = {
  red: "bg-gradient-to-r from-[#ea4849] to-[#de3740] text-white font-extrabold shadow-[0_10px_28px_-10px_rgba(230,67,70,0.6)] hover:brightness-105",
  cobalt: "bg-gradient-to-r from-[#ea4849] to-[#de3740] text-[#fcf5f3] shadow-[0_10px_28px_-10px_rgba(222,55,64,0.6)] hover:brightness-110",
  cream: "bg-[#360f21] text-[#fcf5f3] border border-white/[0.12] shadow-sm hover:border-[#e64346]/45 hover:bg-[#251e1a]",
  coal: "bg-[#2f0d1e] text-[#fcf5f3] border border-white/[0.1] shadow-[0_10px_28px_-10px_rgba(0,0,0,0.5)] hover:bg-[#261f1b]",
  haldi: "bg-[#e64346] text-white font-extrabold shadow-[0_10px_28px_-10px_rgba(230,67,70,0.55)] hover:bg-[#f7675b]",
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
