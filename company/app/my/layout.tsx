import localFont from "next/font/local";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import OrganizationSchema from "@/components/organization-schema";
import { LOCALES, LOCALE_DETAILS } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { MYANMAR_STUDY_PATH, studyInJapanPath } from "@/lib/study-in-japan-routing";
import "../globals.css";

const notoSansMyanmar = localFont({
  src: "../fonts/NotoSansMyanmar.ttf",
  weight: "100 900",
  display: "swap",
  fallback: ["Myanmar Text", "Myanmar Sangam MN", "sans-serif"],
  adjustFontFallback: false,
});

export default function MyanmarLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="my">
      <body className={`${notoSansMyanmar.className} bg-paper text-ink antialiased`}>
        <OrganizationSchema />
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-3">
          အကြောင်းအရာသို့ ကျော်သွားရန်
        </a>
        <header className="surface-dark absolute inset-x-0 top-0 z-10 text-white">
          <div className="page-wrap flex h-header items-center justify-between gap-4">
            <Link href={MYANMAR_STUDY_PATH} aria-label={SITE.brandName.en}>
              <BrandLogo kind="lockup" tone="white" className="h-8 w-auto lg:h-10" priority />
            </Link>
            <Link href={studyInJapanPath("en")} hrefLang="en" lang="en" className="pill pill-outline-light">English</Link>
          </div>
        </header>
        <div id="main-content" tabIndex={-1} className="outline-none">{children}</div>
        <footer className="surface-dark bg-night-deep text-white">
          <div className="page-wrap py-8">
            <nav aria-label="အခြားဘာသာစကားများ" className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
              {LOCALES.map((locale) => (
                <Link key={locale} href={studyInJapanPath(locale)} hrefLang={locale} lang={locale} className="inline-flex min-h-11 items-center underline underline-offset-4">
                  {LOCALE_DETAILS[locale].nativeLabel}
                </Link>
              ))}
            </nav>
            <p className="mt-3 text-sm text-night-muted" lang="en">{SITE.brandName.en}</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
