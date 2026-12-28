# Design

How to get a screen right: the order of work, what to animate, the words for it, and the mistakes made
most often, each with its fix. It describes a way of working, not a look. Read it before drawing anything.

## The reference decides the look

- **The owner's reference is the design.** A pin, a screenshot, an app named in the request. When there is none,
  ask for one before drawing; taste invented from nothing has turned out weaker every time.
- **The theme here is a placeholder.** `palette`, `type`, `space`, `radius` and `springs` in `src/shared` are
  neutral starting values. Replace the values with what the reference shows and keep the names, so every screen
  reads one source. Never keep a value only because it was already there.
- **The code here is a base, not a template.** The three tabs show where things go, nothing more. Do not copy a
  screen, a component or an effect from this repo or from another app built on it (onemorph, bynear) into a new
  one. Build from the reference with One's native parts first, and write what is missing for this app.
- **Change it enough to be no copy.** Keep the feel and the kind of movement of the reference. Names, copy,
  pictures, icons and the exact layout become our own.

## Order of work: UX before UI

1. **The flow.** What the person wants to get done, which screens that takes and how each one is reached.
   Decide every transition here (see the table below), not after the screens exist.
2. **The native structure.** Tabs, stacks, sheets, menus, the header. One draws them with the system's own
   controls; that is most of what makes an app feel right.
3. **Layout and hierarchy.** One main thing per screen, one primary action. Check the smallest phone (375 × 667)
   and the largest (440 × 956), then a desktop window.
4. **Every state.** Empty, loading, an error, offline, a very long name, Vietnamese letters with stacked marks,
   the largest text size, light and dark.
5. **Motion last**, only where it explains what happened.
6. **Look at it on a release build.** Record it, step through the frames, drag slowly. Report what you saw, in
   numbers where you can, and nothing you did not check.

## Navigation: native first

| The person wants to             | Use                                                           |
| ------------------------------- | ------------------------------------------------------------- |
| Move between the main areas     | `<Tabs />`: the system tab bar, icon and name on every tab    |
| Go deeper: a post, a person     | A push on the `Stack`, back with the edge swipe               |
| Create or pick something        | A sheet with detents and a grabber, dragged down to cancel    |
| Pay, sign in, finish onboarding | A full-screen modal                                           |
| Act on one item                 | A context menu or the header's buttons, not a custom popover  |
| Open a photo full screen        | A morph from the tapped photo, the one place a morph is right |

Actions such as "New" belong in the header of the screen they act on, not in the tab bar. Reach for a custom
transition only when the system has nothing for it, and say why in the pull request.

## When to animate

Animate to explain a change: where something came from, where it went, that a tap was received. Do not animate
to decorate.

| Animate                                                 | Leave still                                                 |
| ------------------------------------------------------- | ----------------------------------------------------------- |
| Press feedback, at once on touch                        | Text and numbers that only changed value                    |
| A photo or a story opening from where it was tapped     | Every card, avatar and row becoming its page                |
| A sheet, a menu, a toast arriving and leaving           | Content while the person reads it                           |
| A drag following the finger and settling with its speed | Loops on a screen that can stay open: they rest in a minute |
| A state worth celebrating, once                         | Confetti or a bounce on ordinary taps                       |

Tempo: page and sheet transitions take about 0.35 to 0.45 s with no overshoot, as on iOS. Small controls answer
in under 0.25 s. Leaving takes about two thirds of arriving. If a motion makes the person wait, it is too slow.

## Words for motion

| Term                        | Means                                                                                    |
| --------------------------- | ---------------------------------------------------------------------------------------- |
| Morph, shared element, hero | One element travels from its place on one screen to its place on the next                |
| Matched geometry            | The traveling element keeps its frame, corners and crop continuous at every frame        |
| Zoom transition             | Apple's push in which the next page grows out of the tapped element and shrinks back     |
| Push / pop                  | The next page slides in from the trailing edge; the edge swipe takes it back             |
| Sheet, detent, grabber      | A card from the bottom that rests at set heights; the grabber shows it can be dragged    |
| Modal                       | A page over everything that has to be finished or closed                                 |
| Crossfade                   | One picture fades into another in place; wrong for an element that should travel         |
| Interruptible               | A new touch takes over a motion from where it is now, not where it was going             |
| Velocity handoff            | A spring starts with the speed the finger had when it let go                             |
| Spring / timing             | A spring settles by physics and can be interrupted smoothly; a timing runs a fixed curve |
| Overshoot                   | Going past the target and coming back; for a playful pop, never for a page               |
| Ease-out                    | Fast start, soft landing: the curve for things that arrive                               |
| Stagger                     | Items following each other by a few milliseconds; more than three steps reads as slow    |
| Rubber band                 | Resistance past the first or the last item                                               |
| Scrub                       | A motion tied to a scroll or a drag instead of to time                                   |

## Mistakes seen most often

| Mistake                                                       | Fix                                                                                       |
| ------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| A custom tab bar, menu or sheet that almost feels native      | Use the system's: `<Tabs />`, `Stack` presentations, native menus                         |
| Everything morphs, so nothing stands out                      | Morph only what becomes the hero of the next screen; push everything else                 |
| Two copies of the morphing element flash at the start or end  | Hide the source while one copy travels, show the target only once it has landed           |
| The element lands beside its place, or jumps at the end       | Measure the target after layout; morph between frames with the same crop and corners      |
| Page motion too slow, or bouncing                             | 0.35 to 0.45 s, critically damped (`morph`, `heavy`); overshoot only with `pop`           |
| A drag loses its speed when the finger lifts                  | Pass the release velocity to the spring                                                   |
| A motion cannot be interrupted                                | Start every gesture by stopping the value and reading where it is                         |
| `width`, `height` or `top` animated in a list                 | Animate `transform` and `opacity` only                                                    |
| A label jumps when it becomes selected                        | Keep its weight and size; change only color                                               |
| A title sits on its row with a hole under the group           | The room above a group equals the room below it                                           |
| Text cut on the smallest phone, or a mark lost over Ễ         | Test 375 × 667 and the largest text size; check the font's ascent with Vietnamese letters |
| A color hard-coded, so dark mode breaks                       | Every color from `palette`, a `light-dark()` pair                                         |
| A target smaller than 44 × 44 pt                              | Grow the touch area, not the drawing                                                      |
| A transparent layer over a button eats the tap                | `pointerEvents: 'none'` on wrappers that only position                                    |
| An effect on every tap                                        | One effect for a real event; a press needs only press feedback                            |
| A loop that never stops                                       | Ambient motion rests within a minute and respects Reduce Motion                           |
| "Fixed" reported from a development build or from a sub-agent | Check it yourself on a release build before saying it works                               |

## Pictures

- Real photographs with a free license and a line in [CREDITS.md](../CREDITS.md), or the owner's own. Generated
  pictures look generated and are not used.
- One mood per feature. The color of the screen follows the picture.

## Spacing

- Distances come from `space`. Screen margins are the same on both sides.
- The room above a group equals the room below it. Rows of one kind are equally far from each other.
- Check the opened states too, on the smallest and the largest phone.

## What to leave alone

A screen that already looks good is not redesigned. Asked to fix spacing, fix spacing.
