import { SiteFooter } from "@/components/site/footer";
import { SiteNav } from "@/components/site/nav";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-[#320b1b] bg-[radial-gradient(ellipse_90%_55%_at_10%_0%,rgba(145,10,33,0.14),transparent_60%),radial-gradient(ellipse_70%_50%_at_90%_15%,rgba(230,67,70,0.08),transparent_60%)] text-[#fcf5f3]">
      <SiteNav />
      <main className="pt-[72px] lg:pt-[76px]">{children}</main>
      <SiteFooter />
    </div>
  );
}
