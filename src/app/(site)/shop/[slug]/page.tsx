import Link from "next/link";
import { notFound } from "next/navigation";
import { Section } from "@/components/ui/Section";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ProductVisual } from "@/components/shop/ProductVisual";
import { PhotoCredit } from "@/components/shop/PhotoCredit";
import { VariantPicker } from "@/components/shop/VariantPicker";
import { Faq } from "@/components/ui/Faq";
import { Inline } from "@/components/blog/Inline";
import { priceAnswer, productFaqs } from "@/lib/product-answers";
import { formatLkr, getProduct, getProducts, lowestPrice, SERIES, windLabel } from "@/lib/shop";
import { site } from "@/lib/site";
import { fitDescription, pageMetadata, JsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { RULES_PATH } from "@/lib/drone-rules";
import { COMPARE_PATH, comparePath, getCompareDrone, popularWith, similarTo, type CompareDrone } from "@/lib/compare";

export function generateStaticParams() {
  return getProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return pageMetadata({ title: "Drone not found", path: `/shop/${slug}` });
  const from = lowestPrice(p);
  const several = (p.variants ?? []).filter((v) => typeof v.lkr === "number").length > 1;
  return pageMetadata({
    title: `${p.name} Price in Sri Lanka`,
    description: fitDescription([
      from
        ? `${p.name} price in Sri Lanka: ${several ? "from " : ""}${formatLkr(from)} with duty and taxes.`
        : `${p.name} price in Sri Lanka. Ask us for today's price.`,
      p.headline,
      "See the kit, wind handling and common problems before you buy.",
      `Wind resistance ${windLabel(p)}.`,
    ]),
    path: `/shop/${p.slug}`,
    textView: true,
    ...(p.image ? { image: p.image } : {}),
  });
}

export default async function ShopProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  // Google treats Product markup without an offer, review or rating as invalid, and we
  // never invent those. So only models with a confirmed rupee price get Product markup.
  const price = lowestPrice(p);
  const productJsonLd = price
    ? {
        "@context": "https://schema.org",
        "@type": "Product",
        name: p.name,
        description: p.purpose,
        brand: { "@type": "Brand", name: "DJI" },
        ...(p.image ? { image: `${site.url}${p.image}` } : {}),
        offers: {
          "@type": "Offer",
          url: `${site.url}/shop/${p.slug}`,
          priceCurrency: "LKR",
          price,
          // No stock claim: the page says we confirm stock after the order.
          ...(p.inStock ? {} : { availability: "https://schema.org/OutOfStock" }),
          itemCondition: "https://schema.org/NewCondition",
        },
      }
    : null;
  const related = getProducts().filter((o) => o.series === p.series && o.slug !== p.slug);
  // Comparisons for this drone: the popular ones first, then the closest drones.
  const compared = getCompareDrone(p.slug);
  const compareLinks = compared
    ? [
        ...popularWith(p.slug).map(([x, y]) => getCompareDrone(x === p.slug ? y : x)),
        ...similarTo(compared, [], 4),
      ]
        .filter((o, i, all): o is CompareDrone => Boolean(o) && all.findIndex((q) => q?.slug === o?.slug) === i)
        .slice(0, 4)
    : [];
  const seriesLabel = SERIES.find((s) => s.key === p.series)?.label ?? p.series;

  return (
    <>
      {productJsonLd && <JsonLd data={productJsonLd} />}
      <div className="bg-night pb-8 pt-28">
        <Section>
          <Breadcrumbs
            items={[
              { name: "Shop", path: "/shop" },
              { name: p.name, path: `/shop/${p.slug}` },
            ]}
          />
        </Section>
      </div>

      <Section className="py-12">
        {/* On a phone the name, price and kits come right after the photo, and the specs follow. */}
        <div className="grid gap-x-10 gap-y-6 lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <ProductVisual product={p} priority sizes="(max-width: 1024px) 100vw, 576px" />
            </div>
            <PhotoCredit slug={p.slug} className="mt-2" />
          </div>

          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <p className="text-sm font-semibold text-ocean">
              {SERIES.find((s) => s.key === p.series)?.label}, {p.released}
              {p.discontinued && ", no longer made"}
            </p>
            <h1 className="mt-2 font-display text-4xl font-medium text-night text-balance sm:text-5xl">
              {p.name} price in Sri Lanka
            </h1>
            <p className="mt-3 text-lg text-night/70">{p.headline}</p>

            <VariantPicker product={p} />

            <Block icon="mountain" title="What it is good for">
              <p>{p.purpose}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.bestFor.map((tag) => (
                  <span key={tag} className="rounded bg-sand px-2.5 py-1 text-sm font-medium text-night/75">
                    {tag}
                  </span>
                ))}
              </div>
            </Block>

            <Block icon="wind" title="How it handles wind">
              <p className="font-semibold text-night">{windLabel(p)}</p>
              <p className="mt-1">{p.wind.note}</p>
            </Block>
          </div>

          <dl className="h-fit divide-y divide-night/15 border-y border-night/15 lg:col-start-1 lg:row-start-2">
            {p.specs.map((s) => (
              <div key={s.label} className="flex items-baseline justify-between gap-6 py-3 text-sm">
                <dt className="shrink-0 text-night/65">{s.label}</dt>
                <dd className="num text-right text-night/85">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <section className="mt-12 max-w-3xl">
          <h2 className="font-display text-2xl font-medium text-night sm:text-3xl">
            How much is the {p.name} in Sri Lanka?
          </h2>
          <div className="mt-4 space-y-3 text-lg leading-relaxed text-night/80">
            {priceAnswer(p).map((text) => (
              <p key={text}>
                <Inline text={text} />
              </p>
            ))}
          </div>
        </section>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <ListCard icon="check" tone="good" title={`Why buy the ${p.name}`} items={p.benefits} />
          <ListCard icon="shield" tone="warn" title="Common problems" items={p.issues} />
        </div>

        <div className="mt-6 rounded-3xl border border-night/10 bg-white p-6">
          <h2 className="font-display text-xl font-semibold text-night">Good to know</h2>
          <ul className="mt-3 space-y-2 text-night/70">
            {p.goodToKnow.map((t) => (
              <li key={t} className="flex gap-2">
                <span className="text-sunset">•</span>
                {t}
              </li>
            ))}
            <li className="flex gap-2">
              <span className="text-sunset">•</span>
              <span>
                Register your drone with the Civil Aviation Authority of Sri Lanka (CAASL) before flying.{" "}
                <Link href={RULES_PATH} className="font-semibold text-ocean hover:underline">
                  Read the Sri Lanka drone rules
                </Link>
                .
              </span>
            </li>
          </ul>
        </div>

        <section className="mt-14">
          <h2 className="font-display text-2xl font-medium text-night sm:text-3xl">Before you fly it here</h2>
          <div className="mt-5">
            <Faq items={productFaqs(p).map((f) => ({ q: f.q, a: <p><Inline text={f.a} /></p> }))} />
          </div>
        </section>

        {compared && (
          <div className="mt-14 rounded-3xl border border-night/10 bg-white p-6">
            <h2 className="font-display text-xl font-semibold text-night">Compare the {p.name}</h2>
            <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
              {compareLinks.map((o) => (
                <li key={o.slug} className="border-b border-night/10">
                  <Link href={comparePath(compared.slug, o.slug)} className="tap block py-2.5 text-night/80 hover:text-ocean">
                    {compared.short} vs {o.short}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-night/65">
              Every spec side by side, with scores for camera, video, flight, safety and travel.{" "}
              <Link href={COMPARE_PATH} className="font-semibold text-ocean hover:underline">
                Compare it with any DJI drone
              </Link>
              .
            </p>
          </div>
        )}

        {related.length > 0 && (
          <div className="mt-6 rounded-3xl border border-night/10 bg-white p-6">
            <h2 className="font-display text-xl font-semibold text-night">Other {seriesLabel} drones</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={`/shop/${o.slug}`}
                    className="block h-full rounded-2xl border border-night/10 p-4 transition hover:border-ocean/40"
                  >
                    <span className="font-semibold text-night">{o.name}</span>
                    <span className="mt-1 block text-sm text-night/65">{o.headline}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-night/65">
              Not sure which one fits your trip?{" "}
              <Link href="/shop" className="font-semibold text-ocean hover:underline">
                See the full DJI drone price list
              </Link>
              .
            </p>
          </div>
        )}
      </Section>
    </>
  );
}

function Block({ icon, title, children }: { icon: IconName; title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6">
      <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-night">
        <span className="grid h-8 w-7 place-items-center text-ocean">
          <Icon name={icon} size={18} />
        </span>
        {title}
      </h2>
      <div className="mt-2 text-night/70">{children}</div>
    </section>
  );
}

function ListCard({
  icon,
  tone,
  title,
  items,
}: {
  icon: IconName;
  tone: "good" | "warn";
  title: string;
  items: string[];
}) {
  const badge = tone === "good" ? "text-teal" : "text-coral";
  return (
    <div className="rounded-3xl border border-night/10 bg-white p-6">
      <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-night">
        <span className={`grid h-8 w-7 place-items-center ${badge}`}>
          <Icon name={icon} size={18} />
        </span>
        {title}
      </h2>
      <ul className="mt-4 space-y-2.5 text-night/75">
        {items.map((t) => (
          <li key={t} className="flex gap-2">
            <span className={tone === "good" ? "text-teal" : "text-coral"}>•</span>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
