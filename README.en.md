# NaturaGlow · Landing page template for cosmetics stores

> Spanish version: [README.md](README.md)

Static landing page built with vanilla HTML, CSS and JavaScript (no frameworks, no build step), designed to be sold as a template to natural cosmetics stores. It includes a catalog with category filters, a persistent shopping cart, WhatsApp ordering, a validated subscription form, editable example legal pages, centralized configuration in a single file, and scroll-driven animations and effects.

Repository: <https://github.com/websalwaysdone-art/NaturaGlow>

## Project structure

```
.
├── index.html          Main page
├── privacidad.html     Privacy Policy (editable example text)
├── terminos.html       Terms and Conditions (editable example text)
├── config.js           The ONLY store configuration file
├── script.js           Logic: rendering, cart, WhatsApp, menu, etc.
├── index.css           Styles and color variables
├── images/
│   ├── hero.webp       Hero background
│   ├── avatar.svg      Generic testimonial avatar
│   └── *.webp          Optimized product photos
├── README.md           Documentation in Spanish
└── README.en.md        This file (English)
```

## Installation and local use

No dependencies to install and nothing to compile.

- **Quick option:** double-click `index.html` to open it in your browser. Everything works directly from the file system, including the cart and the legal pages.
- **Recommended option (local server):**

  ```bash
  # With Python 3
  python -m http.server 8080

  # Or with Node.js
  npx serve .
  ```

  Then open `http://localhost:8080`.

> The fonts (Playfair Display and Inter) are loaded from Google Fonts, so the first visit requires an internet connection. If you want it to work offline, download the fonts and link them locally.

## How to edit the configuration (`config.js`)

Everything customizable lives in `config.js`, inside `window.NATURAGLOW_CONFIG`. Save your changes and reload the page; there is nothing to build. Texts are inserted with `textContent`, so HTML inside them is not interpreted.

| Key | What it controls |
| --- | --- |
| `brand` | Brand name, footer description and logo (`logo.image` or `logo.initial`). |
| `theme` | Website colors (applied as CSS variables). |
| `currency` | Currency and regional formatting (`code` ISO 4217 and `locale`). |
| `contact` | Email, phone and address. |
| `whatsapp` | Number (digits only, international format), order message texts and contact message. |
| `social` | Social links (`label`, `icon`, `url`). Icons: `instagram`, `facebook`, `twitter`. |
| `images` | Hero background and testimonial avatar. |
| `hero` | Hero top badge and featured stats. |
| `stats` | Stats shown in the testimonials section. |
| `benefits` | Benefit and certification cards. |
| `shippingFeatures` | Shipping, gift and warranty items in the contact section. |
| `categories` | Product categories (`id` and `label`). |
| `products` | Catalog: `id`, `name`, `category`, `price`, `image`, `alt`. |
| `testimonials` | Testimonials: `name`, `role`, `product`, `rating` (1-5), `quote`. |
| `demoNotice` | Visible notice about example content. |

### Example content

Testimonials, stats, certifications, shipping terms, warranty, contact details, social links, WhatsApp number and products included are **example content**. They are marked with comments inside `config.js` and with a single discreet notice in the footer.

Once you have replaced all data with your store's real information, turn the notice off:

```js
demoNotice: {
    enabled: false,
    text: "..."
}
```

The `privacidad.html` and `terminos.html` pages contain example text that can be edited directly in each file. They are not legal advice: replace them with texts reviewed for your business.

### Logo

- Without an image: leave `brand.logo.image` empty (`""`) and change `brand.logo.initial` (the letter inside the circle).
- With an image: place your logo in `images/` and set the path, for example `"images/logo.svg"`.

### Changing a product

Add, edit or remove objects in `products`. Each product needs a unique `id`, a `category` that exists in `categories`, a numeric `price` (without a currency symbol), a local image path and a descriptive alternative text (`alt`). The order of `categories` defines the tabs and the footer links.

## Cart and WhatsApp ordering

- The cart button (bag icon in the top bar) opens a side drawer.
- It lets visitors add products, change quantities with the `−` / `+` buttons or by typing a quantity, remove products, empty the cart and see the total.
- The cart is stored in the browser's `localStorage` under the key `naturaglow_cart_v1`, so it survives a reload. If storage is unavailable, it works in memory only.
- The **Pedir por WhatsApp** ("Order via WhatsApp") button opens `wa.me` with the products, quantities, subtotals and total already written out; the message is encoded with `encodeURIComponent`. If the cart is empty, a notice is shown.
- Set `whatsapp.number` to the real number in international format without `+`, spaces or hyphens (for example `34600123456`). If left empty, a notice is shown when someone tries to order.

## Subscription form

The form **validates the email in the browser**, but **does not send or store any data**: when a valid email is submitted, it shows a message explaining that the service is not connected yet. No saving is simulated.

To connect it to a real service, edit the `setupNewsletter()` handler in `script.js` (the `form.addEventListener('submit', ...)` block) and replace the final message with the real submission. Some options:

