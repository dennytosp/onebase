# Architecture

```text
routes/(tabs)/<tab>.tsx ─┐
routes/<page>/index.tsx ─┴─► src/features/<slug>/<name>-screen.tsx   draws
                                   │            │
                                   ▼            ▼
                             components/   use-<name>-screen.ts       decides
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

Arrows point at what a layer may import. Nothing points back up. `src/app` holds the tabs and the
stages laid over every screen (the bag cover, an opened work); features stay islands.

## Layers

| Layer                 | Holds                                                          | Must not                                |
| --------------------- | -------------------------------------------------------------- | --------------------------------------- |
| `routes/`             | One re-export per URL; `(tabs)/` holds the tabs                | Contain UI                              |
| `src/app`             | `brand.ts` and `navigator.tsx`, which lists every page         | Hold logic of a screen                  |
| `src/features/<slug>` | One area of the app: its screens, parts, data and colors       | Import another feature or the app       |
| `src/shared`          | Components, motion helpers and the theme that two features use | Import anything of the app but services |
| `src/services`        | What the device does and what the outside world answers        | Import anything of the app              |

`brand.ts` imports nothing from One: the native projects and the scripts read it before the app is built. One
project builds for every platform; [platforms](platforms.md) says where a difference goes.

## Inside shared

| Path          | Job                                                                       |
| ------------- | ------------------------------------------------------------------------- |
| `components/` | `Pressable` with press feedback, `Icon` and the icons drawn for this repo |
| `motion/`     | Named springs, `useToggleValue`, and the pure math of drags and snapping  |
| `theme/`      | Placeholder colors, distances, corners and text styles; `app.css`         |

Shared grows when two features need the same part, not before. It holds what this app uses, not a kit to pick from.

## Inside services

| Path        | Job                                                                                                                  |
| ----------- | -------------------------------------------------------------------------------------------------------------------- |
| `platform/` | Haptics, and later what the host can do. The only folder that asks                                                   |
| `api/`      | Requests to a server, one file per resource. Create it with the first one; it returns plain data and knows no screen |

A screen never calls `fetch` itself: its hook calls a function from `#services`, so a test or another platform can
stand in for it.

## Inside a feature

| Path                   | Job                                                                |
| ---------------------- | ------------------------------------------------------------------ |
| `<name>-screen.tsx`    | Lays the parts out. It calls one hook and holds no logic           |
| `use-<name>-screen.ts` | All of its logic: resting state, layout, gestures, what a tap does |
| `hooks/`               | One concern each, called by the hook of the screen                 |
| `components/`          | One visual part per file                                           |
| `lib/`                 | Pure geometry and formatting, unit tested                          |
| `data.ts`              | Typed content                                                      |
| `theme.ts`             | Colors and sizes that only this feature uses                       |

To learn what a screen does, read `use-<name>-screen.ts`. When it grows, move one concern into `hooks/` and call it
there.

## How state is split

- **Resting state** is React state: which item, which tab, sheet open or closed.
- **Motion state** is a `Value`: drag distance, scroll, morph progress.
- A gesture writes the value on every move and commits React state once, when it ends.

That split keeps a drag at zero renders while the screen stays ordinary React.

## Aliases

`#brand`, `#shared`, `#services` and `#math` come from `imports` in `package.json`, so One, Bun and
TypeScript agree on them without a plugin. `#math` is the pure part of shared, the only one a `lib/` folder of a
feature may import. `bun run guard` holds each folder to the aliases in the table of layers.
