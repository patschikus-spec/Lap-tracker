# Lap Tracker

A stopwatch for timing several participants at once. Set how many people are
racing and how many laps they need, then record every lap from a single screen.

No build step, no dependencies — open `index.html` in a browser, or serve the
folder over HTTP (`python3 -m http.server`) if you want the saved-results
storage to persist between visits.

## What it does

**Setup** — pick the number of participants (1–20), the goal lap count, and
name everyone.

**Race** — one screen with the running clock and a card per participant. Tap a
card to record a lap; keys `1`–`9` do the same, and `Space` starts/pauses.
Each card shows laps done vs. the goal, the last lap time, and a progress bar.

**3 second cooldown** — after a lap is recorded, that participant's card is
disabled for 3 seconds and shows a countdown, so a double tap can't add a
phantom lap. The cooldown is per participant: everyone else can still lap
during it. It counts race time, so pausing the clock pauses the cooldown too.

**Results** — shown automatically once everyone reaches the goal, or on demand
via *Finish now*. Standings are ranked by laps completed and then total time,
with best and average lap per participant, followed by a table of every
individual lap (lap time and elapsed time).

**Saving** — name a result and save it. Saved results are listed on the setup
screen, where they can be reopened, exported to CSV, or deleted.

## Details worth knowing

- Results are stored in the browser's `localStorage` under
  `lapTracker.saved.v1`, so they live on the device, in that browser only. Use
  *Export CSV* for anything you need to keep elsewhere.
- The session in progress is autosaved as well: reloading the page mid-race
  restores the laps and the clock (a running clock keeps counting across the
  reload). *Discard* throws it away.
- The clock uses `performance.now()`, so it isn't affected by system clock
  changes. Lap times are recorded to the millisecond and displayed to 1/100 s.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Markup for the three screens (setup, race, results) |
| `styles.css` | Styling |
| `app.js` | Timer, lap recording, cooldown, persistence, CSV export |
