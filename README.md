# xlentsheets.co.uk

A plain static website: HTML, one CSS file, self-hosted fonts and the free template downloads. No build step, no framework, no cookies.

## What's here

| Path | What it is |
| --- | --- |
| `index.html` | Home page: hero, free downloads, how it works, Etsy link, FAQ |
| `privacy.html` | Privacy page (served at `/privacy`) |
| `404.html` | "Page not found" page |
| `assets/style.css` | All the styling |
| `assets/fonts/` | Space Grotesk (SIL Open Font Licence), served from your own site |
| `assets/logo.svg`, `favicon.svg`, `apple-touch-icon.png`, `favicon-32.png` | Logo and icons |
| `og-image.png` | Image shown when the site is shared on social media |
| `downloads/` | The three free .xlsx templates |
| `_headers` | Cloudflare Pages security headers; makes downloads save as files |
| `robots.txt`, `sitemap.xml` | For search engines |

## Deploy to Cloudflare Pages

1. Create a new GitHub repository (for example `xlentsheets-site`) and upload everything in this folder to it, keeping the folders as they are. On github.com: **Add file › Upload files**, then drag the contents of this folder in.
2. In the Cloudflare dashboard go to **Workers & Pages › Create › Pages › Connect to Git** and pick the repository.
3. Build settings: Framework preset **None**, build command **empty**, build output directory **/** (the repository root). Save and deploy.
4. In the Pages project open **Custom domains** and add `xlentsheets.co.uk`, then `www.xlentsheets.co.uk`. Because your nameservers are already on Cloudflare, it sets up the DNS records for you.
5. Point the other domains at the main one with a redirect: in the Cloudflare dashboard for **xlentsheets.com**, go to **Rules › Redirect Rules** and create a rule that sends every request to `https://xlentsheets.co.uk` with a 301 status. Do the same for `www.xlentsheets.co.uk` if you want a single address.

Every time you change a file on GitHub, Cloudflare redeploys the site automatically within a minute or two.

## Before going live

- Replace `[YOUR NAME]` in `privacy.html`.
- Set up `hello@xlentsheets.co.uk`: in Cloudflare, **Email › Email Routing** forwards it free to your normal inbox.
- Check the Etsy link (`https://www.etsy.com/shop/XLentSheets`) opens your shop.

## Updating things

- **New tax year:** update the rates in the mileage log and the trading allowance in the tracker, replace the files in `downloads/`, and change the "2026/27" wording in `index.html`.
- **Adding a free template:** put the file in `downloads/` and copy one of the `<article class="card">` blocks in `index.html`.
- **Adding analytics later:** Cloudflare Web Analytics is cookie-free. Update `privacy.html` if you add it.
