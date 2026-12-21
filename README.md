# Nhat Linh Portfolio — interactive desk

A static site. No build step, no dependencies, no backend.
Everything needed to deploy is inside this folder.

---

## Preview locally

Double-click **`PREVIEW.bat`**. It starts a small local server (`node tools/serve.js 5173`) and opens the page. Close the black window to stop it.

If Node is not installed it opens `index.html` directly — though `fetch()` progress bars in Visual Design / POSM fall back to plain `<img>` loading under `file://`.

## Deploy

> **Trước khi push / deploy:** kiểm tra `TODO-truoc-khi-deploy.md` (tối ưu các ảnh JPG dài còn lại ở Visual Design / POSM, thay 3 project demo còn lại, dọn thư mục `draft/` và ảnh `_intro` không còn dùng, kiểm tra trên điện thoại).

Upload the **contents of this folder** to any static host. There is nothing to build or install.

- `PREVIEW.bat`, `tools/`, `README.md`, `TODO-truoc-khi-deploy.md` are for local preview/docs (harmless if left out of a static upload).
- `image/` (gitignored) and `draft/` hold source/draft artwork and are not served by the site.
- **Netlify / Vercel** — drag or point the buildless site at this folder.
- **GitHub Pages** — commit and point Pages at the repo/folder.
- **Any web host** — upload by FTP.

Server requirement: `.avif` must be served as `image/avif` (for the CRT grille) and `.webp` / `.mp4` / `.ttf` with standard MIME types.

---

## Where things live

```
Webdesk to deploy/
├── index.html          page shell, menu bar, CRT mini-desktop template, panels & modals
├── PREVIEW.bat         local preview launcher (not needed once deployed)
├── README.md           this file
├── TODO-truoc-khi-deploy.md  pre-deploy checklist (Vietnamese)
├── css/
│   ├── mini.css        the machine inside the CRT (classic Windows chrome)
│   ├── styles.css      the page around it (menu bar, HUD, panel, xpPreview, robot, mailer, hub, LED)
│   ├── work.css        the shelf every gallery on the desk opens into (bento, landing, reel, zoom)
│   ├── swarm.css       the AI flow live wireframe-build window
│   └── flow.css        the workflow board, and the traces wiring it together
├── js/
│   ├── hitmap.js       generated — per-pixel hit map, do not hand-edit
│   ├── mini.js         the mini desktop: icons, windows, right-click menu
│   ├── work.js         the shelf: every category, board, landing, reel, AI flow & photography
│   ├── swarm.js        the AI flow crew cursors + wireframe-to-screenshot reveal
│   ├── flow.js         the workflow: six components, one per stage of the work
│   ├── contacts.js     every way to reach you, and the address app.js mails to
│   ├── app.js          the desk: hotspots, zoom, lamp, cursors, menu bar, xpPreview, tour, mailer
│   └── robot.js        the animated green robot eyes on the little AI Mac
├── tools/serve.js      tiny static preview server with Content-Length & no-store
└── assets/
    ├── favicon.svg     site icon
    ├── scene/          the 15 desk layers + note-portfolio decoration
    ├── AI/             the little Mac (AI.png) and its shadow (Shadow.png)
    ├── board/          the wall board (board.png) and its shadow (bong.png)
    ├── desktop/        CRT wallpaper, app icons, CRT grille (.avif), Freelancer cup logos
    ├── fonts/          self-hosted Archia (Light, Regular, Medium, DemiBold, Bold)
    ├── work/           project shots, boards, landings, reels (per category)
    ├── photos/         the camera's shots — flat, no subfolders (currently empty)
    └── cursors/        the five pointer shapes
```

Source material that is **not** part of the running site — PSDs, PNG originals, icon packs — lives one level up in `../_source (not deployed)/`, plus raw brand/visual drop-ins inside gitignored `image/`.

---

## Editing

