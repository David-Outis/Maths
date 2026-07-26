# Drillhouse — Mental Math Practice

A single-page site for practicing squares, cubes, percentages, primes,
fraction simplification, times tables, and mixed speed calc — plus a
Study tab with reference tables. Pure HTML/CSS/JS, installable as an app
on Android via PWA support.

## Files in this folder
- `index.html` — the whole app shell
- `app.js` — all question logic, quiz flow, study tables
- `manifest.json` — makes the site installable (name, icons, colors)
- `sw.js` — service worker, caches the app so it works offline once opened
- `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` — app icons

**Keep all 7 files together at the root of the same folder** — don't rename
or move them, since `index.html` links to the others by relative path.

---

## Step-by-step: upload to GitHub Pages

### 1. Create a GitHub account (skip if you have one)
Go to github.com → Sign up.

### 2. Create a new repository
1. Click the **+** icon top-right → **New repository**.
2. Name it something like `drillhouse`.
3. Set it to **Public**.
4. Click **Create repository**.

### 3. Upload the files
1. On your new repo's page, click **Add file → Upload files**.
2. Drag in all 7 files: `index.html`, `app.js`, `manifest.json`, `sw.js`,
   `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`.
3. Scroll down, click **Commit changes**.

### 4. Turn on GitHub Pages
1. In the repo, click **Settings** (top menu).
2. In the left sidebar, click **Pages**.
3. Under "Build and deployment" → **Source**, choose **Deploy from a branch**.
4. Under **Branch**, choose `main` and folder `/ (root)`, then click **Save**.
5. Wait ~1 minute. Refresh the Pages settings page — a banner will show your
   live URL: `https://<your-username>.github.io/drillhouse/`

That's it — the site is live and free, and stays live as long as the repo exists.

### Updating it later
Edit the file directly on GitHub (click the file → pencil icon → edit →
commit), or upload a replacement via **Add file → Upload files** again.
Pages redeploys automatically within a minute of every commit.

---

## Install it as an app on Android

Once the GitHub Pages link is live:

1. Open the link in **Chrome** on your Android phone.
2. Tap the **⋮** menu (top-right).
3. Tap **Add to Home screen** (Chrome may also show a banner **Install app** —
   either works).
4. Confirm the name (defaults to "Drillhouse") and tap **Add** / **Install**.
5. An app icon appears on your home screen. Opening it launches Drillhouse
   full-screen, with no browser address bar — like a native app.

Because of the service worker (`sw.js`), the app also keeps working without
internet once it's been opened at least once.

### Installing on iPhone (Safari), if needed
1. Open the link in Safari.
2. Tap the **Share** icon → **Add to Home Screen** → **Add**.

---

## Features
- Pick any combination of topics, or leave several checked for a mixed test
- Question count: 10 / 20 / 30 / 50
- Per-question countdown clock, or a whole-test countdown (5/10/15 min) with pause/resume
- Three difficulty tiers (Easy / Medium / Hard)
- Questions are generated fresh each run and de-duplicated within a session
- Study tab: squares 1–30, cubes 1–20, 20×20 times table, fraction→percent
  reference (thirds to fortieths), and all primes up to 1000
- Fully responsive, scales from phone to desktop
- Results screen with per-question review

## Editing question ranges / difficulty
Open `app.js` and look at the `TOPICS` object — each topic has a `ranges`
object keyed by `easy` / `medium` / `hard` and a `gen()` function that builds
one question. Adjust the numeric ranges there to make drills harder or easier.
