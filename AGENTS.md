# onebase

The base for apps built with [One](https://onestack.dev) 3: motion, theme, UI parts, rules and tests, taken from
onemorph. iOS is the target; the bar is 120 fps. Read [design](docs/design.md) before drawing anything.

One 3 is not One 2, React Native or Vite. Look an API up in `.one/docs/` (created by `one dev` or
`one check`) before using it.

## Non-negotiables

1. **Motion never renders React.** Positions, progress and scroll live in `one/values` and reach the
   screen through the `motion` prop. `useState` is for what changes at rest: the selected item, an
   open panel.
2. **Animate transform and opacity.** Never animate `width`, `height`, `top`, `left`, `margin`,
   `filter` or `box-shadow` in a list or a gesture.
3. **No file is longer than 250 lines.** Split a component, a hook or a data file before that.
   `bun run guard` fails the build.
4. **Springs have names.** Use `springTo(to, 'snap')` from `#core`. Do not write stiffness numbers in
   a feature.
5. **A feature is an island.** It imports from `#core`, `one/*` and its own folder. Two features
   never import each other. When two need the same thing, move it to `src/core`.
6. **Nothing here belongs to somebody else.** Invented names and copy, icons drawn for this repo, and
   real photographs under a free license with a line in [CREDITS.md](CREDITS.md). No generated
   pictures, no brands, no copied layouts.
7. **`motion` rotations are radians.** Write `deg(45)` from `#core`. CSS `transform` strings still
   take `deg`.

Details: [architecture](docs/architecture.md), [motion](docs/motion.md),
[performance](docs/performance.md), [adding a feature](docs/adding-a-feature.md).

## Code style

- TypeScript strict, no `any`, no non-null `!`. Biome formats; do not argue with it.
- One component per file, named like the file. Small private helpers may sit below it.
- Components take data and callbacks. Gestures and timing go in a `use*.ts` hook beside them.
- Geometry and easing math are pure functions in `lib/`, with a unit test in `tests/unit`.
- Props are types, not interfaces. Exports are named; only routes export a default.
- Comments say why. Delete a comment that repeats the code.
- HTML elements and camelCase inline styles. No React Native components.
- Text uses a style from `type`, distances use `space`, corners use `radius`.

## Files

```text
routes/                 one line per route, re-exporting a screen
src/core/               shared motion, canvas, ui and theme; knows no feature
src/home/               the home screen and the launch
src/features/<slug>/    one folder per feature
public/art/<slug>/      its artwork, made with scripts/art.ts
tests/                  *.one.test.ts opens screens, unit/ tests pure functions
```

## Before you open a pull request

```sh
bun run verify         # lint, guard, types, unit and screen tests
bun run ios:release    # compiled build on a simulator
```

Look at the screen, drag it, interrupt it mid-animation, then measure it as described in
[performance](docs/performance.md). One feature per pull request.

## Git

- Conventional commits in English: `feat(encore): pull the card up into its page`.
- The repository owner is the only author. No co-author, sign-off or "generated with" lines.
