# Performance

The budget is 8.3 ms per frame, on a compiled build. Development builds run JavaScript with debug
checks, so never judge smoothness there.

## Rules that keep the budget

1. Bind values to `motion`. `useCurrent` in a component that moves is a render per frame.
2. Derive with `useInterpolate` and `Values.*`. They run in the native value engine. `useDerive` runs
   JavaScript, so keep it for what the operators cannot say.
3. Blur ahead of time. `scripts/art.ts` writes a blurred copy of every picture. Live blur is for glass
   over moving content, at most two surfaces on screen.
4. Keep a `Sketch` as small as the shape it draws. Build paints once with `lazy()`.
5. Ship artwork near its display size. Guard rejects files above 400 KB.
6. Long lists use `UI.VirtualList`. Carousels mount only the cards that can be seen.
7. Clip with `overflow: hidden` and a radius on one wrapper, not on every child.
8. Decoration on a screen that can be left open rests within a minute. While anything moves, every frame
   draws the whole screen. `iterations: Infinity` is for a state still going on: loading, playing.

## Measure

```sh
bun run ios:release
one profile --udid <simulator> --bundle-id com.dennytosp.onebase --duration 5
```

Interact during the capture. Look at dropped frames and main-thread time first, then at the React
commits: a drag should show none. Put the numbers in the pull request.

The simulator draws at 60 Hz and uses the Mac's GPU. It finds wasted JavaScript and layout work; a
phone has the last word on frame rate.

## Reading a capture

- It counts only if its worst stall has the app at work. A long gap at 5% CPU is the host taking the simulator
  off the processor. Measure one feature at a time, with nothing else running on the Mac.
- Hold slow drags, flicks and every transition of the screen in it.
- Work in the middle of a movement is the worst. Mounting the next card when a flick ends loses frames while the
  cards still glide. Mount what a gesture can reach before it starts.
