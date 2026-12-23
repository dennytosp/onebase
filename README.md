# onebase

A base for smooth, morphing iOS apps built with [One](https://onestack.dev).

It holds what every new app needs before its first screen: named springs, gestures that snap, cards that grow
into pages, canvas and shader helpers, a theme, and the rules and tests that keep all of it at full speed. It
comes from onemorph, without its showcases.

## Run it

You need an Apple Silicon Mac, Xcode, [Bun](https://bun.sh) and the One CLI 3.14.0.

```sh
curl -fsSL https://onestack.dev/install.sh | ONE_VERSION=3.14.0 sh
bun install
bun run check          # once: it also writes the types of One, without which an editor shows errors
bun run ios            # hot reload
bun run ios:release    # compiled build, the one to judge smoothness on
bun run verify         # lint, guard, types and tests
```

Set `ONEBASE_SIM` to a simulator UDID to choose the device.

VS Code recommends the extension _TypeScript 7_ for this repo. With it the editor uses the same TypeScript as
`bun run check`, which is several times faster here than the one built into VS Code. It also works without.

## What is inside

| Path                  | What it is                                                          |
| --------------------- | ------------------------------------------------------------------- |
| `src/core`            | Motion, canvas, UI parts and theme                                  |
| `src/home`            | The home screen and the animated launch                             |
| `src/features/encore` | One sample feature that uses most of the motion hooks               |
| `scripts`             | Run on a simulator, guard the rules, prepare artwork, write credits |
| `tests`               | Screens opened and walked through, and the pure math                |

## Start an app from it

1. Copy the folder without `.git`, `.one` and `node_modules`.
2. Change the name in `package.json`, `one.config.ts`, `scripts/ios.ts`, `src/home/components/HomeHeader.tsx`,
   `tests/home.one.test.ts` and the titles in `assets/*.svg`. The bundle id is in `one.config.ts` and `scripts/ios.ts`.
3. Draw your own mark: `src/home/lib/markShapes.ts`, `assets/` and `public/art/mark.webp`.
4. [Add your first feature](docs/adding-a-feature.md), then remove the sample.

## Documents

|                                              |                                                     |
| -------------------------------------------- | --------------------------------------------------- |
| [Design](docs/design.md)                     | The taste behind it: what is wanted and what is not |
| [Architecture](docs/architecture.md)         | Layers, folders and who may import whom             |
| [Motion](docs/motion.md)                     | Which driver to pick, named springs, gesture rules  |
| [Performance](docs/performance.md)           | The frame budget and how to measure it              |
| [Adding a feature](docs/adding-a-feature.md) | From an idea to a merged pull request               |

Photographs are credited in [CREDITS.md](CREDITS.md). Working with a coding agent? Start it at
[AGENTS.md](AGENTS.md).
