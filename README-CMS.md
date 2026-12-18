# Mehman Indisk Restaurang — CMS version (admin panel)

This folder is the CMS-ready version of the website. Design is unchanged.
The menu is no longer hardcoded in `index.html`; it is data:

- `menu.json` — all 50 lunch dish entries (Mon–Fri × 10), 3 extras,
  opening hours and contact info, extracted exactly from the old page.
- `cms-config.js` — where the Sanity project ID goes (empty = local mode).
- `menu-render.js` — renders the menu. Data order: **Sanity → menu.json →
  embedded fallback in index.html**. The menu never renders blank.
- `sanity/schemas/` — Sanity Studio schemas (`dish`, `extraItem`, `siteSettings`).
- `sanity/seed.ndjson` — the current menu ready to import into Sanity
  (50 dishes + 3 extras + 1 site settings document).

Until Sanity is connected, the site simply uses `menu.json`. To change the
menu in local mode, edit `menu.json` and push to GitHub (see below).

## Run locally

```bash
cd cms-version
python3 -m http.server 8000
# open http://localhost:8000
```

(Use a local server, not `file://`, so `menu.json` can be fetched.
Even on `file://` the embedded fallback still shows the menu.)

## One-time Sanity setup (free plan is enough)

1. **Create the project** — Rakib or the client creates a free account at
   https://www.sanity.io and a project named e.g. "Mehman Restaurang"
   with dataset `production` (public). Whoever owns the account should
   ideally be the client; Rakib is then invited as Administrator.
2. **Invite people** — sanity.io/manage → project → Members:
   - Client → **Editor** (can edit/publish menu, cannot break settings)
   - Rakib → **Administrator** (full control, can also fix things)
   Each person logs in with their own email/Google — no shared password.
3. **Create the Studio** (the admin panel) on Rakib's computer:
   ```bash
   npm create sanity@latest
   # choose: use existing project, dataset production, clean project
   ```
   Then copy this folder's `sanity/schemas/` into the Studio project's
   `schemaTypes/` folder and register them in `sanity.config.js`:
   ```js
   import {schemaTypes} from './schemaTypes'
   // ...
   schema: {types: schemaTypes},
   ```
4. **Import the current menu** (from the Studio project folder):
   ```bash
   npx sanity dataset import /path/to/cms-version/sanity/seed.ndjson production
   ```
   Photos are not in the seed; each dish keeps its built-in `imagePath`
   (e.g. `img/dish-tandoori.jpg`) until someone uploads a photo in Studio.
5. **Deploy the Studio** so the client can open it from anywhere:
   ```bash
   npx sanity deploy
   # pick a hostname, e.g. mehman-restaurang -> https://mehman-restaurang.sanity.studio
   ```
   Give that link to the client. That is their admin panel.
6. **Allow the website to read Sanity** — sanity.io/manage → project →
   API → CORS origins → add:
   - `https://abu-bakar-rakib.github.io`
   - `https://mehman.se` (after the domain is connected)
   - `http://localhost:8000` (for local testing)
7. **Connect the website** — open `cms-config.js`, paste the Project ID
   from sanity.io/manage into `projectId`, commit and push to GitHub.
   Done: the live site now reads the menu from Sanity.

No token/secret ever goes in the website code. The site only reads
published content from the public dataset.

## How updates reach the live site

- **Content (menu, prices, photos, hours):** client or Rakib edits in
  Sanity Studio → **Publish**. The website fetches the latest published
  content every time it is opened, so the change is live immediately.
  No upload, no redeploy, domain unchanged.
  - New dish: Studio → Lunch dish → create, fill EN/SV name, price,
    weekday, number/sort order, photo → Publish.
  - Hide a dish temporarily: turn off "Available" → Publish.
  - Note: dishes served every weekday exist once per weekday
    (Mon–Fri), so a price change for an everyday dish means editing
    its 5 weekday entries. This matches the printed per-day menu.
- **Design/code (layout, colours, new section):** Rakib edits files,
  pushes to the `main` branch of the GitHub repo, GitHub Pages
  redeploys automatically in about 1–2 minutes. Domain unchanged.

## Going live with this version

This folder is a local demo for review. When Rakib approves it, copy its
contents (index.html, menu.json, cms-config.js, menu-render.js, img/)
into the `mehman-website` GitHub repo and push to `main`. The `sanity/`
folder and this README can also live in the repo; they do not affect
the website. Keep `menu.json` in the repo as the automatic fallback.
