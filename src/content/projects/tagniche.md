---
title: TagNiche
highlight: Niche
kicker: Web app · Market research
summary: Web tool for finding game niches on Steam. It combines tags and shows how many games share each combo and how often they pass 100 reviews.
tags: [Data visualization, TypeScript, Market research, Web]
categories: [tool]
platform: web
url: https://tagniche.com
role: Solo developer
period: "2026"
platforms: Web (desktop and mobile)
engine: TypeScript, Vite and Cloudflare
cover: ../../assets/projects/tagniche/cover.webp
screenshots:
  - ../../assets/projects/tagniche/screenshot-overview.webp
  - ../../assets/projects/tagniche/screenshot-search.webp
  - ../../assets/projects/tagniche/screenshot-details.webp
  - ../../assets/projects/tagniche/screenshot-share.webp
  - ../../assets/projects/tagniche/screenshot-phone.webp
released: 2026-12-27
featured: true
order: 3
---

A free web tool for game developers deciding what to make next. It combines Steam tags that few games use with tags that many use, then maps every combo by number of games and by the share of released games with 100 or more reviews. The points up and to the left are the ones to look at: few competitors, and more games that found players. Try it at [tagniche.com](https://tagniche.com).

## Systems

- **Combo search:** combos of 2 to 5 tags, counted game by game over more than 210,000 games. It runs in a Web Worker, so the page keeps responding during a search.
- **Compact catalog:** the tags, reviews and release year of every game fit in a 2.2 MB binary file, decoded in the browser. The site is static, with no backend or database.
- **Fast first screen:** the answers for the default search are computed at build time, so the map shows before the catalog finishes loading.
- **Sharing:** one button makes a picture with the combo, its numbers and the map, plus a link that opens the same search in the language of whoever receives it.
- **Languages and themes:** Portuguese, English and Spanish, picked from the browser, with light and dark themes.
- **Automatic updates:** every three months GitHub Actions collects the catalog again, rejects it if too much data is missing, runs the tests and commits it. Cloudflare then publishes the new version.

## What I did

- Came up with the idea, defined the scope and made the product decisions, from the first prototype to the public release.
- Built it with an AI coding assistant, reviewing the plan and the result of each phase.
- Set up the domain, the hosting and the automatic publishing.

---

*Data from the public Steam API. TagNiche is not affiliated with or endorsed by Valve. Steam is a trademark of Valve Corporation.*
