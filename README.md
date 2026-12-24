# Desk & Paw — Static Amazon Affiliate Review Site

A fast, zero-build, pure HTML5/CSS3/Vanilla JavaScript editorial buying-guide website designed for **US Amazon Associates** review readiness in two niches: **Tech & Gadgets** and **Pet Gear**.

No frameworks, no npm build step, no external product image URLs, and no backend server required—ready to deploy directly to **GitHub Pages**.

## Features

- **Data/Layout Separation**: Homepage ([`index.html`](index.html)) dynamically fetches [`data/articles.json`](data/articles.json) to render the featured showcase, category filter buttons (`All Reviews`, `Tech & Gadgets`, `Pet Gear`), and instant keyword search.
- **10 In-Depth English Reviews**: 5 Tech & Gadgets buying guides and 5 Pet Gear buying guides inside [`posts/`](posts/), each with an FTC/Amazon disclosure banner, buying guide, responsive spec comparison table, 3–4 product reviews with Pros/Cons/Best For, and prominent `Check Latest Price on Amazon` buttons.
- **Compliance Built In**:
  - Zero external Amazon product images (pure CSS gradients + crisp inline SVG vector art).
  - Price tiers (`$ Budget`, `$$ Mid-Range`, `$$$ Premium`) instead of hardcoded dollar figures.
  - Mandatory Amazon disclosure sentence at the top of every article and in every page footer: *"As an Amazon Associate I earn from qualifying purchases."*
  - Dedicated [`about.html`](about.html), [`privacy.html`](privacy.html), and [`disclaimer.html`](disclaimer.html) pages linked sitewide.
- **Search-Engine Ready**: [`sitemap.xml`](sitemap.xml) lists the homepage, static pages, and all 10 reviews for Google Search Console submission; [`robots.txt`](robots.txt) allows crawling and points to the sitemap.
- **Multi-Agent Ready**: Complete authoring standards and handoff instructions live in [`AGENT_GUIDE.md`](AGENT_GUIDE.md).

## Project Structure

```text
.
├── index.html                  # Magazine-style homepage (loads data/articles.json)
├── about.html                  # Editorial methodology & transparency page
├── privacy.html                # Privacy policy (FTC, cookies, future AdSense)
├── disclaimer.html             # Affiliate & FTC disclaimer
├── css/
│   └── style.css               # Unified design system & responsive styles
├── js/
│   ├── main.js                 # Homepage JSON loader, filtering, search, SVG art
│   └── post.js                 # Article reading progress bar & mobile nav
├── data/
│   └── articles.json           # Central metadata index for all reviews
├── posts/                      # 10 full-length product review articles
├── sitemap.xml                 # Search engine sitemap (homepage, static pages, all reviews)
├── robots.txt                  # Crawler directives pointing to sitemap.xml
├── AGENT_GUIDE.md              # Strict handoff rules for future AI Agents
└── README.md                   # Setup, tag replacement, and deployment guide
```

## Replacing Your Amazon Associates Tag

All product CTA links currently use the placeholder tag `01zheming20-20`:

```text
https://www.amazon.com/s?k=<keywords>&tag=01zheming20-20
```

Once approved by Amazon Associates, replace `01zheming20-20` with your actual tracking ID (e.g., `yourstore-20`) across `posts/`:

```bash
grep -rl "01zheming20-20" posts/ | xargs sed -i 's/01zheming20-20/yourstore-20/g'
```

Contact emails in `about.html` and `privacy.html` are configured to `add03141@gmail.com` — update them anytime if you move to a custom domain inbox.

## Local Preview

Because `index.html` loads `data/articles.json` via `fetch()`, preview the site through any local HTTP server (opening `index.html` directly via `file://` may be blocked by browser CORS policies):

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploying to GitHub Pages

1. Push this repository to GitHub (default branch `main`).
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, pick `main` and `/ (root)`, then save.
4. All asset and article paths are relative, so the site works seamlessly on both `https://<user>.github.io/<repo>/` and custom domains.
5. In Google Search Console, add the site as a **URL-prefix** property (`https://add03141-spec.github.io/desk-and-paw-reviews/`), verify ownership, then submit `sitemap.xml` under **Sitemaps**.

## Adding New Articles (For Humans & AI Agents)

Read [`AGENT_GUIDE.md`](AGENT_GUIDE.md) before adding or editing posts to preserve design consistency, JSON schema validity, and Amazon Associates compliance.
