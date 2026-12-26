# Samridhhi Foods storefront

A first, mobile-responsive storefront concept for the New Year 2027 season. The design uses saffron, maroon and warm ivory with locally bundled concept photography.

## Run locally

Install Node.js 20 or newer, then run

```sh
npm start
```

Open http://127.0.0.1:3000. No dependencies or API keys are required. Set `PORT` to change the port. Run `npm test` for the campaign selection tests.

## What to try

- Browse the rotating New Year, Sankranti and pantry banners. Use the arrows, dots or pause button.
- Browse category tiles or search for products.
- Open Filters for stock availability, offers, pack size, price and category.
- Sort products and add available products to the sample basket.
- Open Campaign studio to edit slide text, image, collection and optional date range. Changes are stored in this browser only. On reload, the first matching dated campaign is selected, or the first slide if none matches.

## Scope

Products, prices, stock and discounts are illustrative. The preview has no payment, real inventory, customer accounts or production CMS. Campaign scheduling is evaluated on page load using the visitor's local date. Connect a server-side campaign service and authoritative inventory and pricing before deployment. Replace concept imagery with approved product photography and verify promotional terms before launch.

## Structure

- `index.html` — storefront shell
- `style.css` — responsive styling
- `main.js` — navigation, filters, basket and campaign editor
- `campaigns.js` — campaign defaults and date selection
- `assets.js` — bundled concept photography as data URLs
- `server.js` — local preview server
- `campaigns.test.js` — campaign selection tests

The initial GitHub upload uses a flat file layout for convenient browser-based upload.
