import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mise hero-mesh-dark grid min-h-dvh place-items-center bg-[#320b1b] px-6 text-center text-[#fcf5f3]">
      <div>
        <p className="wide text-[#f7675b]">404 · Page Not Found</p>
        <p className="mt-4 text-[52px] font-extrabold leading-none tracking-[-0.04em] text-[#fcf5f3] sm:text-[72px]">
          Off the menu.
        </p>
        <p className="mx-auto mt-4 max-w-sm text-[15.5px] text-[#be97a2]">
          The page you&apos;re looking for isn&apos;t being served right now.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-[#ea4849] to-[#de3740] px-7 text-[14.5px] font-extrabold text-white shadow-[0_12px_26px_-8px_rgba(230,67,70,0.6)] transition hover:brightness-105"
        >
          <Home className="size-4" /> Back to Home
        </Link>
      </div>
    </div>
  );
}
