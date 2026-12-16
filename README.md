<p align="center">
  <img src="public/favicon.png" alt="Nornlore" width="80" />
</p>

# Nornlore

**What made headlines on your birthday?** Nornlore turns a month and day into a Daily Prophet-style newspaper. Read about famous births, world events, music releases and film premieres from different years on a single front page.

[Choose your birthday](https://nornlore.apoorvdarshan.com) and select **Read the Chronicle**, or open an edition below.

| August 15 · Woodstock begins | November 9 · The Berlin Wall falls |
| :---: | :---: |
| [![Woodstock music festival](public/showcase/Woodstock.gif)](https://nornlore.apoorvdarshan.com/?date=08-15) | [![Fall of the Berlin Wall](public/showcase/Fall_of_the_Berlin_Wall.gif)](https://nornlore.apoorvdarshan.com/?date=11-09) |

**Share This Edition** copies a link like `?date=08-15`. Everyone gets the same stories for that date, but the paper shuffles them each time it opens. A different story may take the lead.

## Inside the paper

- **366 dates, 2,594 stories.** The archive includes February 29. You never need to enter a birth year.
- **Moving photographs.** Eight pictures on the landing page open their own editions. Inside, the paper draws from 1,747 animated GIFs, with horizontal photo strips on mobile.
- **From the printing press.** A press animation introduces pages of halftone photos, drop caps and oversized headlines. Fictional ads, weather reports and classifieds fill the gaps between stories.

## Run locally

With Node.js and npm installed:

```bash
git clone https://github.com/apoorvdarshan/nornlore.git
cd nornlore
npm ci
npm run dev
```

Open [the November 9 edition](http://localhost:3000/?date=11-09) to see the paper directly.

For production, `npm run build` exports the static site to `out/`. Serve that directory with a static web server. The project's [Next.js configuration](next.config.mjs) uses `output: "export"`, so `next start` cannot serve this build.

## Add a story

Find the zero-padded `MM-DD` key in [the birthday archive](src/data/birthdays.json) and append a fact to its array. Here's an existing entry under `11-09`:

```json
{
  "type": "event",
  "title": "Berlin Wall Falls",
  "year": 1989,
  "description": "East Germany opened its borders and jubilant crowds began tearing down the Berlin Wall, the most iconic moment of the Cold War's end and German reunification.",
  "wikipediaSlug": "Fall_of_the_Berlin_Wall",
  "spotifyTrackId": null,
  "youtubeId": null
}
```

- Use `person`, `event`, `music` or `movie` for `type`. Include a display title, the year of birth or event, and a one- or two-sentence description.
- Use the English Wikipedia article slug for `wikipediaSlug`. To supply a moving photograph, add a matching GIF such as `public/gifs/Fall_of_the_Berlin_Wall.gif`.
- Use `null` for missing slugs and media IDs. The data model includes Spotify and YouTube IDs, but the paper doesn't embed players.

Open the corresponding date locally and look for the title anywhere on the page.

## Sources and site details

The historical entries are manually curated. The browser requests additional text from Wikipedia's [Action API](https://en.wikipedia.org/w/api.php). If a local GIF is missing, it looks for a thumbnail through the [Wikipedia REST API](https://en.wikipedia.org/api/rest_v1/).

The site includes [Terms of Use](src/app/terms/page.tsx), a [Privacy Policy](src/app/privacy/page.tsx) and an anonymous, cookieless visitor count in the footer. Cloudflare adds cookieless page-view analytics at the edge.

<details>
<summary>Tech stack and project structure</summary>

- [Next.js](https://nextjs.org) 16 (App Router)
- [Motion](https://motion.dev) (animations)
- [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/)
- Google Fonts: UnifrakturMaguntia, IM Fell English, IM Fell DW Pica, Playfair Display, Cinzel Decorative
- Open Graph, Twitter Cards, JSON-LD structured data and an XML sitemap

### Project structure

```
src/
  app/
    page.tsx          — Landing page + newspaper view
    layout.tsx        — Root layout, SEO meta
    globals.css       — All styles (newspaper theme)
    terms/page.tsx    — Terms of Use
    privacy/page.tsx  — Privacy Policy
    robots.ts         — Search engine crawl rules
    sitemap.ts        — XML sitemap
  components/
    VisitCounter.tsx  — Footer visitor count
  lib/
    visits.ts         — Visitor count request and formatting
  data/
    birthdays.json    — All historical facts (keyed by MM-DD)
    fillerContent.ts  — Magical ads, notices, weather, headlines
public/
  gifs/               — 1,747 animated GIFs
  showcase/           — 8 iconic GIFs for landing page
  favicon.ico         — Serif N favicon
  og-image.png        — Open Graph social preview image
```

</details>

## Disclaimer

Historical facts presented are real and sourced from publicly available data. All magical theming, wizarding references, fictional advertisements, and newspaper styling are satirical and for entertainment purposes only.

## Author

Made by [Apoorv Darshan](https://apoorvdarshan.com)

- [GitHub](https://github.com/apoorvdarshan)
- [LinkedIn](https://www.linkedin.com/in/apoorvdarshan/)
- [X / Twitter](https://x.com/apoorvdarshan)
- [Blog](https://apoorvdarshan.com)

## License

[MIT License](LICENSE) © 2026 Apoorv Darshan.
