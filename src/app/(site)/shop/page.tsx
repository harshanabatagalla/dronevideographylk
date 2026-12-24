import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { ShopGrid } from "@/components/shop/ShopGrid";
import { AccessoryGrid } from "@/components/shop/AccessoryGrid";
import { PriceList } from "@/components/shop/PriceList";
import { Faq } from "@/components/ui/Faq";
import { Inline } from "@/components/blog/Inline";
import { getProducts } from "@/lib/shop";
import { whatsappHref } from "@/lib/site";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { RULES_PATH } from "@/lib/drone-rules";
import { underFiveLakhs } from "@/lib/short-answers";
import { shopFaqs } from "@/lib/product-answers";
import { SHOP_INTRO, SHOP_PAYMENT, SHOP_PRICES, SHOP_REGISTRATION, SHOP_WHATSAPP_MESSAGE } from "@/lib/business-facts";

export const metadata = pageMetadata({
  title: "DJI Drone Prices in Sri Lanka",
  description:
    "DJI drone price list for Sri Lanka in rupees, with duty and taxes included. Kit, weight and insurance cover for every Mini, Air and Mavic.",
  path: "/shop",
  textView: true,
});

export default function ShopPage() {
  const products = getProducts();
  const budgetLine = underFiveLakhs();
  return (
    <>
      <header className="bg-night pb-16 pt-32">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Breadcrumbs items={[{ name: "Shop", path: "/shop" }]} />
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-medium leading-[1.1] text-white text-balance sm:text-5xl md:text-6xl">
            DJI drone prices in Sri Lanka, from working drone pilots
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/70">{SHOP_INTRO}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappHref(SHOP_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <Icon name="whatsapp" size={18} /> Help me pick a drone
            </a>
          </div>
        </div>
      </header>

      <Section className="py-12">
        <section id="price-list" className="mb-14 scroll-mt-24">
          <h2 className="font-display text-2xl font-medium text-night sm:text-3xl">DJI drone price list</h2>
          {budgetLine && <p className="mt-4 max-w-3xl leading-relaxed text-night/80">{budgetLine}</p>}
          <PriceList products={products} />
        </section>

        <div className="mb-16 grid gap-8 md:grid-cols-3">
          <Note title="How payment works">{SHOP_PAYMENT}</Note>
          <Note title="About prices">{SHOP_PRICES}</Note>
          <Note title="Flying in Sri Lanka">
            {SHOP_REGISTRATION}{" "}
            <Link href={RULES_PATH} className="font-semibold text-ocean hover:underline">
              See the drone rules
            </Link>
            .
          </Note>
        </div>

        <h2 className="mb-6 font-display text-2xl font-medium text-night sm:text-3xl">Pick a drone</h2>
        <ShopGrid products={products} />
        <AccessoryGrid />

        <section id="questions" className="mt-20 scroll-mt-24">
          <h2 className="font-display text-2xl font-medium text-night sm:text-3xl">Questions before you buy</h2>
          <div className="mt-6">
            <Faq items={shopFaqs().map((f) => ({ q: f.q, a: <p><Inline text={f.a} /></p> }))} />
          </div>
        </section>
      </Section>
    </>
  );
}

function Note({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t-2 border-night pt-4">
      <p className="font-semibold text-night">{title}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-night/70">{children}</p>
    </div>
  );
}
