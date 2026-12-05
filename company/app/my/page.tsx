import StudyInJapan from "@/components/study-in-japan";
import { buildStudyInJapanMetadata } from "@/lib/study-in-japan-seo";

export const metadata = buildStudyInJapanMetadata("my");

export default function MyanmarStudyInJapanPage() {
  return <StudyInJapan locale="my" />;
}
