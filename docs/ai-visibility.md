# Text view for AI assistants

People get the normal pages. AI assistants and any other reader can also get the same facts as
plain Markdown, without the layout. Both come from the same data, so they cannot disagree.

## What is live after this change

| Address | Answer |
| --- | --- |
| `/agent` | Markdown: key facts, services, booking, prices, home questions, and a list of every text view |
| `/agent/services`, `/agent/services/<slug>` | Markdown of the services page and each service page |
| `/agent/contact`, `/agent/shop`, `/agent/shop/<slug>` | Markdown of contact, the shop and each drone page |
| `/agent/blog/<slug>` | Markdown of each guide |
| Any other `/agent/...` | 404 |

Every text view:

* is built at deploy time, like the pages (84 files today);
* sends `Content-Type: text/markdown; charset=utf-8`;
* sends `Link: <page>; rel="canonical"`, so search engines index and show the normal page;
* sends an `ETag` made from the Markdown, so it never matches the page's own ETag;
* starts with a line naming the normal page and asking to quote and link that page.

Each supported page links to its text view with `<link rel="alternate" type="text/markdown">`.
The sitemap lists only the normal pages. robots.txt is unchanged.

## Where the words come from

| What | File |
| --- | --- |
| Key facts, shop and contact notes, home questions, reply time | `src/lib/business-facts.ts` |
| Services, booking steps, price factors | `src/lib/services.ts` |
| Guides | `src/content/blog` through `src/lib/blog.ts` |
| Drones and rupee prices | `src/lib/shop.ts` |
| Contact details, drones we fly, portfolio photos | admin settings in the store |
| Markdown layout | `src/lib/agent-view.ts` |

To change a fact, change it in one of these files. The page and the text view change together on
the next deploy. Each key fact in `business-facts.ts` records its source, the day it was checked and
what should make someone check it again. `OWNER_TO_CONFIRM` lists claims that wait for the owner
and are kept out of the key facts.

`tests/agent-view.test.mjs` checks that every text view carries the page's headings, questions,
prices and payment terms, that no dollar price or stock claim appears, and that the list of pages
with a text view matches the sitemap.

## Optional: the same address answers in Markdown

`src/proxy.ts` can also answer a normal page address with Markdown when the client asks for it in
the `Accept` header. It is **off** in production. The rules (`src/lib/negotiate.ts`):

1. `/agent/...` answers anyone. No header needed.
2. At a page address, Markdown only when the client rates `text/markdown` above `text/html`.
   Equal ratings, no header, or anything unclear get the normal page. If the client refuses both,
   the answer is 406.
3. Nothing is decided by the User-Agent. A bot name can be copied by anyone.

Never negotiated: the cart, the admin area, the API, files, addresses with a query, and the app's
own page loads (requests with an `RSC` header).

The negotiated Markdown is sent with `Cache-Control: private, no-store` and `Vary: Accept`.

### Before turning it on

The Cloudflare rule "Cache HTML pages" caches pages by address only. If it ever stored a Markdown
answer, browsers would get Markdown. Next also replaces any `Vary` header the proxy sets on HTML
pages, so the HTML copy cannot say `Vary: Accept` by itself. So, in this order:

1. Cloudflare, Caching, Cache Rules, "Cache HTML pages": add a Vary setting for the `Accept` header
   with the action **passthrough** (not normalize, which drops the q values that rule 2 needs).
   Available on the free plan.
2. nginx, in the server block for this site, for the supported paths:
   `add_header Vary "Accept" always;`
3. Set `AGENT_NEGOTIATION=on` in the app's environment and restart it.
4. Run the checks below against the live site with a cache buster, then without one, in both
   orders (Markdown first, then a browser request, and the other way round).

```
curl -sI -H "Accept: text/markdown" https://dronevideography.lk/contact            # text/markdown
curl -sI https://dronevideography.lk/contact                                       # text/html
curl -sI -H "Accept: text/markdown;q=0, */*;q=1" https://dronevideography.lk/contact  # text/html
curl -sI -H "Accept: text/html;q=0, text/markdown;q=0" https://dronevideography.lk/contact  # 406
```

## Rollback

* Negotiation only: remove `AGENT_NEGOTIATION` (or set it to anything but `on`) and restart. Page
  addresses go back to HTML for everyone at once. `/agent` keeps working.
* Everything: revert the pull request and deploy. `/agent` then returns 404, the alternate links
  disappear, and the pages show the same text as before (the shared facts were moved, not changed,
  apart from the "Buying a drone?" box on the contact page and the price list on service pages).
* Cloudflare keeps cached copies for up to 2 hours. Purge `/agent*` if a removed text view must go
  sooner.
