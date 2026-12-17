# Dominik Baron

Personal portfolio at [dominikbaron.eu](https://dominikbaron.eu/). The site uses plain HTML, CSS and JavaScript. To preview it locally, run `python -m http.server 8000 --bind 127.0.0.1` in this directory and open [localhost:8000](http://127.0.0.1:8000/).

## Publishing

The [Pages workflow](.github/workflows/pages.yml) publishes the site on every push to `main`. In [this repository's Pages settings](https://github.com/brn-dev/portfolio/settings/pages), use **GitHub Actions** as the source and `dominikbaron.eu` as the custom domain. GitHub manages the domain in those settings and [ignores a repository CNAME file for Actions deployments](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

The [original portfolio URL](https://brn-dev.github.io/portfolio/) redirects to [dominikbaron.eu](https://dominikbaron.eu/). The artist site has its own domain at [z2c.at](https://z2c.at/). Hummingbird Synth and Fractal Explorer use their own GitHub Pages URLs.

## Search and link previews

When adding or changing projects, review both `meta[name="description"]` and `meta[property="og:description"]` in `index.html` before publishing. Keep the summaries focused on research and music. Leave Hummingbird Synth and Fractal Explorer out of both descriptions.

The [sitemap](https://dominikbaron.eu/sitemap.xml) lists the homepage and the public thesis PDF. Keep highlight parameters and section links out of the sitemap. They all share the homepage’s canonical URL.

The profile and thesis metadata live in the JSON-LD block in `index.html`. The 1200 × 630 link preview uses [the portfolio artwork](assets/social.png).

## Sharing

Use [`?h=swarmbots,msc-thesis`](https://dominikbaron.eu/?h=swarmbots,msc-thesis) to highlight projects in order. Repeated `highlight` parameters also work.

Open [the QR panel](https://dominikbaron.eu/#qr) to share the homepage, an ordered selection of projects or a direct link. For example, `?h=swarmbots,msc-thesis#qr` preselects those projects. The QR code omits `#qr`. Homepage and thesis codes use the canonical URL in `index.html`, even in local previews.

**Download QR code** saves a captioned PNG. The panel loads [qrcode-generator 2.0.4](https://github.com/kazuhikoarase/qrcode-generator) from `assets/vendor/` on demand and generates the image locally.

The z²+c buttons and QR codes follow the first available track on each service in the [artist's Music list](https://z2c.at/#music). The portfolio loads that list from the z²+c project link in `index.html`. The links to Ponder work while the list loads and when JavaScript is disabled.
