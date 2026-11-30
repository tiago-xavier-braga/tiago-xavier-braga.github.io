---
title: Train Rush
highlight: Rush
kicker: Web · Unity to Godot port
summary: Arcade tycoon where you run a two-platform train station. Built in Unity, then ported to Godot for the web.
tags: [Tycoon, Economy, Web, Open source]
categories: [game]
platform: github
url: https://github.com/tiago-xavier-braga/TrainRushGodot
role: Solo developer
period: 2025 — 2026
platforms: Web (desktop and mobile)
engine: Unity, ported to Godot
cover: ../../assets/projects/train-rush/cover.png
screenshots:
  - ../../assets/projects/train-rush/screenshot-start.png
  - ../../assets/projects/train-rush/screenshot-departure.png
  - ../../assets/projects/train-rush/screenshot-upgrades.png
order: 6
---

Arcade tycoon game set in a two-platform train station. The player opens fence gates so passengers queue up and board the wagons, then pulls a lever to send the train off. Every boarded passenger pays a ticket, and the coins buy more wagons, more seats and faster trains. Play the Godot version in the browser on [GitHub Pages](https://tiago-xavier-braga.github.io/TrainRushGodot/), or see the [original Unity project](https://github.com/tiago-xavier-braga/TrainRush).

## Systems

- **Station loop:** passenger spawner, fence-gate queues and per-wagon boarding queues, then a train cycle that approaches, waits for the signal, departs and respawns after a timer.
- **Interaction:** pressure plates trigger an action when the player stands still on them, for both gameplay and purchases.
- **Economy and upgrades:** ticket revenue per passenger buys new wagons, wagon capacity tiers and a faster train turnaround. The wagon and train models change with each tier.
- **Architecture:** in Unity, systems talk through ScriptableObject event channels, and progress lives in ScriptableObject save models.
- **Saving:** progress is saved after every purchase, also in the browser.
- **Input:** keyboard, gamepad and an on-screen joystick on touch screens.

## What I did

- Designed and built the original game in Unity and C#, released for the web.
- Ported it to Godot 4 with an AI coding assistant, using the Unity game as the reference. A Python converter reads the Unity scenes and generates the Godot ones.
- Checked the port by playtesting and comparing screenshots with the Unity version.

---

*Source code under GPL v3.0. 3D models by [Kenney](https://www.kenney.nl), released under CC0.*
