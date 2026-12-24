# Design

What the owner of this repo wants to see and feel. It was learned piece by piece while building onemorph, and
it decides when the other documents leave room. [motion.md](motion.md) says how to build it.

## First of all: smooth

Smoothness is the condition for everything else. A screen that looks right and stutters is not done. It is
judged by feel, with a slow finger: a drag of a few points shows every part that lags, slips or lands beside
its place. Look at the small elements too, not only at the big picture.

## Where an idea comes from

- **Start from a reference**, most often a Pinterest pin the owner sent, or one found next to it. Taste comes
  from looking; ideas invented from nothing turned out weaker.
- **Change it enough to be no copy.** Keep the beauty and the kind of movement. Names, copy, pictures, icons
  and layout become our own.
- **One idea per screen**, taken far enough to feel real.

## Pictures

- Real photographs with a free license and a line in [CREDITS.md](../CREDITS.md). Generated pictures look
  generated and are not used.
- One mood per feature. The color of the screen follows the picture.
- Gradients, meshes and shaders are welcome where they carry the idea, not as decoration. `Aura` is the mesh
  in `#shared`.

## Everything morphs

- **The card on the home screen becomes the page.** The same picture grows from the place it was tapped. A cut
  or a fade between two copies is wrong. `Screen hero={…}` does this.
- **A detail page grows out of its picture** as well. The zoom Apple uses suits one or two features, the others
  find their own way, but the picture always travels.
- **Leaving fits arriving.** A page goes back to where it came from, along the same way. Nothing just vanishes.
- **The launch is part of it.** The mark turns, morphs and opens the home screen.

## Tempo

Movement has to be seen. When in doubt it is too fast: slow it down until the eye can follow the shape, and no
further. Change the named spring in `springs.ts`, so that all screens keep one tempo.

## A tap has an answer

A button does not simply turn green. What it does depends on what the person did: it draws together while it
works, opens with a check, throws confetti for something worth celebrating, or sends its picture where it now
belongs. `ActionButton`, `SwapIcon`, `LikeButton`, `RollingNumber` and `Confetti` are there for it. Confetti is
for an event, not for every tap.

A screen with one trick feels short. Give it a few small things to do: keep, undo, rate, open, throw away.

## Swiping sideways

A row always stops with an item in its place, never in between. A short flick turns one page, a long one not
two, a small slow drag goes back. Use `useSnapPan` or `SnapRow`.

## Bottom tab bars

Icon **and** name, always visible, easy to read on any picture behind them. The highlight moves between the
tabs, it does not jump. No bar made of bare icons, no label that only shows when selected.

## Spacing

- Distances come from `space`. Screen margins are `space.lg` or `space.xl` on both sides.
- The room above a group equals the room below it. A row stuck to its title with a hole under it is the fault
  seen most often, on panels and sheets above all.
- Rows of one kind are equally far from each other.
- Check the opened states on the smallest and the largest phone, not only the first screen.

## What to leave alone

A screen that already looks good is not redesigned. Asked to fix spacing, fix spacing.