| Want to change | Edit |
| --- | --- |
| Shelf categories, projects, boards, landings, reels | `WORK` & `*_BOARD` at the top of `js/work.js` |
| What a project says, dates, tools, links | `time`, `meta`, `tools`, `desc`, `links` on that project in `WORK` |
| AI flow wireframe drawings or cursor crew | `CREW` and `WIRES` in `js/swarm.js` |
| AI Mac robot screen box or expressions | `SCREEN` and `MOODS` in `js/robot.js` |
| Workflow stages and components | `STEPS` at the top of `js/flow.js` |
| Your name, role, and availability | `ME` at the top of `js/contacts.js` |
| Any contact address or social handle | `CHANNELS` in `js/contacts.js` |
| Your email address | `CHANNELS` in `js/contacts.js` — **not** `app.js` |
| Desk objects, Profile bio/education, Experience timeline | `ITEMS` at the top of `js/app.js` |
| Top menu bar links and icons | `MENU` and `MENU_ICONS` in `js/app.js` |
| A section's name on the labels layer | that object's `title` in `ITEMS` |
| Where a label sits / shared label | `tagAt: {x, y}` / `tagAs: 'Name'` on that object in `ITEMS` |
| Pointer shapes / order | `CURSORS` in `js/app.js` |
| Mini-desktop icon layout & window contents | `ICONS` and `WINDOWS` at the top of `js/mini.js` |
| CRT texture strength | `.mini__crt::before` in `css/mini.css` |
| How far the monitor zooms | `ZOOM_FILL` in `js/app.js` |
| In-place tile zoom speed / scale | `ZOOM` and `EASE` in `js/work.js` |
| Power-LED brightness / rhythm | `.led` in `css/styles.css` |

### Images & media

Desk scene layers and the XP wallpaper ship as **WebP q90** (~0.9 MB for the desk scene itself). PNG originals live outside this folder in `../_source (not deployed)/_png-originals/`.

Things that deliberately stay PNG:
- `assets/scene/desktop_0000_monitor-2.png` — the screen cutout mask (alpha defines the CRT glass edge).
- `assets/desktop/icon-*.png` and `assets/cursors/*.png` — pixel art.
- `assets/AI/AI.png`, `assets/AI/Shadow.png`, `assets/board/board.png`, `assets/board/bong.png`.

