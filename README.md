# kraft

An app for people who love art, fashion and things made by hand, built on [One](https://onestack.dev) from the
onebase base: one code for iOS, the web and macOS. Look at works, keep them in a paper bag, follow drops, swap with
people in the same room and talk with makers. No server: everything you keep stays on your phone.

Read [kraft](docs/kraft.md) for the story, the screens and the transitions.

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

| Path           | What it is                                                         |
| -------------- | ------------------------------------------------------------------ |
| `src/app`      | Name, ids and colors of the app, and the navigator                 |
| `src/features` | Welcome, Gallery, a work, Drops, Nearby, Chat and Bag              |
| `src/shared`   | Press feedback, icons, named springs and the placeholder theme     |
| `src/services` | Services of the device and what differs per platform; later, APIs  |
| `scripts`      | Run on a platform, guard the rules, draw the mark, prepare artwork |
| `tests`        | Screens opened and walked through, and the pure math               |

## Where things are

1. `src/app/brand.ts`: name, link scheme and bundle id; `src/app/tabs.ts`: the five tabs.
2. The look: `src/shared/theme/tokens.ts` (kraft, paper, ink, red), `type.ts` (Anton, Space Mono) and the fonts
   beside them; named springs in `src/shared/motion/springs.ts`.
3. The seal is drawn in `src/shared/theme/mark.ts`; `bun scripts/mark.ts` writes the app icon and the launch screen.
4. Pictures and their manifest are in `public/art/kraft`, credited in [CREDITS.md](CREDITS.md); the app reads them
   through `src/services/library`.
5. To add a screen, [add a feature](docs/adding-a-feature.md).

## Documents

|                                              |                                                    |
| -------------------------------------------- | -------------------------------------------------- |
| [kraft](docs/kraft.md)                       | The story, the flow and the low cost design        |
| [Design](docs/design.md)                     | Order of work, what to animate, common mistakes    |
| [Architecture](docs/architecture.md)         | Layers, folders and who may import whom            |
| [Platforms](docs/platforms.md)               | One code everywhere, and where a difference goes   |
| [Motion](docs/motion.md)                     | Which driver to pick, named springs, gesture rules |
| [Performance](docs/performance.md)           | The frame budget and how to measure it             |
| [Adding a feature](docs/adding-a-feature.md) | From an idea to a merged pull request              |

The code is under the [MIT License](LICENSE). Photographs an app adds keep their own license and are credited
in [CREDITS.md](CREDITS.md). Working with a coding agent? Start it at
[AGENTS.md](AGENTS.md).

## kraft in this worktree

Gallery, Drops, Nearby, Chat and Bag, plus a maker's page (follow, message), Make (camera or a picture from the
library or the bag, a 4:5 crop with drag and pinch, four inks, print to the gallery) and chat that sends works
from the bag. See [docs/kraft.md](docs/kraft.md). `e2e/01-welcome` to `e2e/07-bag` drive every action on the
compiled iOS app in order; the camera itself needs a real phone.
