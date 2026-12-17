# Dominik Baron

Personal portfolio at [dominikbaron.eu](https://dominikbaron.eu/). The site uses plain HTML, CSS and JavaScript. To preview it locally, run `python -m http.server 8000 --bind 127.0.0.1` in this directory and open [localhost:8000](http://127.0.0.1:8000/).

## Publishing

The [Pages workflow](.github/workflows/pages.yml) publishes the site on every push to `main`. In [this repository's Pages settings](https://github.com/brn-dev/portfolio/settings/pages), use **GitHub Actions** as the source and `dominikbaron.eu` as the custom domain. GitHub manages the domain in those settings and [ignores a repository CNAME file for Actions deployments](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

Relative paths let the site run at [brn-dev.github.io/portfolio/](https://brn-dev.github.io/portfolio/) before the domain is connected. The artist site, Hummingbird Synth and Fractal Explorer stay on their own GitHub Pages URLs.

## Sharing

Use [`?h=swarmbots,msc-thesis`](https://dominikbaron.eu/?h=swarmbots,msc-thesis) to highlight projects in order. Repeated `highlight` parameters also work.

Open [the QR panel](https://dominikbaron.eu/#qr) to share the homepage, an ordered selection of projects or a direct link. For example, `?h=swarmbots,msc-thesis#qr` preselects those projects. The QR code omits `#qr`. Homepage and thesis codes use the canonical URL in `index.html`, even in local previews.

**Download QR code** saves a captioned PNG. The panel loads [qrcode-generator 2.0.4](https://github.com/kazuhikoarase/qrcode-generator) from `assets/vendor/` on demand and generates the image locally.

The z²+c buttons and QR codes follow the first available track on each service in the [artist's Music list](https://brn-dev.github.io/z2-plus-c/#music). The links in `index.html` point to Ponder until the list loads and also work without JavaScript.
