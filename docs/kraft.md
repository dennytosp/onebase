# kraft

An app for people who love art, clothes and things made by hand. You look, you keep what moves you in a paper
bag, you meet the people who made it and swap with those in the same room. No server: the bag lives on the phone.

## The story

**Everything you love goes in the bag.** The whole app happens inside one kraft paper bag, seen from below: its
four walls frame every first look, the seal closes it, and receipts, stamps and barcodes are how it answers you.
Red Anton is the ink of a stamp, Space Mono the type of a till, paper the ground.

## Flow

| Moment  | What you see                                                                                                      | What moves                                                                                            |
| ------- | ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Launch  | A shut bag with the red seal                                                                                      | The walls part; the seal sinks                                                                        |
| Welcome | A photograph framed by the bag's walls, a receipt tucked at the bottom printing three slips: Look, Keep, Meet     | Each slip feeds up from the till; double taps are ignored while it feeds                              |
| Sign in | "Make my bag" pulls the receipt out: it grows into the full sheet, the form prints on it                          | The receipt is the sheet: measured, then sprung from its box to the screen                            |
| Stamped | A red WELCOME stamp lands over your handle                                                                        | The stamp pops; the bag shuts and opens again on the gallery                                          |
| Gallery | Works at their own shapes in columns, a bag on each                                                               | Tapping the bag inks a BAGGED stamp in place; tapping it again takes it out                           |
| A work  | The tile grows into the picture, a paper slip rises with who made it, Message, Bag it and the receipt of the work | One frame scaled to the tile's shape, the picture inside counter-scaled: it never stretches           |
| Drops   | Posters of shows and releases with a huge red countdown on a paper slip                                           | Remind me drops a SET stamp; the detail is the system sheet                                           |
| Nearby  | Your handle stamped in the middle of rings; people in the room arrive as photos on the rings                      | One clock drives every ring; a peer stamps in; tapping one opens a sheet to swap a work from your bag |
| Chat    | Makers and clubs; their lines on receipt paper, yours in ink                                                      | The system push; the composer rides the keyboard                                                      |
| Bag     | Your receipt: name, handle, what you are here for, a barcode, and the works you kept                              | Kept works open with the same morph; Close my bag shuts the cover and returns to the welcome          |

Chat lines can carry a work from the bag as a card that opens the work; makers answer after a typing pause (all
local, derived from what you sent, so it survives a reload). A print is kept on the phone (documents folder on
iOS, a data URL on the web), credited as a reprint when it came from someone's work, and leads the gallery.

On iOS a reprint of a work shipped with the app cannot be cut into a file (the image manipulator reads only
`file://`), so the post keeps the source and a `cut` window that `Photo` and `PrintedPhoto` show it through,
outside the ink shader. Pages pushed over the tabs hide the tab bar (`hidesBottomBarWhenPushed`), and the Make
slip rides the keyboard from the system's keyboard events, which reach a full-screen modal where the keyboard
values do not.

Every one of these is native first: tabs are the system's, a thread is a push, details and swaps are sheets. The
only morphs are the ones where one thing becomes another: the bag opening, the receipt becoming the sheet, a tile
becoming the work.

## Low cost by design

- **No server.** The account, the bag, reminders and sent lines are `One.Storage` on the phone
  (`src/services/store`). Nothing needs a password or an email.
- **Nearby is peer to peer.** `src/services/nearby/nearby.ts` holds the link: today a demo that simulates five
  people; a LAN link (Bonjour over the same Wi‑Fi) or Bluetooth LE plugs in behind the same `look` and `offer`.
- **Pictures are static files** under `public/art/kraft`, each with a 360 px copy for the grid. Any static host or
  CDN serves them; a later catalogue can be one JSON file.
- When the app needs to sync between phones, a small serverless store per person is enough: the screens read
  through `#services` and never know where the data lives.

## Checks

`bun run verify` runs lint, the rules, types, the unit tests of the pure math (masonry, hero flight, handles,
countdown dates, rings, chat) and the screen tests headless; `bun run test:web` runs the screen tests in Chromium,
including the welcome taps; `bun run e2e` walks a new person through the compiled iOS build.
