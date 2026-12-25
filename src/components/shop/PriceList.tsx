import Link from "next/link";
import { formatCover, minimumCoverLkr } from "@/lib/drone-cover";
import { hasPlusBatteries, pricedKits, weightOf } from "@/lib/product-answers";
import { formatLkr, lowestPrice, type ShopProduct, type Variant } from "@/lib/shop";

/**
 * Every kit with a listed price in one table, cheapest first, and then the drones on request.
 * Plain server HTML, so the prices are on the page before any script runs.
 */
export function PriceList({ products }: { products: ShopProduct[] }) {
  const rows: { p: ShopProduct; v?: Variant }[] = [
    ...pricedKits(products),
    ...products
      .filter((p) => lowestPrice(p) === undefined)
      .sort((a, b) => b.released - a.released)
      .map((p) => ({ p })),
  ];
  return (
    <>
      <p id="price-list-note" className="mt-4 max-w-3xl text-sm leading-relaxed text-night/70">
        Prices include import duty and all taxes. The insurance column is the minimum cover CAASL lists
        for the weight of the drone. It is not the price of a policy.
      </p>
      <div
        role="region"
        aria-label="DJI drone price list for Sri Lanka"
        aria-describedby="price-list-note"
        tabIndex={0}
        className="mt-4 overflow-x-auto rounded-sm"
      >
        <table className="w-full min-w-[42rem] border-collapse text-left text-base">
          <thead>
            <tr className="border-y-2 border-night">
              {["Drone", "Price", "Kit", "Weight", "Insurance cover"].map((h) => (
                <th key={h} scope="col" className="py-2.5 pr-4 font-semibold text-night">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-night/15 border-b border-night/15 text-night/75">
            {rows.map(({ p, v }) => {
              const w = weightOf(p);
              // Plus batteries put a small drone in the next band, whatever the standard battery does.
              const plus = v !== undefined && hasPlusBatteries(p, v);
              const cover = minimumCoverLkr(plus ? 250 : w);
              return (
                <tr key={v ? `${p.slug}:${v.id}` : p.slug}>
                  <th scope="row" className="py-1 pr-4 font-semibold text-night">
                    <Link href={`/shop/${p.slug}`} className="tap block py-2 text-ocean hover:underline">
                      {p.name}
                    </Link>
                  </th>
                  <td className="num whitespace-nowrap py-3 pr-4 font-semibold text-night">
                    {v?.lkr ? formatLkr(v.lkr) : <span className="font-normal text-night/70">Ask us</span>}
                  </td>
                  <td className="py-3 pr-4">{v?.label ?? (p.discontinued ? "No longer made" : "Standard or combo")}</td>
                  <td className="num whitespace-nowrap py-3 pr-4">{w.toLocaleString("en-US")} g</td>
                  <td className="num py-3 pr-4">
                    {cover ? formatCover(cover) : "Not needed"}
                    {plus && " with the Plus batteries in this kit"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
