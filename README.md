# Faith Njogu Global — Website

Marketing site for Faith Njogu, a marriage counselor and relationship coach in Nairobi, Kenya. Built with [Astro](https://astro.build) and Tailwind CSS.

## Project Structure

```text
/
├── public/
│   └── images/          # brand + content imagery
├── src/
│   ├── components/      # Header, Footer, cards, sections, icons
│   ├── content/blog/    # blog posts (Markdown, content collection)
│   ├── data/            # services, programs, testimonials, site config
│   ├── layouts/         # BaseLayout, InnerHero
│   └── pages/           # routes (see sitemap below)
├── pages.xml / posts.xml / keywords.csv   # original WordPress export + keyword research (source material, not built into the site)
```

## Sitemap

- `/` — Home
- `/about`
- `/services`, plus one page per service:
  `marriage-counseling`, `couples-therapy`, `pre-marital-counseling`,
  `relationship-coaching`, `personal-therapy`, `financial-coaching`
- `/programs`, plus `magnetize-your-love` and `spicy-love-masterclass`
- `/blog`, plus one page per post
- `/contact`
- `/client-forms`, `/privacy-policy`, `/terms-conditions`
- `/heal-your-marriage` — standalone landing page (not in nav; for ad campaigns)

## Commands

| Command           | Action                                       |
| :----------------- | :-------------------------------------------- |
| `npm install`       | Install dependencies                          |
| `npm run dev`       | Start local dev server                        |
| `npm run build`     | Build production site to `./dist/`            |
| `npm run preview`   | Preview the production build locally          |

## Content & brand

- Copy is sourced from the original WordPress export (`pages.xml`, `posts.xml`), lightly cleaned.
- SEO titles/descriptions are informed by `keywords.csv` (Google Keyword Planner data).
- Brand colors (`src/styles/global.css` `@theme`): purple `#9372DB`, orange `#F7941E`, sampled directly from the logo.
