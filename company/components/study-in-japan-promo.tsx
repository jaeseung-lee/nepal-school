import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { getMessages, type Locale } from "@/lib/i18n";
import { STUDY_IN_JAPAN_COPY } from "@/lib/study-in-japan-copy";
import { studyInJapanPath } from "@/lib/study-in-japan-routing";

export default function StudyInJapanPromo({ locale }: { locale: Locale }) {
  const copy = STUDY_IN_JAPAN_COPY[locale];

  return (
    <section className="border-b border-line bg-surface" aria-labelledby="study-promo-title">
      <div className="page-wrap flex flex-col gap-5 py-8 sm:py-10 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 id="study-promo-title" className="text-title">{copy.title}</h2>
          <p className="mt-2 max-w-2xl text-description text-muted">{copy.description}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link href={studyInJapanPath(locale)} className="pill pill-dark">
            {getMessages(locale).nav.japanStudy} <ArrowUpRight size={15} className="shrink-0" aria-hidden="true" />
          </Link>
          <Link href={studyInJapanPath("my")} hrefLang="my" lang="my" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
            မြန်မာဘာသာ
          </Link>
        </div>
      </div>
    </section>
  );
}
