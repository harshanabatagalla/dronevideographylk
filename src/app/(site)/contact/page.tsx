import { Section } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { WHAT_TO_SEND } from "@/components/booking/EnquiryCta";
import { ContactForm } from "@/components/contact/ContactForm";
import { Icon } from "@/components/ui/Icon";
import { CloudflareEmailOff } from "@/components/ui/CloudflareEmailOff";
import { buildWhatsappHref } from "@/lib/site";
import { getSettings } from "@/lib/db";
import { pageMetadata } from "@/lib/seo";
import { REPLY_TIME, SHOP_PAYMENT } from "@/lib/business-facts";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Book a Drone Shoot in Sri Lanka",
  description:
    `Get a price for drone filming in Sri Lanka for your trip, wedding, hotel or property. Message us on WhatsApp or send an enquiry. ${REPLY_TIME}`,
  path: "/contact",
  textView: true,
});

export default async function ContactPage() {
  const settings = await getSettings();
  const waHref = buildWhatsappHref(settings.whatsapp, settings.whatsappMessage);
  const telHref = `tel:${settings.phone.replace(/[^0-9+]/g, "")}`;
  const socialLinks = (
    [
      { name: "instagram", href: settings.socials.instagram, label: "Instagram" },
      { name: "youtube", href: settings.socials.youtube, label: "YouTube" },
      { name: "facebook", href: settings.socials.facebook, label: "Facebook" },
      { name: "tiktok", href: settings.socials.tiktok, label: "TikTok" },
    ] as const
  ).filter((s) => s.href);
  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact", path: "/contact" }]}
        title="Contact us about your drone shoot"
        intro={
          <p>
            Tell us your dates and the shots you want. WhatsApp is the fastest way to reach us, and you can
            message us before you arrive in Sri Lanka.
          </p>
        }
      />

      <Section className="py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="font-display text-2xl font-medium text-night">Reach us directly</h2>
            <ul className="mt-6 space-y-4">
              <li>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-night/10 bg-white p-4 transition hover:border-teal/40"
                >
                  <span className="grid w-7 shrink-0 place-items-center text-[#128C3E]">
                    <Icon name="whatsapp" size={22} />
                  </span>
                  <span>
                    <span className="block font-semibold text-night">WhatsApp</span>
                    <span className="text-sm text-night/65">Fastest reply, often within minutes</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={telHref}
                  className="flex items-center gap-4 rounded-2xl border border-night/10 bg-white p-4 transition hover:border-ocean/40"
                >
                  <span className="grid w-7 shrink-0 place-items-center text-ocean">
                    <Icon name="phone" size={22} />
                  </span>
                  <span>
                    <span className="block font-semibold text-night">Call us</span>
                    <span className="text-sm text-night/65">{settings.phone}</span>
                  </span>
                </a>
              </li>
              <li>
                <CloudflareEmailOff>
                  <a
                    href={`mailto:${settings.email}`}
                    className="flex items-center gap-4 rounded-2xl border border-night/10 bg-white p-4 transition hover:border-ocean/40"
                  >
                    <span className="grid w-7 shrink-0 place-items-center text-ocean">
                      <Icon name="mail" size={22} />
                    </span>
                    <span>
                      <span className="block font-semibold text-night">Email</span>
                      <span className="text-sm text-night/65">{settings.email}</span>
                    </span>
                  </a>
                </CloudflareEmailOff>
              </li>
              <li className="flex items-center gap-4 rounded-2xl border border-night/10 bg-white p-4">
                <span className="grid w-7 shrink-0 place-items-center text-ocean">
                  <Icon name="map-pin" size={22} />
                </span>
                <span>
                  <span className="block font-semibold text-night">Based in</span>
                  <span className="text-sm text-night/65">{settings.address}. We film all over the island</span>
                </span>
              </li>
            </ul>

            <div className="mt-8 rounded-2xl border border-night/10 bg-white p-5">
              <h2 className="font-display text-lg font-semibold text-night">What to send us</h2>
              <ul className="mt-3 space-y-2 text-sm text-night/70">
                {WHAT_TO_SEND.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-0.5 text-teal">
                      <Icon name="check" size={14} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 rounded-2xl border border-night/10 bg-white p-5">
              <h2 className="font-display text-lg font-semibold text-night">Buying a drone?</h2>
              <p className="mt-2 text-sm text-night/70">{SHOP_PAYMENT}</p>
              <Link href="/shop" className="mt-3 inline-flex text-sm font-semibold text-ocean hover:underline">
                See drone prices in the shop
              </Link>
            </div>

            <div className="mt-8 rounded-2xl border border-night/10 bg-white p-5">
              <h2 className="font-display text-lg font-semibold text-night">Already filmed with us?</h2>
              <p className="mt-2 text-sm text-night/70">
                A short Google review helps other travellers find us. Tell people what you filmed and where.
              </p>
              {/* A plain link: /review is a redirect to Google, not a page to prefetch. */}
              <a href="/review" className="mt-3 inline-flex text-sm font-semibold text-ocean hover:underline">
                Leave a Google review
              </a>
            </div>

            {socialLinks.length > 0 && (
              <div className="mt-8">
                <h3 className="font-display text-lg font-semibold text-night">Follow our flights</h3>
                <div className="mt-4 flex flex-wrap gap-3">
                  {socialLinks.map((s) => (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="grid h-11 w-11 place-items-center rounded-xl border border-night/10 bg-white text-night/70 transition hover:-translate-y-0.5 hover:border-ocean/40 hover:text-ocean"
                    >
                      <Icon name={s.name} size={20} />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="rounded-3xl border border-night/10 bg-sand/60 p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
