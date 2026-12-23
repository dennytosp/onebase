# Architecture

```text
routes/<slug>/index.tsx ──► src/features/<slug>/<Name>Screen.tsx   draws
                                   │            │
                                   ▼            ▼
                             components/   use<Name>Screen.ts       decides
                                   │            │
                                   │            ▼
                                   │         hooks/
                                   ▼            ▼
                              lib/   data.ts   theme.ts
                                         ▼
                                     src/core ──► src/core/platform
                                         ▼
                                        one
```

Arrows point at what a layer may import. Nothing points back up.

## Layers

| Layer                 | Holds                                         | Must not                            |
| --------------------- | --------------------------------------------- | ----------------------------------- |
| `routes/`             | One re-export per URL, native stack options   | Contain UI                          |
| `src/features/<slug>` | One idea: its screens, parts, data and colors | Import another feature              |
| `src/home`            | The home screen, its cards and the launch     | Be imported by a feature            |
| `src/Navigator.tsx`   | The stack: home, and every feature over it    | Hold logic of a screen              |
| `src/brand.ts`        | Name, ids and colors of the app               | Import One; it is read before it    |
| `src/core`            | What two or more features use                 | Import a feature or the home screen |

One project builds for every platform; [platforms](platforms.md) says where a difference goes.

## Inside core

| Path        | Job                                                                    |
| ----------- | ---------------------------------------------------------------------- |
| `arrival/`  | A card that grows into its page, and the way back                      |
| `motion/`   | Named springs, snapping, sheets, heroes, and the pure math behind them |
| `canvas/`   | `Sketch`, the `Aura` mesh, confetti, figures drawn on a canvas         |
| `ui/`       | Screen, buttons, tabs, photos, icons                                   |
| `theme/`    | Colors, distances, corners and text styles                             |
| `platform/` | Haptics, the launch screen, and what the host can do                   |
| `lib/`      | The flight of confetti                                                 |

## Inside a feature

| Path                 | Job                                                                 |
| -------------------- | ------------------------------------------------------------------- |
| `<Name>Screen.tsx`   | Lays the parts out. It calls one hook and holds no logic            |
| `use<Name>Screen.ts` | All of its logic: resting state, layout, gestures, what a tap does  |
| `hooks/`             | One concern each, called by the hook of the screen: a sale, ratings |
| `components/`        | One visual part per file                                            |
| `lib/`               | Pure geometry and formatting, unit tested                           |
| `data.ts`            | Typed content                                                       |
| `theme.ts`           | Colors and sizes that only this feature uses                        |

To learn what a screen does, read `use<Name>Screen.ts`. When it grows, move one concern into `hooks/` and call it
there. The home screen is built the same way.

```ts
export function useEncoreScreen() {
  const layout = …                       // from the size of the window
  const boxOffice = useBoxOffice(act)    // one concern, in hooks/
  const { starsOf, rate } = useRatings(act)
  const reel = useSnap(…)                // motion, from #core
  return { layout, cards, open, press, … }
}
```

## How state is split

- **Resting state** is React state: which film, which seats, sheet open or closed.
- **Motion state** is a `Value`: carousel position, drag distance, morph progress.
- A gesture writes the value on every move and commits React state once, when it ends.

That split keeps a drag at zero renders while the screen stays ordinary React.

## Aliases

`#brand`, `#core`, `#home`, `#features` and `#math` come from `imports` in `package.json`, so One, Bun and TypeScript
agree on them without a plugin. `#math` is the pure part of core, the only one a `lib/` folder may import.
