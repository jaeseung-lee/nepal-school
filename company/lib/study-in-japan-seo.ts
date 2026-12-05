import type { Metadata } from "next";
import { BRAND_SOCIAL_IMAGE } from "./brand";
import { getMessages, LOCALE_DETAILS } from "./i18n";
import { SITE, SITE_URL } from "./site";
import { STUDY_IN_JAPAN_COPY } from "./study-in-japan-copy";
import { studyInJapanAlternates, studyInJapanPath, type StudyInJapanLocale } from "./study-in-japan-routing";

export function buildStudyInJapanMetadata(locale: StudyInJapanLocale): Metadata {
  const { title, description } = STUDY_IN_JAPAN_COPY[locale];
  const siteName = locale === "my" ? SITE.brandName.en : getMessages(locale).site.name;
  const fullTitle = `${title} - ${siteName}`;
  const canonical = studyInJapanPath(locale);

  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: fullTitle },
    description,
    alternates: { canonical, languages: studyInJapanAlternates() },
    openGraph: {
      type: "website",
      siteName,
      locale: locale === "my" ? "my_MM" : LOCALE_DETAILS[locale].ogLocale,
      url: SITE_URL + canonical,
      title: fullTitle,
      description,
      images: [BRAND_SOCIAL_IMAGE],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [BRAND_SOCIAL_IMAGE.url] },
  };
}
