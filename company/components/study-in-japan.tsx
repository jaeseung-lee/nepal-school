import { ArrowDown, ArrowUpRight, EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { SITE } from "@/lib/site";
import { STUDY_IN_JAPAN_COPY } from "@/lib/study-in-japan-copy";
import type { StudyInJapanLocale } from "@/lib/study-in-japan-routing";

const GUIDE_URL = "https://www.studyinjapan.go.jp/ja/_mt/2025/12/study_in_japan_basic_guide_2025-2026_myanmar.pdf";
const facebook = SITE.socialChannels.find((channel) => channel.id === "facebook");

export default function StudyInJapan({ locale }: { locale: StudyInJapanLocale }) {
  const copy = STUDY_IN_JAPAN_COPY[locale];
  const emailBody = copy.fields.map((label) => `${label}: `).join("\r\n");
  const emailHref = `mailto:${SITE.email}?subject=${encodeURIComponent(copy.title)}&body=${encodeURIComponent(emailBody)}`;

  return (
    <main>
      <section data-hero-overlay className="surface-dark bg-night pt-32 text-white sm:pt-40" aria-labelledby="study-title">
        <div className="page-wrap pb-14 sm:pb-20">
          <h1 id="study-title" className="max-w-[23em] text-display">{copy.title}</h1>
          <p className="mt-6 max-w-2xl text-description text-white/85">{copy.description}</p>
          <a href="#study-consultation" className="pill pill-light mt-8">
            {copy.consult} <ArrowDown size={16} weight="bold" aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="bg-paper py-14 sm:py-20" aria-labelledby="study-preparation-title">
        <div className="page-wrap">
          <h2 id="study-preparation-title" className="text-headline">{copy.preparationTitle}</h2>
          <ul className="mt-8 grid gap-x-8 gap-y-6 md:grid-cols-3">
            {copy.topics.map(({ title, description }) => (
              <li key={title} className="border-t border-line pt-5">
                <h3 className="text-title">{title}</h3>
                <p className="mt-3 max-w-prose text-description text-muted">{description}</p>
              </li>
            ))}
          </ul>
          <a href={GUIDE_URL} hrefLang="my" className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4">
            {copy.guide} <ArrowUpRight size={15} className="shrink-0" aria-hidden="true" />
          </a>
        </div>
      </section>

      <section id="study-consultation" className="scroll-mt-header border-t border-line bg-surface py-14 sm:py-20" aria-labelledby="study-consultation-title">
        <div className="page-wrap">
          <h2 id="study-consultation-title" className="text-headline">{copy.consult}</h2>
          <p className="mt-4 max-w-2xl text-description text-muted">{copy.consultDescription}</p>
          <ul className="mt-5 list-disc space-y-1 pl-5 text-description">
            {copy.fields.map((field) => <li key={field}>{field}</li>)}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={emailHref} className="pill pill-dark">
              <EnvelopeSimple size={17} className="shrink-0" aria-hidden="true" /> {copy.email}
            </a>
            {facebook && (
              <a href={facebook.href} className="pill pill-outline">
                {copy.facebook} <ArrowUpRight size={15} className="shrink-0" aria-hidden="true" />
              </a>
            )}
          </div>
          <a href={emailHref} className="mt-3 inline-flex min-h-11 items-center text-sm underline underline-offset-4">{SITE.email}</a>
        </div>
      </section>
    </main>
  );
}
