import { cn } from "@/lib/utils";

export const DEFAULT_BRAND_LOGO = "/img/Elegant Restaurant Logo with Chef Hat and Cutlery.png";

/** Restaurant brand logo mark. */
export function RestaurantMark({
  className,
  src,
  alt = "The Demo Restaurant",
}: {
  className?: string;
  light?: boolean;
  src?: string;
  alt?: string;
}) {
  return (
    <img
      src={src || DEFAULT_BRAND_LOGO}
      alt={alt}
      className={cn(
        "h-10 w-auto select-none object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]",
        className,
      )}
    />
  );
}

/** Mise — platform mark: architectural plate emblem + Manrope wordmark. */
export function MiseMark({ className, light, withWord = true }: { className?: string; light?: boolean; withWord?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", light ? "text-white" : "text-[#0b111e]", className)}>
      <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden>
        <rect width="32" height="32" rx="10" fill={light ? "#ffffff" : "#0b111e"} />
        <circle cx="16" cy="16" r="8.5" fill="none" stroke={light ? "#0b111e" : "#faf8f4"} strokeWidth="1.6" />
        <circle cx="21" cy="11" r="3" fill="#d9a03e" />
      </svg>
      {withWord && (
        <span className="font-[var(--font-manrope)] text-[21px] font-extrabold leading-none tracking-[-0.04em]">
          mise<span className="text-[#d9a03e]">.</span>
        </span>
      )}
    </span>
  );
}
