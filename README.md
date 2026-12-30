# Crane & Cottonwood: a trades website sample

Three sample websites for one fictional company in Lincoln, Nebraska: a painter, a roofer and a general contractor. They share one black, gold and silver design. A switch at the top of every page moves between them.

**See it live:** https://ellennamation.github.io/generic-trades-website/

**Nothing here is a real business.** The company, people, prices, projects and reviews are made up. The Google Reviews panel is a mock-up, the phone numbers are reserved fictional ones, and the forms do not send anything.

## What is in it

Every trade has a home page, services, gallery, reviews, about, contact, commercial page, FAQ, price estimator, quote form with photo upload, and a page for each of eight towns.

| Trade | Its own pages |
|---|---|
| Painter | Finish guide |
| Roofer | Storm damage checklist, roof types |
| General contractor | Projects, project timeline, accessible living |

## Run it

Needs Node 24 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
```

| Command | What it does |
|---|---|
| `npm run build` | Builds the static site into `dist/` |
| `npm run preview` | Serves the built site |
| `npm run check` | Type checks the project |
| `npm test` | Tests the price estimator, and every link and image in `dist/` (build first) |

## Change it

| To change | Edit |
|---|---|
| Company name, hours, demo mode | `src/data/site.ts` |
| A trade's text, services, prices, reviews and FAQ | `src/data/trades/<trade>.ts` |
| Towns | `src/data/towns.ts` |
| Photos | `src/assets/photos/` and `src/data/photos.ts` |
| Colors and type | `src/styles/global.css` |
| Logo | `src/components/Crane.astro` and `src/components/Logo.astro` |

**To add a trade**, copy a file in `src/data/trades/`, add its id to `TradeId` in `src/data/types.ts`, and list it in `src/data/trades/index.ts`. The shared pages are built from that file. Pages only one trade needs go in `src/pages/<trade>/`.

## Use it for a real business

1. Replace all sample content: text, prices, reviews, people, photos, phone numbers and email addresses.
2. In `src/data/site.ts`, set `formEndpoint` to a URL that accepts a form POST with file uploads.
3. In the same file, set `demo` to `false`. This turns on form sending, lets search engines index the site and removes the sample labels.
4. Remove the trade switch (`src/components/Switcher.astro`) and replace the chooser page (`src/pages/index.astro`). They only make sense for this sample.
5. Send yourself a test quote with a photo attached.

## Host it

`dist/` is plain static files, so any static host works. Set these when you build:

- `SITE_URL`: the full address, such as `https://example.com`
- `BASE_PATH`: only if the site lives in a sub-folder, such as `/generic-trades-website` on GitHub Pages

Every push to `main` checks, builds and publishes this sample to GitHub Pages (`.github/workflows/deploy.yml`).

## Photos

All photos are from Unsplash. See [PHOTO_CREDITS.md](PHOTO_CREDITS.md).
