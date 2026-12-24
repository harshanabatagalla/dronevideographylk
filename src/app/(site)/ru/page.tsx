import { VisitorPageView } from "@/components/visitors/VisitorPageView";
import { russian } from "@/content/visitors/ru";
import { visitorMetadata } from "@/lib/visitor-metadata";

export const metadata = visitorMetadata(russian);

export default function RussianPage() {
  return <VisitorPageView page={russian} />;
}
