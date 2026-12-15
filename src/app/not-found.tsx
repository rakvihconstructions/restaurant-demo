import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mise hero-mesh-dark grid min-h-dvh place-items-center bg-[#0d0a08] px-6 text-center text-[#faf3ea]">
      <div>
        <p className="wide text-[#f5a623]">404 · Page Not Found</p>
        <p className="mt-4 text-[52px] font-extrabold leading-none tracking-[-0.04em] text-[#faf3ea] sm:text-[72px]">
          Off the menu.
        </p>
        <p className="mx-auto mt-4 max-w-sm text-[15.5px] text-[#a69b90]">
          The page you&apos;re looking for isn&apos;t being served right now.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-[#f5a623] to-[#f7941d] px-7 text-[14.5px] font-extrabold text-[#140e0a] shadow-[0_12px_26px_-8px_rgba(245,166,35,0.6)] transition hover:brightness-105"
        >
          <Home className="size-4" /> Back to Home
        </Link>
      </div>
    </div>
  );
}
