import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SiteEffects } from "@/components/SiteEffects";

export function SiteChrome({
  children,
  mainId = "page-main",
  mainClassName,
}: {
  children: ReactNode;
  mainId?: string;
  mainClassName?: string;
}) {
  return (
    <>
      <a className="skip" href={`#${mainId}`}>
        Skip to content
      </a>
      <Header />
      <main id={mainId} className={mainClassName}>
        {children}
      </main>
      <Footer />
      <SiteEffects />
    </>
  );
}
