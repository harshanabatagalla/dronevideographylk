import { Section, SectionHeading } from "@/components/ui/Section";
import { Faq } from "@/components/ui/Faq";
import { Inline } from "@/components/blog/Inline";
import { HOME_FAQS } from "@/lib/business-facts";

const link = "font-semibold text-ocean hover:underline";

/** The questions live in src/lib/business-facts.ts, so the text view at /agent shows the same answers. */
export function HomeFaq() {
  return (
    <Section className="cv pb-20 pt-12 [--cv-d:817px] [--cv-m:800px] sm:pb-28 sm:pt-16">
      <SectionHeading title="Questions travellers ask us" />
      <div className="mt-10">
        <Faq
          items={HOME_FAQS.map((item) => ({
            q: item.q,
            a: (
              <p>
                <Inline text={item.a} linkClass={link} />
              </p>
            ),
          }))}
        />
      </div>
    </Section>
  );
}
