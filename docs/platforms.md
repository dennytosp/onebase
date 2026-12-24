# Platforms

One project builds for every platform. There is no package per platform and no second app: a screen is written
once, and only what really differs gets a file of its own.

| Platform | Run it          | Compiled                | State                                                       |
| -------- | --------------- | ----------------------- | ----------------------------------------------------------- |
| iOS      | `bun run ios`   | `bun run ios:release`   | Comes first. Smoothness is judged here                      |
| Web      | `bun run web`   | `bun run web:release`   | Works, tested in Chromium with `bun run test:web`           |
| macOS    | `bun run macos` | `bun run macos:release` | Works. A page opens without the home screen behind it       |
| Others   |                 |                         | `bun run check` covers their types; nobody has run them yet |

## Where a difference goes

Take the first that is enough.

1. **Nowhere.** Most differences are the size of the window. A layout is a pure function of width and height,
   so it can answer for a phone and for a desktop: `homeGrid` puts more cards side by side, `encoreLayout` stops
   growing its page and centers it. Never ask for the platform when you mean the size.
2. **`src/services/platform/`** for a service of the device or a fact about the host: haptics, the launch screen,
   how a page lies over another. The rest of the app calls a function and does not know what is behind it.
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

- **A page is laid over the home screen.** On iOS it is a transparent modal. A browser draws it after the home
  screen in the same document, so `Screen` is positioned over whatever is there. The macOS host of One cannot
  draw a transparent modal (last checked on 3.14), so `pageOver` makes it a card there.
- **Haptics** do nothing in a browser.
- **There is no canvas on Linux.** `Sketch` leaves an empty box there, and the splash is skipped.

## Adding a platform

1. `bun run check` already covers it. Build it with `one build --target <platform>`.
2. Add it to `runs` in `scripts/run.ts` and to `package.json`.
3. Walk through every feature: open it from its card, use it, go back. Resize the window while a page is open.
4. Write what you found into the tables above.