Inside `assets/work/`:
- **Branding** uses `.jpg` tiles arranged on exact per-brand bento coordinates (`*_BOARD` in `js/work.js`).
- **Visual Design** & **POSM & Event** use tall 2400px-wide composite `.jpg` or `.webp` files (with `parts` splitting when taller than WebP's 16,383px limit, e.g. `fsel/1a.webp` + `1b.webp`).
- **Motion Graphic & 3D** and **Freelancer** use `.mp4` clips and `.webp` renders/stills laid out in justified rows (`buildReel()`).

### The shelf (`js/work.js`)

Every gallery on the desk — the four upright books, the horizontal Freelancer book, the little AI Mac, and the camera — opens into `#work`. Depending on category config, a shelf renders one of five layouts:

1. **Bento boards (`Branding`)** — 12 brands (`Percept`, `Asterox`, `Material Band`, `FSEL`, `FSEL Japan`, `Gốm và mình`, `Dingli`, `Broker by Trade (BBT)`, `Alpha Media`, `Parro.mood19`, `PL shopet`, `Khoi`). Each project sets `frame: 'bento'` and its own `board` constant (`PERCEPT_BOARD`, `ASTEROX_BOARD`, etc.) so every tile keeps its exact aspect ratio and position by percentage. `infoInList: true` moves project descriptions into the left sidebar under the selected project name, keeping the right pane as pure board showcase.
2. **Landing pages (`Visual Design`, `POSM & Event`)** — `layout: 'landing'` + `bare: true`. Each project is a tall composite page loaded with a real byte-progress bar (`loadWithProgress()`) and `decode()` before reveal. `parts` stacks multi-file landings (overlapping 32 source rows per cut via `clip-path`, or stacked cleanly with `plain: true`). `time`, `desc`, and `links` open in the left list (`.work__itemInfo`); `bare: true` keeps projects without `shots` blank until artwork lands (currently `Apogee profile` in POSM).
3. **Justified reel (`Motion Graphic & 3D`, `Freelancer 2020 — 2026`)** — `media` + optional `rows` rendered via `buildReel()`. Supports muted `.mp4` loops (auto-played/paused on screen via `IntersectionObserver`), `.webp` stills, `yt` YouTube cards, `ig` Instagram embeds, and `text` intro cards (used by Freelancer with `logo-cup-light.svg` and `intro-bg.jpg`). Freelancer hides `.work__head` via CSS and keeps a floating close button.
4. **AI flow (`ai`)** — `layout: 'swarm'` + `infoInList: true`. Driven by `js/swarm.js`: four named cursors (`Linh`, `Claude`, `Codex`, `Gemini`) draw a wireframe of the site on a `1440 × 1000` canvas, then wipe in the full-page screenshot and auto-scroll down it. Projects with `link` get a `Visit site ↗` button in the browser chrome and list.
5. **Flat numbered pile (`Photography`)** — `folder: 'assets/photos'`, `shots: 24`, waiting for `01.webp`, `02.webp`, … in `assets/photos/`.

**In-place tile zoom:** Clicking any loaded `.work__tile` zooms `1.6×` (`ZOOM = 1.6`, `EASE = 0.14`) smoothly around the pointer inside the tile rather than opening the lightbox (lightbox code remains in `js/work.js` if ever needed again).

### The workflow diagram (`js/flow.js`)

The PC case opens six components wired as one signal path (`STEPS` in `js/flow.js`): PSU → RAM → CPU → GPU → Cooling → SSD. **It is a diagram, not a panel** — floating directly on the blurred desk (`css/flow.css`). Three load-bearing rules in `css/flow.css`:
- The serpentine (01→02→03 across, down, 04→05→06 back) places the bottom row in descending columns while keeping DOM order 1..6.
- Hover growth applies to `.flow__body`, not the button, so the pseudo-element trace lines do not stretch past their gaps.
- Space above/below the board is reserved in `rem` for floating hover copy; `--art` scales down on short viewports.

> The step `desc` and `spec` values in `js/flow.js` are still **drafts** — rewrite them in your own voice before calling copy final.

### Menu bar, labels layer & wall board

- **Top-left menu bar (`#homebar`)** — `Nhat Linh`, `Work ▾` (7 shelves), `About ▾` (Profile, Experience, Workflow), direct `Contact`, **Labels** switch (`L` key), and **Lights** toggle. On screens `≤ 900px`, labels collapse to icons only.
- **Labels layer** — off by default (`role="switch"`). Books share one `tagAs: 'Portfolio'` pill. Labels sit outside `.scene` (`z-index: 560`) so dimming or lamp-off never hides them.
- **Wall board (`Not sure where to click?`)** — clicking the board on the wall runs `runTour()`, sweeping a soft gold outline across all 11 selectable objects from left to right.

### Profile, Experience & Phone

- **Monitor (`Profile`)** — clicking opens `.panel` with bio, toolkit chips, and education facts from CV/LinkedIn, while zooming into the CRT mini-desktop (`js/mini.js`).
- **Calendar (`Experience`)** — opens `.panel` with a 7-role timeline (2021 – now); hovering/focusing a role updates the large `#xpPreview` card in the centre-left of the screen with that company's project image and summary.
- **Phone (`Contact`) & Sticky note (`Contact for a job`)** — `ME` and `CHANNELS` live in `js/contacts.js` (single source of truth for email, phone, Zalo, LinkedIn, Instagram). The sticky note reads `window.CONTACT_EMAIL` for its `mailto:` form.

### Adding objects or images later

- Never put gallery/project images inside `ITEMS` (`js/app.js`) — everything in `ITEMS` preloads before the desk appears. Put project media in `WORK` (`js/work.js`) or `WINDOWS` (`js/mini.js`).
- `ITEMS` coordinates use the **4096 × 2287** canvas grid (`js/mini.js` uses **906 × 702**).
- Do not reorder `ITEMS` or change `x`/`y`/`w`/`h` without regenerating `js/hitmap.js`.

---

## Current placeholders / gaps

- **Photography (`assets/photos/`)** — folder is empty; `shots: 24` in `js/work.js` is a placeholder count.
- **Visual Design** — 3 of 16 projects (`Koichi Studio`, `Parro.mood`, `Koji Ezy`) still use `DEMO_LANDING` images and placeholder dates/descriptions.
- **Branding** — 8 of 12 projects have `desc: ''`; `FSEL`, `FSEL Japan`, `Gốm và mình`, and `Khoi` still have earlier draft descriptions (and unused `meta`/`tools` hidden by `infoInList: true`).
- **Motion Graphic & 3D** — `FSA Light finding light` has an Instagram embed only; `3D animation` has a YouTube link only; `Parro.mood19` has no `meta`/`desc`; `3D Modeling` uses draft `meta`/`desc`.
- **POSM & Event** — `Apogee profile` has no artwork or description yet (hidden by `bare: true`).
- **AI flow** — `8digit tools — Social Studio` has `shots: 0` (wireframe only, no screenshot yet).
- **Workflow (`js/flow.js`)** — all 6 step descriptions are still drafts.
