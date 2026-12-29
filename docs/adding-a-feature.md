# Adding a feature

1. **Start from the reference.** Ask the owner for one if the request has none. Write down in one sentence what the
   person gets done here. If it needs two sentences, it is two features.
2. **Decide the flow before any screen.** Which screens, how each is reached and left: a tab, a push, a sheet, a
   modal or, for a photo, a morph. [design.md](design.md) has the table; [motion.md](motion.md) the options.
3. **Set the theme from the reference** the first time: `palette`, `type`, `space`, `radius` and `springs` in
   `src/shared`. Keep the names, change the values.
4. **Create the folder** `src/features/<slug>` with `<name>-screen.tsx`, `use-<name>-screen.ts` and what it needs
   of `components/`, `hooks/`, `lib/`, `data.ts` and `theme.ts`. All logic starts in the hook; the screen calls it
   and draws.
5. **Add the route.** A tab goes in `routes/(tabs)/` and in `src/features/home/tabs.ts`. Any other page gets
   `routes/<slug>/index.tsx`:

   ```tsx
   export { TideScreen as default } from '../../src/features/tide'
   ```

   and a line with its presentation in `src/app/navigator.tsx`.
6. **Pictures**, if it has any: free license or the owner's own, a line in `CREDITS.md`, and

   ```sh
   bun scripts/art.ts ~/raw/<slug> <slug>
   ```

7. **Test it.** Unit tests for the math in `lib/`, and a `tests/<slug>.one.test.ts` that opens the route and walks
   its main path. The headless lanes do not draw the system tab bar; a test that taps it runs on `web` or `ios`.
   What only the compiled app shows (the system's bars, the launch, a sheet) goes in `e2e/<slug>.e2e.ts`, written
   with `getByRole`, `getByTestId` and `expect`, never `agent.act`: a run must not need a model.
8. **Walk through every state** of [design.md](design.md): empty, loading, error, long text, light and dark, the
   smallest and the largest phone, a desktop window with `bun run web` and `bun run macos`.
9. **Check it by hand on a release build:** drag fast, drag slowly, reverse mid-flight, tap twice, turn Reduce
   Motion on. Record it and look at the frames before you say it works.

## Invisible layers take touches

Whatever is drawn last gets the tap, even if it is transparent. A wrapper around floating elements or the area of
a drag easily lies over a button.

- A wrapper that only positions things gets `pointerEvents: 'none'`, its interactive children `'auto'`.
- Put a drag on the element that contains the buttons, not on a sibling drawn over them.
