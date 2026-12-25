import type { ReactNode } from "react";
import { SiteChrome } from "@/components/SiteChrome";

export function ProductChrome({ children }: { children: ReactNode }) {
  return (
    <SiteChrome mainId="product-main" mainClassName="product-main product-cream">
      {children}
    </SiteChrome>
  );
}
