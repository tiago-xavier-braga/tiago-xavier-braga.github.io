---
title: "Police Chase: Drift"
highlight: Drift
kicker: Web · Unity to Godot port
summary: Arcade chase game with drift physics and police AI. Built in Unity, then ported to Godot for the web.
tags: [Car physics, Game AI, Web, Open source]
categories: [game]
platform: github
url: https://github.com/tiago-xavier-braga/PoliceChaseDriftGodot
role: Solo developer
period: 2025 — 2026
platforms: Web
engine: Unity, ported to Godot
cover: ../../assets/projects/police-chase-drift/cover.png
screenshots:
  - ../../assets/projects/police-chase-drift/screenshot-cutscene-hit.png
  - ../../assets/projects/police-chase-drift/screenshot-garage.png
  - ../../assets/projects/police-chase-drift/screenshot-game-over.png
order: 5
---

Arcade chase game set in a city block. Police cars spawn at the farthest point and hunt the player down. Every hit costs health, and the run ends when health reaches zero or the car falls into the water. Play the Godot version in the browser on [GitHub Pages](https://tiago-xavier-braga.github.io/PoliceChaseDriftGodot/), or see the [original Unity project](https://github.com/tiago-xavier-braga/PoliceChaseDrift).

## Systems

- **Car physics:** wheel-based physics with per-car parameters for speed, torque, steering and drift friction. Four cars in the garage, each with its own health and handling.
- **Police AI:** bots chase the player and back off after a collision. A timed spawner always places them at the point farthest from the player.
- **Damage:** health per hit, smoke when damaged, game over and restart.
- **Day/night cycle:** runs during the match and turns on street lamps and car lights at night.
- **Props and cutscene:** destructible lamp posts with a dissolve shader, and an intro cutscene built on Timeline in Unity.

## What I did

- Designed and built the original game in Unity and C#, released for the web.
- Ported it to Godot 4 with an AI coding assistant, using the Unity game as the reference. A Python converter reads the Unity scenes and generates the Godot ones.
- Checked the port with headless test scripts that drive the car, the police bots and the props.

---

*3D models by [Kenney](https://www.kenney.nl), released under CC0.*
