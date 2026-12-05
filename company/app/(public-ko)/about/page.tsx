import type { Metadata } from "next";
import { AboutContent } from "@/components/page-content/about-content";
import { getMessages } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  ...getMessages("ko").pages.about.metadata,
  path: "/about",
});

export default function AboutPage() {
  return <AboutContent />;
}
