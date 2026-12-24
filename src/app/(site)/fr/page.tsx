import { VisitorPageView } from "@/components/visitors/VisitorPageView";
import { french } from "@/content/visitors/fr";
import { visitorMetadata } from "@/lib/visitor-metadata";

export const metadata = visitorMetadata(french);

export default function FrenchPage() {
  return <VisitorPageView page={french} />;
}
