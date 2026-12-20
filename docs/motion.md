# Motion

## Pick the driver

| The motion                     | Use                                                  |
| ------------------------------ | ---------------------------------------------------- |
| Press feedback                 | CSS `:active`, already inside `Pressable`            |
| A drag or a carousel           | `useSnapPan`, or `useGesture` writing a `Value`      |
| Something tied to scrolling    | `scrollOffset` on `UI.Scroll`, then `useInterpolate` |
| A state flipping on and off    | `useToggleValue(on)`                                 |
| A shape becoming another shape | `Sketch` with the progress in `signals`              |
| A card becoming its page       | `Screen hero={…}`, see below                         |
| A picture becoming a detail    | `useHero` with `usePull`                             |
| A button that did something    | `ActionButton`, `SwapIcon`, `RollingNumber`          |
| Ambient loops                  | `Values.timeline`, stopped on unmount                |

## Springs

| Name     | Feels like            | For                            |
| -------- | --------------------- | ------------------------------ |
| `snap`   | Settled, no overshoot | Carousels, segments, sheets    |
| `quick`  | Immediate             | Small controls                 |
| `morph`  | Slight overshoot      | Shape changes, shared elements |
| `heavy`  | Weight                | Full-screen surfaces           |
| `arrive` | Calm, ends at an edge | A card growing into its page   |
| `leave`  | The same, quicker     | The page going back            |
| `pop`    | Bouncy                | Likes, badges, bubbles         |
| `tumble` | Loose, unhurried      | Many things thrown at once     |
| `slosh`  | Long and loose        | Liquid rocking after a shove   |

Pass the release velocity on: `springTo(target, 'snap', velocity)`. A drag that loses its speed when the
finger lifts feels broken, even at 120 fps.

## Rules

- **Everything can be interrupted.** A gesture starts by calling `stopAnimation()` and reading where
  the value is now, not where it was going.
- **One value, many outputs.** Derive every property of a transition from a single progress, so the
  parts cannot drift apart.
- **Edges resist.** Use `bounded()` past the first and last item.
- **Haptics mark events.** A tick when the centered item changes, a thud when something lands. Never
  on every frame.
- **Enter slow, leave fast.** Exits take about two thirds of the entrance.
- **Respect Reduce Motion.** Ambient loops read `useReducedMotion()` and stay still.

## From a card to its page

A card on the home screen calls `depart()` with its frame and its picture. The page that opens starts so small
that the same picture in it lies exactly on the card, and one value, `arrival`, takes it from there to the full
screen. Everything between the two ends is a straight line, so the pictures stay on each other the whole way.

A feature does two things for it: `cover` and `ratio` in `card.ts` name a picture the page shows first, and
`hero` on `Screen` says in which frame. `BackButton` runs the same value back to 0. Opened by a link, the page is
simply there and the button leads home.

## A canvas is one frame late

`motion` follows a value at once. A canvas redraws in the frame after its signal changed. Moving the two
together looks fine on a flick and wrong on a slow drag: the edge runs ahead of what it belongs to. Pick
one of these, in this order:

1. **Draw it once and move the drawing.** Lay a static `Sketch` inside a clipping box and let `motion`
   slide the box.
2. **Draw everything that touches in one canvas.** The whole launch screen is one.
3. **Let the rider wait.** `useInStep(value)` is a copy that changes in the frame in which the canvas
   shows it.

A canvas may still change color, weight or figures while `motion` moves it. Nobody can see those late.
