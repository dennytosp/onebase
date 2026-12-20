# Architecture

```text
routes/<slug>/index.tsx ──► src/features/<slug>/<Name>Screen.tsx
                                   │
                  ┌────────────────┼─────────────────┐
                  ▼                ▼                 ▼
             components/        hooks/           lib/  data.ts  theme.ts
                  └────────────────┴────────┬────────┘
                                            ▼
                                         src/core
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
| `src/core`            | What two or more features use                 | Import a feature or the home screen |

## Inside core

| Path       | Job                                                                    |
| ---------- | ---------------------------------------------------------------------- |
| `arrival/` | A card that grows into its page, and the way back                      |
| `motion/`  | Named springs, snapping, sheets, heroes, and the pure math behind them |
| `canvas/`  | `Sketch`, the `Aura` mesh, confetti, figures drawn on a canvas         |
| `ui/`      | Screen, buttons, tabs, photos, icons                                   |
| `theme/`   | Colors, distances, corners and text styles                             |
| `lib/`     | Haptics and the flight of confetti                                     |

## Inside a feature

| Path               | Job                                                             |
| ------------------ | --------------------------------------------------------------- |
| `<Name>Screen.tsx` | Composition only: lays the parts out and owns the resting state |
| `components/`      | One visual part per file                                        |
| `hooks/`           | Gestures, sequences and the values they write                   |
| `lib/`             | Pure geometry and formatting, unit tested                       |
| `data.ts`          | Typed content                                                   |
| `theme.ts`         | Colors and sizes that only this feature uses                    |

## How state is split

- **Resting state** is React state: which film, which seats, sheet open or closed.
- **Motion state** is a `Value`: carousel position, drag distance, morph progress.
- A gesture writes the value on every move and commits React state once, when it ends.

That split keeps a drag at zero renders while the screen stays ordinary React.

## Aliases

`#core`, `#home`, `#features` and `#math` come from `imports` in `package.json`, so One, Bun and TypeScript
agree on them without a plugin. `#math` is the pure part of core, the only one a `lib/` folder may import.
