import type { ReactNode } from "react";

import { PAGE_SEO } from "@/constants/seo";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(PAGE_SEO.brand);

export default function BrandLayout({ children, preview }: { children: ReactNode; preview: ReactNode }) {
  return <>{children}{preview}</>;
}