- **Netlify Forms:** add `name="suscripcion" method="POST" data-netlify="true"` to the `<form>` in `index.html`, a hidden field `<input type="hidden" name="form-name" value="suscripcion">`, and remove `novalidate` if you do not need the custom validation. Then, in `script.js`, submit the form with `fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() })` and show the success or error message based on the response. This only works on sites deployed to Netlify.
- **Formspree or another service with an endpoint:** create a form in the service, copy the endpoint and submit it like this inside the `submit` handler:

  ```js
  const response = await fetch('https://formspree.io/f/YOUR_ID', {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
  });
  setStatus(response.ok ? 'Thank you! You are subscribed.' : 'The subscription could not be completed. Please try again.', !response.ok);
  if (response.ok) form.reset();
  ```

- **Mailchimp or another CRM:** check its documentation for embedded forms or API and send the data from the same handler.

Remember to update the Privacy Policy text if you start collecting email addresses.

## Images and licenses

All images are stored locally inside `images/`, optimized as WebP (except the SVG avatar). Customer photos were replaced with a generic SVG avatar (`images/avatar.svg`), with no photos of real people. The alternative text for each image is defined in `config.js` (`products[].alt` and `images.heroAlt`); the avatar is decorative and uses `alt=""`.

| File | Source | License / usage |
| --- | --- | --- |
| `images/hero.webp` | `fondo.jpg` supplied by the client from their Downloads folder and converted to WebP (1920 px wide). | **License not verified.** Included as client-provided material. Confirm you have the right to use it, or replace it with your own image or a freely licensed one. |
| `images/avatar.svg` | Created for this template. | Free to use within the template; no additional restrictions. |
| `images/serum_rosa.webp`, `crema_calendula.webp`, `limpiador_manzanilla.webp`, `mascarilla_arcilla.webp`, `serum_ojos.webp`, `crema_nocturna.webp`, `aceite_limpiador.webp`, `mascarilla_colageno.webp` | Product images supplied by the client from their Downloads folder (one per product, with the product name as the file name) and optimized to WebP. | **License not verified.** Confirm their origin and permissions, or replace them with your own photos before commercializing the template. |

Recommendation: use your own photos or images from stock libraries with an explicit license (for example Unsplash, Pexels or Pixabay, checking their terms) and keep a copy of each image's license.

## Deploying to Netlify

This is a static site with no build command.

1. Create a [Netlify](https://www.netlify.com/) account and sign in.
2. **Drag-and-drop option:** go to *Sites* → *Add new site* → *Deploy manually* and drag the project folder (the one containing `index.html`). Netlify will publish it instantly.
3. **Git option:** push the project to a repository (GitHub, GitLab or Bitbucket), select *Add new site* → *Import an existing project* and choose the repository. Leave **Build command** empty and set **Publish directory** to `.` (or `./`).
4. Once the site is live, add your custom domain under *Domain management* if needed.
5. Check the public URL: navigation, image loading, cart, WhatsApp link and legal pages.

> The subscription form will only store data if you connect it to a service (see above). WhatsApp ordering does not need a backend.

## Animations and effects

All animations are built with native CSS and JavaScript (no libraries):

- **Hero:** slow, continuous background zoom, staggered text entrance and twinkling badge icon.
- **Scroll:** progress bar under the navigation bar, navigation shadow when scrolling down, active menu link based on the visible section, and a smooth fade-up reveal for headings, products, benefits, testimonials, stats, CTA, newsletter and footer.
- **Counters:** the stats (`stats` and `hero.stats`) count from 0 to their value when they enter the screen, preserving prefixes and suffixes such as `%`, `k+` or decimals.
- **Micro-interactions:** card and button lift, icon scaling, footer link slide, cart counter animation when adding a product, and slide-in entrance for the cart drawer.
- **"Back to top" button:** appears after scrolling down and returns to the top with smooth scrolling, moving focus back to the logo.
- **Accessibility:** if the user has `prefers-reduced-motion` enabled, animations and transitions are disabled and all content is shown immediately.

## Accessibility and responsive notes

- Layout tested at 360 px, 768 px and 1280 px.
- "Skip to main content" link, visible focus on every control, mobile menu with `aria-expanded`, `Escape` and outside-click to close.
- The cart panel is a modal dialog with trapped focus, `Escape` to close and focus returning to the cart button.
- Colors tuned for AA contrast and support for `prefers-reduced-motion`.
- Cart, subscription and notification messages use `aria-live` regions.

## Recommended manual checks

1. Open `index.html` directly and check that products, images and styles are displayed.
2. Test the cart: add items, change quantities, remove them, empty it and reload the page (it should be preserved).
3. Click **Pedir por WhatsApp** ("Order via WhatsApp") with products in the cart and with an empty cart.
4. Submit the subscription form with an empty, invalid and valid email.
5. Navigate with the keyboard (Tab, Shift+Tab, Enter, Escape) through the mobile menu and the cart.
6. Review the site at 360, 768 and 1280 px and check there is no horizontal scrolling.
7. Open `privacidad.html` and `terminos.html` and verify the back link works.
8. Change a color, a product and the brand name in `config.js`, reload and check they are reflected.
9. Disable `demoNotice.enabled` and verify the notice disappears.
