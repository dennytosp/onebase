# onebase

A base for smooth apps built with [One](https://onestack.dev): one code for iOS, the web and macOS.

It holds what every new app needs before its first screen and nothing more: the system's tab bar over three
empty tabs, light and dark, named springs, a neutral theme to replace, and the rules, guides and tests that keep
an app at full speed. The look of each app comes from its own reference, not from here.

## Run it

You need an Apple Silicon Mac, Xcode, [Bun](https://bun.sh) and the One CLI 3.22.0.

```sh
curl -fsSL https://onestack.dev/install.sh | ONE_VERSION=3.22.0 sh
bun install
bun run check          # once: it also writes the types of One, without which an editor shows errors
bun run ios            # hot reload; also: bun run web, bun run macos
bun run ios:release    # compiled build, the one to judge smoothness on; also for web and macos
bun run verify         # lint, guard, types and tests
bun run test:web       # the screen tests in Chromium
bun run e2e            # end-to-end on the compiled iOS build, through the system's own tab bar
```

Set `ONEBASE_SIM` to a simulator name or UDID to choose the device; `bun run e2e` uses an iPhone 17 Pro without it.
The end-to-end tests use [e2e](https://e2e.com) with locators only, so they call no model and need no key.

VS Code recommends the extension _TypeScript 7_ for this repo. With it the editor uses the same TypeScript as
`bun run check`, which is several times faster here than the one built into VS Code. It also works without.

## What is inside

| Path                | What it is                                                          |
| ------------------- | ------------------------------------------------------------------- |
| `src/app`           | Name, ids and colors of the app, and the navigator                  |
| `src/features/home` | The launch and three tabs: Home, Explore and Settings, placeholders |
| `src/shared`        | Press feedback, icons, named springs and the placeholder theme      |
| `src/services`      | Services of the device and what differs per platform; later, APIs   |
| `scripts`           | Run on a platform, guard the rules, draw the mark, prepare artwork  |
| `tests`             | Screens opened and walked through, and the pure math                |

## Start an app from it

1. Copy the folder without `.git`, `.one` and `node_modules`.
2. Change `src/app/brand.ts`: name, link scheme and bundle id. The home screen, the native projects, the windows
   and the scripts follow. The name in `package.json` is yours too.
3. Set the look from your reference: `src/shared/theme/tokens.ts`, `type.ts` and `src/shared/motion/springs.ts`.
4. Draw your own mark in `src/features/home/lib/mark.ts` and run `bun scripts/mark.ts`: it writes the app icon
   and the launch screen, and the launch flies the same mark to the home tab.
5. Rename the tabs in `src/features/home/tabs.ts`, then [add your first feature](docs/adding-a-feature.md).

## Documents

|                                              |                                                    |
| -------------------------------------------- | -------------------------------------------------- |
| [Design](docs/design.md)                     | Order of work, what to animate, common mistakes    |
| [Architecture](docs/architecture.md)         | Layers, folders and who may import whom            |
| [Platforms](docs/platforms.md)               | One code everywhere, and where a difference goes   |
| [Motion](docs/motion.md)                     | Which driver to pick, named springs, gesture rules |
| [Performance](docs/performance.md)           | The frame budget and how to measure it             |
| [Adding a feature](docs/adding-a-feature.md) | From an idea to a merged pull request              |

The code is under the [MIT License](LICENSE). Photographs an app adds keep their own license and are credited
in [CREDITS.md](CREDITS.md). Working with a coding agent? Start it at
[AGENTS.md](AGENTS.md).
