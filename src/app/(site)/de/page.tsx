import { VisitorPageView } from "@/components/visitors/VisitorPageView";
import { german } from "@/content/visitors/de";
import { visitorMetadata } from "@/lib/visitor-metadata";

export const metadata = visitorMetadata(german);

export default function GermanPage() {
  return <VisitorPageView page={german} />;
}
