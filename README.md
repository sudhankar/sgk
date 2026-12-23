# SAD GURU KRIPA COMPUTERS — Website

A responsive, single-page static website built with HTML5, CSS3 and vanilla JavaScript. No framework, backend, database, build step or paid hosting is required.

## Project structure

```text
SAD-GURU-KRIPA-COMPUTERS/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── icons/
│   │   ├── sgk-mark.svg
│   │   ├── favicon-32.png
│   │   └── apple-touch-icon.png
│   └── images/
│       ├── hero-tech.webp
│       ├── cctv-security.webp
│       └── og-image.png
├── favicon.svg
├── robots.txt
└── README.md
```

## Before publishing — update these placeholders

1. **WhatsApp number:** The supplied business WhatsApp number `+91 93367 61769` is already configured in `js/script.js` as `919336761769`.
2. **Shop address:** The current public-facing landmark is `NEAR COLLECTORATE, JAUNPUR`. The complete shop address can be added later when available.
3. **Google Maps:** The contact section includes a lazy-loaded Google Maps embed pointing to Collectorate / District Magistrate Office, Jaunpur as the nearby landmark. It is not represented as the exact shop-door pin; refine it when the complete address is available.
4. **Social preview domain:** In `index.html`, replace `https://YOUR-DOMAIN-HERE/assets/images/og-image.png` in both `og:image` and `twitter:image` with the final absolute URL of `og-image.png`. Social platforms generally require an absolute, publicly accessible image URL.
5. **SEO domain (optional):** Add a canonical URL and a sitemap only after the final domain is known.

All WhatsApp buttons use the configured business number and open a message specific to the selected service. The enquiry form validates the entered details and opens WhatsApp with the customer's name, phone, selected service and optional message pre-filled. The customer must tap **Send** inside WhatsApp; the static website cannot send a message silently or store form data on a server. The home introduction uses a lightweight word-by-word effect and automatically respects `prefers-reduced-motion`.

## Preview locally

Open `index.html` directly in a browser, or run a simple local server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy on GitHub Pages

1. Create a GitHub repository and upload the contents of this folder (the `index.html` file should be at the published root).
2. In the repository, open **Settings → Pages**.
3. Choose the deployment branch/folder and save.
4. Add the published URL to the Open Graph image URLs in `index.html` if using a custom domain or changed asset location.

## Deploy on Cloudflare Pages

1. Create a Pages project and connect the Git repository, or upload this folder using direct upload.
2. Set the build command to empty / none.
3. Set the output directory to `/` (the folder containing `index.html`).
4. Deploy. No environment variables or build process are required.

## Notes

- The website uses lightweight CSS animations and Intersection Observer reveal effects, and respects `prefers-reduced-motion`.
- Navigation, in-page links, WhatsApp enquiries and the contact form are implemented in vanilla JavaScript.
- The service count in the hero reflects the ten service categories listed on this website; it is not a customer or performance statistic.
- The structured data contains only supplied business details. Add verified phone/address information only when available.
- System font stacks are used, so the design does not depend on external font services.
## Footer developer credit

The footer includes a clickable **Sudhankar** credit. When your personal website is ready, open `index.html`, find `data-developer-credit`, and replace its `href="#"` with your full website URL (including `https://`). Until then, clicking it does nothing and shows no message. The visitor-facing credit remains clean; it can be activated later by replacing `href="#"` with the full personal website URL.
