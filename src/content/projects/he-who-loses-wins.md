---
title: He Who Loses Wins
highlight: Loses
kicker: Web · Open source
summary: Reverse checkers for the web, where you win by losing all your pieces. CPU opponent with four difficulties and 50 puzzles.
tags: [Minimax AI, Puzzles, Web, Open source]
categories: [game]
platform: github
url: https://github.com/tiago-xavier-braga/HeWhoLosesWins
role: Solo developer
period: "2026"
platforms: Web (desktop and mobile)
engine: Godot
cover: ../../assets/projects/he-who-loses-wins/cover.png
screenshots:
  - ../../assets/projects/he-who-loses-wins/screenshot-01-start-menu.png
  - ../../assets/projects/he-who-loses-wins/screenshot-02-difficulty-menu.png
  - ../../assets/projects/he-who-loses-wins/screenshot-03-match-your-turn.png
  - ../../assets/projects/he-who-loses-wins/screenshot-04-match-must-capture.png
  - ../../assets/projects/he-who-loses-wins/screenshot-05-puzzle-sections.png
  - ../../assets/projects/he-who-loses-wins/screenshot-06-puzzle-solved.png
released: 2026-10-14
featured: true
order: 3
---

Checkers with the goal reversed: the first player to lose all their pieces, or to run out of legal moves, wins. Built in Godot 4 as a 2D web game and released in 2026. Play it in the browser on [GitHub Pages](https://tiago-xavier-braga.github.io/HeWhoLosesWins/).

## Systems

- **Rules:** 8x8 board with mandatory capture, the longest capture sequence enforced, and flying kings.
- **CPU opponent:** minimax search with alpha-beta pruning over an inverted material evaluation. Moves are applied and reverted in place instead of copying the board. Each difficulty is a resource that sets the search depth.
- **Puzzles:** 50 puzzles in 10 sections, each stored as a resource with a fixed position and a move limit. Progress is saved, also in the browser.
- **Animation:** pieces move with [LeafTween](https://github.com/tiago-xavier-braga/LeafTween), my own tween library for Godot.
- **Web build:** exported without thread support, so it runs on static hosts without cross-origin isolation headers.

## What I did

- Everything, from the first idea to testing and deploy: game design, programming, UI, art and press kit.
- First project where I applied an AI-assisted workflow end to end, backed by a design document, a phased roadmap and playtest feedback.
- Web release with a build pipeline for GitHub Pages and store assets for itch.io and CrazyGames.

---

*Source code under GPL v3.0. The art, music and "He Who Loses Wins" branding are all rights reserved.*
