import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { Faq } from "@/components/ui/Faq";
import { CloudflareEmailOff } from "@/components/ui/CloudflareEmailOff";
import { WhatsAppLink } from "@/components/booking/EnquiryCta";
import { PhotoGrid } from "@/components/services/ServiceBlocks";
import { getSettings } from "@/lib/db";
import type { VisitorPage } from "@/lib/visitors";

/** A visitor language page. The header and footer stay in English, so lang sits on the content. */
export async function VisitorPageView({ page }: { page: VisitorPage }) {
  const { email } = await getSettings();
  return (
    <div lang={page.lang}>
      <PageHero
        crumbs={[{ name: page.crumb, path: page.path }]}
        title={page.h1}
        intro={page.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      >
        <WhatsAppLink message={page.message}>{page.bookButton}</WhatsAppLink>
      </PageHero>

      <Section className="py-16">
        <article className="max-w-3xl space-y-12">
          {page.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="font-display text-2xl font-medium text-night sm:text-3xl">{sec.heading}</h2>
              {sec.body?.map((p) => (
                <p key={p} className="mt-4 leading-relaxed text-night/75">
                  {p}
                </p>
              ))}
              {sec.list && (
                <ul className="mt-5 space-y-3">
                  {sec.list.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-night/75">
                      <span className="mt-1 shrink-0 text-teal">
                        <Icon name="check" size={12} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {sec.link && (
                <Link
                  href={sec.link.href}
                  hrefLang="en"
                  className="mt-4 inline-flex items-center gap-1 font-semibold text-ocean hover:underline"
                >
                  {sec.link.label} <Icon name="arrow-right" size={14} />
                </Link>
              )}
            </section>
          ))}
        </article>
      </Section>

      <Section className="pb-16">
        <h2 className="font-display text-2xl font-medium text-night sm:text-3xl">{page.photosTitle}</h2>
        <div className="mt-6" lang="en">
          <PhotoGrid ids={page.photos} />
        </div>
      </Section>

      <Section className="pb-16">
        <h2 className="font-display text-2xl font-medium text-night sm:text-3xl">{page.faqTitle}</h2>
        <div className="mt-8">
          <Faq items={page.faqs.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />
        </div>
      </Section>

      <section className="bg-night">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
          <h2 className="font-display text-3xl font-medium text-white text-balance sm:text-4xl">{page.ctaTitle}</h2>
          <p className="mt-4 max-w-xl text-lg text-white/75">{page.ctaText}</p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <WhatsAppLink message={page.message}>{page.bookButton}</WhatsAppLink>
            <CloudflareEmailOff>
              <a href={`mailto:${email}`} className="text-white/80 hover:text-sunset">
                {page.emailLabel} {email}
              </a>
            </CloudflareEmailOff>
          </div>
        </div>
      </section>
    </div>
  );
}
