# onebase

A base for smooth, morphing apps built with [One](https://onestack.dev): one code for iOS, the web and macOS.

It holds what every new app needs before its first screen: named springs, gestures that snap, cards that grow
into pages, canvas and shader helpers, a theme, and the rules and tests that keep all of it at full speed. It
comes from onemorph, without its showcases.

## Run it

You need an Apple Silicon Mac, Xcode, [Bun](https://bun.sh) and the One CLI 3.14.0.

```sh
curl -fsSL https://onestack.dev/install.sh | ONE_VERSION=3.14.0 sh
bun install
bun run check          # once: it also writes the types of One, without which an editor shows errors
bun run ios            # hot reload; also: bun run web, bun run macos
bun run ios:release    # compiled build, the one to judge smoothness on; also for web and macos
bun run verify         # lint, guard, types and tests
bun run test:web       # the screen tests in Chromium
```

Set `ONEBASE_SIM` to a simulator UDID to choose the device.

VS Code recommends the extension _TypeScript 7_ for this repo. With it the editor uses the same TypeScript as
`bun run check`, which is several times faster here than the one built into VS Code. It also works without.

## What is inside

| Path                  | What it is                                                         |
| --------------------- | ------------------------------------------------------------------ |
| `src/app`             | Name, ids and colors of the app, the navigator, the feature list   |
| `src/features/home`   | The home screen and the animated launch, a feature like the others |
| `src/features/encore` | One sample feature that uses most of the motion hooks              |
| `src/shared`          | Components, motion, canvas and theme that every screen uses        |
| `src/services`        | Services of the device and what differs per platform; later, APIs  |
| `scripts`             | Run on a platform, guard the rules, prepare artwork, write credits |
| `tests`               | Screens opened and walked through, and the pure math               |

## Start an app from it

1. Copy the folder without `.git`, `.one` and `node_modules`.
2. Change `src/app/brand.ts`: name, link scheme, bundle id, ground and the colors of the mark. The home screen, the native
   projects, the windows and the scripts follow. The name in `package.json` and the titles in `assets/*.svg` are yours too.
3. Set the look and the tempo: `src/shared/theme/tokens.ts`, `src/shared/theme/type.ts` and
   `src/shared/motion/springs.ts`.
4. Draw your own mark: `src/features/home/mark.ts`, `assets/` and `public/art/mark.webp`.
5. [Add your first feature](docs/adding-a-feature.md), then remove the sample.

## Documents

|                                              |                                                     |
| -------------------------------------------- | --------------------------------------------------- |
| [Design](docs/design.md)                     | The taste behind it: what is wanted and what is not |
| [Architecture](docs/architecture.md)         | Layers, folders and who may import whom             |
| [Platforms](docs/platforms.md)               | One code everywhere, and where a difference goes    |
| [Motion](docs/motion.md)                     | Which driver to pick, named springs, gesture rules  |
| [Performance](docs/performance.md)           | The frame budget and how to measure it              |
| [Adding a feature](docs/adding-a-feature.md) | From an idea to a merged pull request               |

The code is under the [MIT License](LICENSE). The photographs are not: they are used under the Unsplash
License and credited in [CREDITS.md](CREDITS.md). Working with a coding agent? Start it at
[AGENTS.md](AGENTS.md).
