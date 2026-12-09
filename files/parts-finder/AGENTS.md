
# Interchange Parts Finder — rules for every change

## Data is the source of truth
- The data files in this repo are verified by hand. Never edit,
  "fix", regroup, or re-derive fitment data. If the display looks
  wrong, fix the display code, not the data.
- Never invent a fitment, torque figure, socket size, or spec.
  Where data is missing, show nothing (or "Not listed in the data"),
  never a guess.
- "Check first" / uncertain entries stay flagged. Never present an
  uncertain fit as confirmed.
- Stats shown on the site (vehicles, parts, verified) must come
  from the data files, never typed in by hand.

## Makes and picker
- Separate makes stay separate and properly labelled: Acura is not
  Honda, Ram is not Dodge, Plymouth is its own make, Infiniti is
  not Nissan, Vauxhall is its own brand. Cross-reference donors
  across makes instead of merging entries.
- The picker shows exactly the generations in the data — no extra
  generations, no shifted years, no missing ones. Every generation
  in the data must be pickable end to end.
- Nothing on the site should be hard to find: pull guides sit in
  the finder under the donor cars, text stays readable (no muted
  grey on dark), Browse / Junkyard Favorites / Roadmap live in the
  hamburger menu.

## Fitment meaning
- Interchange means direct bolt-on with no modifications. Swaps
  are a separate section and are never shown as a direct fit.
- A vehicle with no parts does not belong in the picker; it can
  still appear as a donor where a part genuinely fits.

## Before saying done
- After any data refresh, check the finder actually shows the new
  data (pick a changed car and a part with a pull guide), check
  the stats match the data, and check search lands on the right
  make. A deploy that didn't apply the change is not done.

