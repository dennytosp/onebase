# Adding a feature

`src/features/encore` is the sample: a card that is pulled up into its page. Read it once before you start.

1. **Name the idea in one sentence.** "Posters fall through an arch while the sky takes their color."
   If it needs two sentences, it is two features. [design.md](design.md) says what makes a good one.
2. **Find the photographs.** Free license only, real photographs, one mood per feature. Add each to
   `CREDITS.md`. Put the originals in a folder outside the repo, then:

   ```sh
   bun scripts/art.ts ~/raw/<slug> <slug>
   ```

3. **Create the folder** `src/features/<slug>` with `<Name>Screen.tsx`, `use<Name>Screen.ts`, `data.ts`,
   `theme.ts` and `components/`. All logic starts in the hook; the screen calls it and draws.
4. **Add the route** `routes/<slug>/index.tsx`:

   ```tsx
   export { EncoreScreen as default } from '../../src/features/encore'
   ```

5. **Register it**: describe it in its own `card.ts` and add that to `src/features/registry.ts`. The home
   screen picks it up.
6. **Let it grow out of its card.** `cover` in `card.ts` is a picture the page shows first. Pass the frame it
   has there to `Screen` as `hero`.
7. **Test it.** Unit tests for the math in `lib/`, and a `tests/<slug>.one.test.ts` that opens the route
   and walks its main path.
8. **Check it by hand** on a compiled build: drag fast, drag slowly, reverse mid-flight, tap twice,
   turn Reduce Motion on.
9. **Enter it from the home screen and leave it again.** A link straight to the screen hides a broken way back.
   `tests/way-back.one.test.ts` checks the button of every registered feature.
10. **Look at it on the smallest and the largest phone**, the open pages too. Layouts are pure functions of
    the window size, so add what must stay on the screen to `tests/unit/sizes.test.ts`, and the main path to
    `tests/small-phone.one.test.ts`.
11. **Open it in a wide window** with `bun run web` and `bun run macos`, and drag the window smaller while its page
    is open. A layout that is a share of the width needs a limit; [platforms](platforms.md) has the examples.

## Invisible layers take touches

Whatever is drawn last gets the tap, even if it is transparent. A wrapper around floating elements or the
area of a drag easily lies over a button.

- A wrapper that only positions things gets `pointerEvents: 'none'`, its interactive children `'auto'`.
- Put a drag on the element that contains the buttons, not on a sibling drawn over them.

## Removing the sample

Delete `src/features/encore`, `routes/encore`, `public/art/encore`, its line in `registry.ts` and its rows in
`CREDITS.md`. These tests walk through it and need another feature: `encore`, `arrival`, `snap`, `small-phone`,
`wide-window`, `unit/encore` and `unit/sizes`.
