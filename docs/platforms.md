# Platforms

One project builds for every platform. There is no package per platform and no second app: a screen is written
once, and only what really differs gets a file of its own.

| Platform | Run it          | Compiled                | State                                                       |
| -------- | --------------- | ----------------------- | ----------------------------------------------------------- |
| iOS      | `bun run ios`   | `bun run ios:release`   | Comes first. Smoothness is judged here                      |
| Web      | `bun run web`   | `bun run web:release`   | Works, tested in Chromium with `bun run test:web`           |
| macOS    | `bun run macos` | `bun run macos:release` | Works. The tabs sit in the toolbar                          |
| Others   |                 |                         | `bun run check` covers their types; nobody has run them yet |

## Where a difference goes

Take the first that is enough.

1. **Nowhere.** Most differences are the size of the window. A layout is a pure function of width and height,
   so it can answer for a phone and for a desktop: more columns side by side, a page that stops growing and
   centers itself. Never ask for the platform when you mean the size.
2. **`src/services/platform/`** for a service of the device or a fact about the host: haptics, how a page lies
   over another. The rest of the app calls a function and does not know what is behind it.
3. **A platform file** for a part that has to look or work differently. Put `bar.macos.tsx` beside `bar.tsx`, give
   both the same props and import `./bar`.

One picks the most specific file: `.ios`, `.android`, `.macos`, `.linux`, `.windows`, then `.desktop` (the last three
together), then `.native` (all but the web), then the one without a suffix. `.web` is for browsers.

`bun run guard` fails when anything else reads `ONE_PLATFORM`, calls a service such as `One.Haptics` or imports
`one/ios` and its kind, and when a platform file has no shared one beside it.

## Files only one platform reads

| File                     | For                                                           |
| ------------------------ | ------------------------------------------------------------- |
| `routes/_layout.web.tsx` | The document: language, title, viewport, the ground behind it |
| `routes/_desktop.ts`     | The window of a desktop app: its title and its sizes          |
| `tsconfig.web.json`      | Checks `*.web.ts` and `*.web.tsx` with the types of a browser |

## Known differences

- **The tab bar** is the system's own on iOS (Liquid Glass on iOS 26 and later) and Android, buttons in the
  toolbar on the Mac, and `WebTabBar` on the web. Its tint takes a plain color, not a `light-dark()` pair.
- **A page laid over another** with a transparent modal, as a morph needs, is not drawn by the macOS host of One
  (last checked on 3.14): make it a card there, in `src/services/platform`.
- **Haptics** do nothing in a browser.
- **There is no canvas on Linux.**

## Adding a platform

1. `bun run check` already covers it. Build it with `one build --target <platform>`.
2. Add it to `runs` in `scripts/run.ts` and to `package.json`.
3. Walk through every tab and page: open it, use it, go back. Resize the window while a page is open.
4. Write what you found into the tables above.
