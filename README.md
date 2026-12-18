# Crumb & Cup — Smart Digital Menu and QR Ordering System

A premium café + bakery website prototype built with plain HTML, CSS and JavaScript. It is responsive, app-like, and opens directly from `index.html` or on GitHub Pages.

> **Prototype note:** Cart, preferences, feedback and demo orders are saved in browser `localStorage`. No server, live kitchen connection, real QR table assignment or payment gateway is included. JazzCash, Easypaisa and card choices are simulated only.

## Features
- Ten connected pages: Home, Menu, Product, Customise, Cart, Checkout, Payment, Confirmation, Tracking and About.
- 24 products across six categories with local SVG illustrations.
- Search, category tabs, vegetarian, bestseller and price filters.
- Product details with ingredients, ratings, allergens and dietary tags.
- Customisable coffee and cakes/cupcakes with live price updates.
- Basket quantity editing, removal confirmation, sample 5% tax and totals.
- Validated checkout, dine-in/takeaway, table number and special instructions.
- Demo cash, JazzCash, Easypaisa and card options. No real payment is taken.
- Confirmation, estimated preparation time and auto-progressing demo order tracker.
- Favourites, theme preference, English/Urdu direction toggle and local feedback.
- Accessible labels, skip link, visible keyboard focus and reduced-motion support.

## Technologies
HTML5, CSS3, vanilla JavaScript, guarded `localStorage`, local SVG illustrations. Google Fonts (Playfair Display, Poppins and Noto Nastaliq Urdu) have system fallbacks; internet is needed for the web fonts.

## Project structure
```text
crumb-and-cup/
├── index.html, menu.html, product.html, customize.html, cart.html
├── checkout.html, payment.html, confirmation.html, tracking.html, about.html
├── css/style.css
├── js/main.js, js/menu.js, js/cart.js
├── images/                 # local SVG artwork
├── assets/                 # reserved for optional assets
├── docs/REPORT_HELP.md
└── README.md
```

## How to run
1. Extract the ZIP.
2. Open the `crumb-and-cup` folder.
3. Double-click `index.html` in Chrome, Edge or Firefox.
4. No build step or package installation is needed.
5. Test Menu → Product → Customise → Cart → Checkout → Payment → Confirmation → Tracking.

## Publish on GitHub Pages
1. Create a GitHub repository, for example `crumb-and-cup`.
2. Upload the **contents** of this folder (HTML files and `css`, `js`, `images`, `assets`, `docs` folders) to the repository root.
3. Commit to the `main` branch.
4. Open repository **Settings** → **Pages**.
5. Under Build and deployment, select **Deploy from a branch**.
6. Select branch `main` and folder `/(root)`, then Save.
7. Wait for deployment and open the URL shown in Pages settings.
8. To use a real QR code, generate one pointing to `https://YOUR-USERNAME.github.io/crumb-and-cup/menu.html` and replace `images/menu-qr.svg`. The included QR-style graphic is decorative and is not scannable.

## Replace illustrations with real photos
The product artwork is local SVG so there are no broken remote image links and the project works offline. Add licensed photos to `images/` and update the `image` path for each item in `js/menu.js`. Keep descriptive alt text.

## HCI principles used
- **Consistency:** shared navigation, footer, colours, typography and repeated product-card patterns.
- **Visibility of system status:** cart count, toast feedback, live customisation price, confirmation and order tracking.
- **Feedback:** visible messages after important actions.
- **User control:** edit quantities, remove items, return to menu and customise products.
- **Error prevention:** checkout validation, dine-in table number and confirmation before removal or order placement.
- **Recognition over recall:** categories, filters, prices, ingredients, allergens and visible options.
- **Accessibility:** skip link, semantic landmarks, labels, aria labels, keyboard focus, descriptive alt text, touch-friendly controls and reduced-motion support.
- **Contrast:** dark coffee text on cream and white text on coffee buttons. Re-check contrast if palette values are changed.

## Before vs After

| Traditional printed menu | Crumb & Cup digital menu |
|---|---|
| Customer waits for or shares a printed menu. | Customer opens the menu on their own phone. |
| Products are found by scanning printed pages. | Search, categories and filters help find products. |
| Custom requests are explained verbally. | Options appear in a guided customisation flow. |
| Customer may calculate the bill mentally. | Basket shows subtotal, tax and total. |
| Customer asks staff for order progress. | Demo tracker shows each order stage. |

## Screenshot placeholders
Add screenshots after running the project:
- `docs/screenshots/home.png` — Home page
- `docs/screenshots/menu.png` — Menu and filters
- `docs/screenshots/customize.png` — Customisation
- `docs/screenshots/cart-checkout.png` — Cart and checkout
- `docs/screenshots/tracking.png` — Order tracking

## Editing the menu
All products are stored in one array in `js/menu.js`. Edit product name, category, price, rating, description, ingredients, allergens, tags, bestseller flag and image path there.


## Community features
- `community.html` includes a browser-local recipe sharing wall, recipe likes/saves, photo preview, activity/workshop requests, and idea submissions.
- Food photography is stored locally in `images/*.webp`; no remote image hotlinks are needed for menu product cards.
- Community submissions are demo-only and stored in the visitor's browser using localStorage. They are not uploaded to a shared server or visible to other devices.


## Latest visual refresh
The homepage now has a creative espresso-toned hero, separate cream scrolling sections, category showcases, and stronger visual headings. Menu product image mappings were corrected for pizza, sandwiches, wraps, pasta, breakfast and desserts. Customization includes explicit single/double and combo choices for sandwiches and wraps.
