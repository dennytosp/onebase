# Motion

How to build what [design.md](design.md) asks for. Decide the transition first, then pick the driver.

## Pick the transition

| A page that                 | Gets                                                    |
| --------------------------- | ------------------------------------------------------- |
| Is one of the main areas    | A tab of `<Tabs />` in `routes/(tabs)`                  |
| Goes deeper                 | `presentation: 'card'` on the `Stack`: the system push  |
| Creates or picks something  | `presentation: 'sheet'` with `sheetAllowedDetents`      |
| Must be finished or closed  | `presentation: 'fullScreenModal'`                       |
| Grows out of a tapped photo | A morph over a `transparentModal`, written for that app |

Add the page to `src/app/navigator.tsx` with its presentation. Look the options up in
`.one/docs/components-Stack.md` and `components-Presentations.md`.

## Pick the driver

| The motion                     | Use                                                        |
| ------------------------------ | ---------------------------------------------------------- |
| Press feedback                 | CSS `:active`, already inside `Pressable`                  |
| A drag                         | `useGesture` writing a `Value`, settled with `springTo`    |
| Something tied to scrolling    | `scrollOffset` on `UI.Scroll`, then `useInterpolate`       |
| A state flipping on and off    | `useToggleValue(on)`                                       |
| A shape becoming another shape | `UI.Canvas` with the progress in a signal                  |
| Ambient loops                  | `Values.timeline`, stopped on unmount and in Reduce Motion |

## Springs

| Name    | Feels like            | For                                   |
| ------- | --------------------- | ------------------------------------- |
| `snap`  | Settled, no overshoot | Carousels, segments, dragged sheets   |
| `quick` | Immediate             | Small controls                        |
| `morph` | Settled, like iOS     | Shape changes, shared elements        |
| `heavy` | Weight                | Full-screen surfaces                  |
| `pop`   | A little bounce       | A like, a badge, a count that arrives |

Retune them in `springs.ts` to the reference, so every screen keeps one tempo. Pass the release velocity on:
`springTo(target, 'snap', velocity)`. A drag that loses its speed when the finger lifts feels broken, even at
120 fps.

## Rules

- **Everything can be interrupted.** A gesture starts by calling `stopAnimation()` and reading where the value
  is now, not where it was going.
- **One value, many outputs.** Derive every property of a transition from a single progress, so the parts cannot
  drift apart.
- **Edges resist.** Use `bounded()` past the first and last item.
- **Haptics mark events.** A tick when the chosen item changes, a thud when something lands. Never on every frame.
- **Leave faster than you came.** Exits take about two thirds of the entrance.
- **Respect Reduce Motion.** Ambient loops read `useReducedMotion()` and stay still; morphs become crossfades.

## Building a morph

When a morph is the right answer, these keep it clean:

1. **One element travels.** Hide the source when the flight starts and reveal the target when it lands, so two
   copies never show at once.
2. **Measure both ends after layout.** The flight goes from the source's frame on screen to the target's frame,
   read once the target page has laid out.
3. **Match the geometry.** Corners, crop and aspect ratio change continuously; one progress value drives all of
   them.
4. **The way back is the same way.** Closing runs the progress back to 0 into the source's current frame, which
   may have scrolled.
5. **Interrupting turns it round.** A tap or a drag mid-flight reverses from where it is.

## The launch

The launch screen is a shut paper bag with the seal on it (`assets/mark.svg`). The app draws the same shut bag on
the same spot (`src/app/bag-cover.tsx`), lets the still screen go, and parts the four walls onto the gallery. Signed
out, it hands over to the welcome, whose walls are the same walls: nothing moves at the seam. Signing in shuts the
cover again and parts it on the gallery; closing the bag in the Bag tab does the reverse. With Reduce Motion on the
screens simply appear. The full story is in [kraft](kraft.md).

## A canvas is one frame late

`motion` follows a value at once. A canvas redraws in the frame after its signal changed. Moving the two together
looks fine on a flick and wrong on a slow drag: the edge runs ahead of what it belongs to. Pick one of these, in
this order:

1. **Draw it once and move the drawing.** Put a still canvas in a clipping box and let `motion` move the box.
2. **Draw everything that touches in one canvas.**
3. **Let the rider wait** a frame, so it changes in the frame in which the canvas shows it.

A canvas may still change color, weight or figures while `motion` moves it. Nobody can see those late.
