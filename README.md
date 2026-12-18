# Exile — The System

A personal leveling system for Android (installable PWA). Each day the System issues quests that train four stats. Clearing quests raises those stats, and higher stats make the next quests harder.

| Stat | Trained by |
|---|---|
| **STR** Strength | push-ups, squats, sit-ups, plank, lunges, pull-ups, dips |
| **END** Endurance | running, walking, burpees, jumping jacks, jump rope, cycling |
| **INT** Intelligence | reading, focused study, language practice, journaling, puzzles |
| **RES** Resilience | meditation, cold showers, no social media, water, stretching; **+1 per cleared day**, **lost on failed days** |

## How it works
- **Daily quest:** one quest per stat plus one bonus quest. Clear all of them before the reset to earn bonus XP, +1 RES and +1 streak.
- **Assessment:** on first run you enter your best push-ups, squats, sit-ups, plank and run. Daily targets start from those (half of it for running) and STR/END start higher. Untested exercises get a cautious estimate, and 0 takes an exercise out of the pool. Retake it any time from **Status → Profile**.
- **Profile:** optional height and weight, stored only on the device.
- **Progression:** each quest's target = baseline + growth × (stat − starting stat), scaled by difficulty. Each completed quest gives its stat +1 and XP.
- **Penalty:** a missed day resets your streak, costs RES, and adds a doubled **penalty quest** to the next day.
- **Levels and ranks:** E → D (Lv 10) → C (20) → B (35) → A (50) → S (75). Each level up gives 2 ability points.
- **Extras:** 1 reroll per day, 1 rest day per 7 days (keeps your streak), built-in timer for timed quests, titles, a 16-week history heatmap, custom quests, and JSON export/import.

All data stays on the device (localStorage). Export a backup from **System → Save data**.

## Run locally
```bash
node server.js
```
Open http://localhost:5173. The server also prints a LAN address you can open from your phone on the same Wi-Fi.

## Host it and install on Android
Offline mode and proper install need HTTPS. Every push to `main` builds and deploys the app to GitHub Pages (`.github/workflows/pages.yml`). One-time setup: in the repository, **Settings → Pages → Source → GitHub Actions**.

Open the Pages link in Chrome on Android, then ⋮ → **Add to Home screen / Install app**.

Saves belong to the web address, so a new address starts from zero; use Export/Import to move them.

To get a real APK for the Play Store, put the hosted URL into https://www.pwabuilder.com. It wraps the PWA as a Trusted Web Activity.

## Files
- `index.html`, `styles.css`, `app.js`: the app (no build step, no dependencies)
- `sw.js`: offline cache (`tools/build-site.js` versions it automatically)
- `manifest.webmanifest`, `icons/`: install metadata (regenerate icons with `node tools/make-icons.js`)
