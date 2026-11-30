---
title: Boompact
highlight: Boom
kicker: Online multiplayer · itch.io
summary: Online multiplayer arcade racing where you pass the bomb by crashing into other cars. Host-driven matches over Unity Relay and Lobby.
tags: [Netcode, Relay, Lobby, Multiplayer]
categories: [game]
platform: itchio
url: https://xavigames.itch.io/boompact
role: Solo developer
period: "2025"
platforms: Web and mobile
engine: Unity
trailer: 8z8vylPnpfM
cover: ../../assets/projects/boompact/cover.jpg
screenshots:
  - ../../assets/projects/boompact/screenshot-arena.jpg
  - ../../assets/projects/boompact/screenshot-mobile-controls.jpg
  - ../../assets/projects/boompact/screenshot-overview.jpg
featured: false
order: 4
---

Online multiplayer arcade racing game. Players drive around an arena while bombs are handed out at random, and a car carrying a bomb passes it on by crashing into a car without one. When the round timer runs out, whoever still holds a bomb loses. The source code is on [GitHub](https://github.com/tiago-xavier-braga/Boompact).

## Systems

- **Networking:** Netcode for GameObjects over Unity Relay, with a public Lobby room list to host and join matches. Each car is a networked object owned by its player.
- **Host-driven match:** the host runs the match, team and spawn controllers and pushes state to clients through RPCs. The match starts once a minimum number of players is connected.
- **Bomb rules:** bombs go to half of the players at random at match start, and transfer on collision with a cooldown after receiving one.
- **Cars:** custom car physics with drift and handbrake, a follow camera, and car selection carried from the menu into the match.
- **Session handling:** match timer, per-player win and lose screens, and clients return to the menu when the host leaves.
- **Input:** keyboard, gamepad and touch controls.

## What I did

- Designed and built the game in Unity and C#, from the networking layer to the match loop.
- Set up Relay and Lobby on Unity Cloud and tested multi-client sessions with Multiplayer Play Mode.
