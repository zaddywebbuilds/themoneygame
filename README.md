# THE MONEY GAME

Long-form registration page for **THE MONEY GAME** by Dan Arubasa (Learn. Lead. Earn.).

Live at https://zaddywebbuilds.github.io/themoneygame/ (GitHub Pages).

Built with Vite, React and TypeScript. The page is prerendered to static HTML at build time, so the full copy is in the HTML for search engines and loads before any JavaScript runs.

## Run it

```bash
npm install
npm run dev       # local preview with hot reload
npm run build     # type-check, build and prerender into dist/
npm run preview   # serve the built dist/ folder at /themoneygame/
```

## Publish on GitHub Pages

Every push to `main` runs `.github/workflows/deploy-pages.yml`, which builds the site and publishes `dist/` to GitHub Pages.

One-time setting: in the repository, open **Settings > Pages**, and under **Build and deployment** set **Source** to **GitHub Actions**. With "Deploy from a branch" selected, Pages serves the unbuilt source files and the page shows blank.

The site's path is `/themoneygame/`, set in `vite.config.ts`. If the repository is renamed, the workflow passes the new name automatically.

## Change settings in one place

Everything that changes between launch stages lives in `src/data/siteConfig.ts`:

- `paymentUrl`: the registration or payment link. While it is empty, every registration button opens an offer summary that says registration is not open yet. No payment is simulated.
- `supportEmail`, `whatsappNumber`: shown in the footer once filled in.
- `canonicalUrl`: the live address. Once set, the build adds the canonical link and makes the social preview image address absolute.
- `metaPixelId`, `googleAnalyticsId`: tracking loads only when these are set.
- `policies`: privacy, terms, refund and affiliate links. Each appears in the footer once supplied.
- `revealVideoUrl`: an optional 16:9 film for "The Architecture of Wealth" section. Empty shows the still image.

The page copy is in `src/data/` (`content.ts`, `curriculum.ts`, `audience.ts`, `faq.ts`, `bonuses.ts`, `pricing.ts`). The author biography is an empty list in `content.ts` (`author.biography`) until real text is supplied.

## Hero video

The hero plays `public/assets/videos/money-game-commercial.mp4` (portrait, 448 × 640) with its poster `money-game-commercial-poster.webp`. It loads after the page, plays once when in view, starts muted, and has play, replay and sound buttons. With reduced motion or data saver on, only the poster shows. Replace the files at the same paths to update it.

## Images

Optimised WebP images live in `public/assets/`. To regenerate them from the original 30-image set:

```bash
pip install pillow numpy
npm run images -- path/to/unzipped-images
```

Sizes are recorded in `src/data/imageManifest.json`, which the `Picture` component uses for responsive `srcset`.

## Africa map

`public/assets/map/africa.svg` and `src/data/africaMap.json` are generated from Natural Earth data:

```bash
npm run map
```

The lines and points on the map are decorative. They do not mark real members or cities.

## Design

Fonts: Playfair Display (headlines) and Manrope (body). Colours: obsidian, charcoal, burgundy, wine, crimson, gold, light gold and ivory, defined as CSS variables in `src/styles/base.css`. Section styles are in `src/styles/sections.css`.
