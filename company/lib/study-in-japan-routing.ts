import { LOCALES, localizedHref, type Locale } from "./i18n";
import { SITE_URL } from "./site";

export const STUDY_IN_JAPAN_SLUG = "study-in-japan";
export const STUDY_IN_JAPAN_PATH = `/${STUDY_IN_JAPAN_SLUG}`;
export const MYANMAR_STUDY_PATH = "/my";
export const STUDY_IN_JAPAN_LOCALES = [...LOCALES, "my"] as const;
export type StudyInJapanLocale = Locale | "my";

export function studyInJapanPath(locale: StudyInJapanLocale) {
  return locale === "my" ? MYANMAR_STUDY_PATH : localizedHref(locale, STUDY_IN_JAPAN_PATH);
}

export function studyInJapanAlternates() {
  return Object.fromEntries([
    ...STUDY_IN_JAPAN_LOCALES.map((locale) => [locale, `${SITE_URL}${studyInJapanPath(locale)}`]),
    ["x-default", `${SITE_URL}${STUDY_IN_JAPAN_PATH}`],
  ]);
}
