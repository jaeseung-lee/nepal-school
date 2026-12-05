import StudyInJapan from "@/components/study-in-japan";
import { buildStudyInJapanMetadata } from "@/lib/study-in-japan-seo";

export const metadata = buildStudyInJapanMetadata("ko");

export default function StudyInJapanPage() {
  return <StudyInJapan locale="ko" />;
}
