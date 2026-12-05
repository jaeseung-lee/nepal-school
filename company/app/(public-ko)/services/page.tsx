import type { Metadata } from "next";
import { ServicesContent } from "@/components/page-content/services-content";
import { getMessages } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  ...getMessages("ko").pages.services.metadata,
  path: "/services",
});

export default function ServicesPage() {
  return <ServicesContent />;
}
