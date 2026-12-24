# Architecture

```text
routes/<slug>/index.tsx ──► src/features/<slug>/<name>-screen.tsx  draws
                                   │            │
                                   ▼            ▼
                             components/   use-<name>-screen.ts    decides
                                   │            │
                                   │            ▼
                                   │         hooks/
                                   ▼            ▼
                              lib/   data.ts   theme.ts
                                         ▼
                                    src/shared ──► src/services
                                         ▼              ▼
                                        one            one
```

Arrows point at what a layer may import. Nothing points back up. `src/features/home` is a feature like the others;
it alone may also read `src/app/catalog.ts`, the list of features it shows, and `#brand`.

## Layers

| Layer                 | Holds                                                      | Must not                                |
| --------------------- | ---------------------------------------------------------- | --------------------------------------- |
| `routes/`             | One re-export per URL, native stack options                | Contain UI                              |
| `src/app`             | `brand.ts`, `navigator.tsx`, the catalog of features       | Hold logic of a screen                  |
| `src/features/<slug>` | One idea: its screens, parts, data and colors              | Import another feature or the app       |
| `src/shared`          | Components, motion, canvas and theme that two features use | Import anything of the app but services |
| `src/services`        | What the device does and what the outside world answers    | Import anything of the app              |

`brand.ts` imports nothing from One: the native projects and the scripts read it before the app is built. One
project builds for every platform; [platforms](platforms.md) says where a difference goes.

## Inside shared

| Path          | Job                                                                    |
| ------------- | ---------------------------------------------------------------------- |
| `components/` | Screen, buttons, tabs, photos, icons                                   |
| `arrival/`    | A card that grows into its page, and the way back                      |
| `motion/`     | Named springs, snapping, sheets, heroes, and the pure math behind them |
| `canvas/`     | `Sketch`, the `Aura` mesh, confetti, figures drawn on a canvas         |
| `theme/`      | Colors, distances, corners and text styles                             |
| `lib/`        | The flight of confetti                                                 |

## Inside services

| Path        | Job                                                                                                                  |
| ----------- | -------------------------------------------------------------------------------------------------------------------- |
| `platform/` | Haptics, the launch screen, and what the host can do. The only folder that asks                                      |
| `api/`      | Requests to a server, one file per resource. Create it with the first one; it returns plain data and knows no screen |

A screen never calls `fetch` itself: its hook calls a function from `#services`, so a test or another platform can
stand in for it.

## Inside a feature

| Path                   | Job                                                                 |
| ---------------------- | ------------------------------------------------------------------- |
| `<name>-screen.tsx`    | Lays the parts out. It calls one hook and holds no logic            |
| `use-<name>-screen.ts` | All of its logic: resting state, layout, gestures, what a tap does  |
| `hooks/`               | One concern each, called by the hook of the screen: a sale, ratings |
| `components/`          | One visual part per file                                            |
| `lib/`                 | Pure geometry and formatting, unit tested                           |
| `data.ts`              | Typed content                                                       |
| `theme.ts`             | Colors and sizes that only this feature uses                        |

To learn what a screen does, read `use-<name>-screen.ts`. When it grows, move one concern into `hooks/` and call it
there. The home screen is built the same way.

```ts
export function useEncoreScreen() {
  const layout = …                       // from the size of the window
  const boxOffice = useBoxOffice(act)    // one concern, in hooks/
  const { starsOf, rate } = useRatings(act)
  const reel = useSnap(…)                // motion, from #shared
  return { layout, cards, open, press, … }
}
```

## How state is split

- **Resting state** is React state: which film, which seats, sheet open or closed.
- **Motion state** is a `Value`: carousel position, drag distance, morph progress.
- A gesture writes the value on every move and commits React state once, when it ends.

That split keeps a drag at zero renders while the screen stays ordinary React.

## Aliases

`#brand`, `#catalog`, `#home`, `#shared`, `#services` and `#math` come from `imports` in `package.json`, so One, Bun
and TypeScript agree on them without a plugin. `#math` is the pure part of shared, the only one a `lib/` folder of a
feature may import. `bun run guard` holds each folder to the aliases in the table of layers.
