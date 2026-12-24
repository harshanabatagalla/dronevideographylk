import { VisitorPageView } from "@/components/visitors/VisitorPageView";
import { chinese } from "@/content/visitors/zh";
import { visitorMetadata } from "@/lib/visitor-metadata";

export const metadata = visitorMetadata(chinese);

export default function ChinesePage() {
  return <VisitorPageView page={chinese} />;
}
