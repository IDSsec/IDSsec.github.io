# IDSec website

The website of IDSec, the security group at the NUS Institute of Data Science. Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4, with Prisma + SQLite behind the People page and the admin area.

The look is "liquid glass": translucent glass cards floating on soft colour blobs, Inter throughout, pill-shaped controls.

## Run

Needs **Node.js 20.9 or newer** (Next.js 16). With nvm: `nvm install 22 && nvm use 22`. Check with `node -v`.

First time on a machine:

```bash
npm install
# create .env — see Backend & database > Setup below
npx prisma migrate dev   # create the local database
npm run db:seed          # load the members from prisma/members.json
npm run dev              # http://localhost:3000
```

After that, `npm run dev` is all you need. Add `-- -H 0.0.0.0` to open the site from another device on the network; stop it with Ctrl+C.

Home, Projects, Publications and Join work without a database. People and `/admin` read it — see [Backend & database](#backend--database).

After `git pull`:

- `package.json` changed → `npm install`
- `prisma/members.json` changed → `npm run db:seed` (adds and updates members; a member removed from the file has to be deleted in `/admin` or Prisma Studio)
- a new folder under `prisma/migrations/` → `npx prisma migrate dev`

If a style change in `globals.css` does not show up, stop the dev server and start it again — the dev server sometimes keeps serving the old stylesheet. If port 3000 is taken, Next.js picks the next free port and prints it.

```bash
npm run build && npm run start   # production build
npm run lint
```

`AGENTS.md` matters if you change code: this Next.js version differs from older ones, and the matching docs ship in `node_modules/next/dist/docs/`.

## Pages

| Route           | Content |
|-----------------|---------|
| `/`             | IDSec name graphic beside the group intro, research overview figure, News, highlighted research, selected papers |
| `/projects`     | The two research directions with all their topics, highlighted research, ongoing and completed projects |
| `/publications` | Every paper from `paper.bib`, grouped into Published / Preprints and by year; search by title, author, venue, year or tag; type filter; BIB popover with copy |
| `/people`       | Principal Investigator → Research Staff (post-docs, RAs) → Students (PhD, Master) → Interns & Visiting Students → Alumni, read live from the database |
| `/join`         | Open positions and what to send |
| `/admin`        | Password-protected member management (create / edit / delete, photo upload) |

## Screenshots

Retake them with `node scripts/screenshots.mjs` while `npm run dev` is running (needs Chrome or Edge; the admin shots need `ADMIN_PASSWORD` in `.env`).

### Home `/`

![Home](docs/screenshots/home.jpg)

### Projects `/projects`

![Projects](docs/screenshots/projects.jpg)

### Publications `/publications`

![Publications](docs/screenshots/publications.jpg)

### People `/people`

![People](docs/screenshots/people.jpg)

### Join Us `/join`

![Join Us](docs/screenshots/join.jpg)

### Dark mode

Toggle with the moon / sun button in the navigation bar; the choice is remembered. The dark theme is derived from the light one by the same colour formulas and has not had a design pass of its own.

![Home (dark)](docs/screenshots/home-dark.jpg)

### Admin

`/admin/login` → password login. `/admin` lists every member with Edit / Delete; `/admin/people/new` creates one with photo upload, research directions and personal links. The admin pages keep their original layout and pick up the new colours.

| Login | Member list |
|---|---|
| ![Admin login](docs/screenshots/admin-login.jpg) | ![Admin list](docs/screenshots/admin-list.jpg) |

![Admin form](docs/screenshots/admin-form.jpg)

## Design

Everything visual is in `src/app/globals.css`.

**Colour.** Five base colours at the top of the file drive every other colour, mixed in oklab. Change the five and the whole site follows.

| Token | Value | Role |
|---|---|---|
| `--ink` | `#010303` | Text, icons, the dark glass of the active nav item |
| `--primary` | `#f5a774` | Warm blob behind the glass; source of the small-label colour |
| `--accent` | `#e9ba9b` | Blob, pointer glow, button hover ring, the dot in the wordmark |
| `--mid` | `#7b9a9c` | Blob; source of muted text and divider lines |
| `--light` | `#a6b0b1` | Source of all neutrals (page ground, paper, placeholders) |

`--primary` and `--accent` are too light for text; use `--ink`, `--muted` or `--primary-ink` for anything that is read.

**Glass.** Three classes carry the material:

| Class | Use |
|---|---|
| `.lg` | Glass card: translucent fill, backdrop blur, edge highlights; lifts on hover. Add `.lg-still` for panels that should not lift, `.lg-dark` for the dark variant. |
| `.lg-btn` | Pill button, nav item or chip. Variants `.is-active` (current), `.is-cta` (main action); sizes `.lg-btn-sm`, `.lg-btn-md`, `.lg-btn-nav`, `.lg-btn-icon`. |
| `.lg-row` | A row inside a glass panel that tints on hover (news items, papers, member tiles). |

Long lists use one glass panel with plain rows inside rather than a glass card per item — backdrop blur is costly, and nested glass looks muddy.

**Background.** `layout.tsx` wraps the page in `.lg-page` with a `.lg-backdrop` (the colour blobs, which scroll with the page) and a `.lg-glow` that follows the pointer. `GlassPointer` feeds the pointer position to both the glow and the highlight on whichever card is hovered; it does nothing when the visitor prefers reduced motion.

**Type.** Inter (400 / 500 / 600 / 700) via `next/font`. Helper classes: `.page-title`, `.section-title`, `.feature-title`, `.lead`, `.eyebrow`.

**Pictures.** `MediaSlot` shows an image when one is set and a quiet placeholder of the same size when it is not, so a missing figure never breaks a layout.

## Where the content lives

| Content | File |
|---|---|
| News | `src/data/news.ts` |
| Research directions and topics | `src/data/research.ts` |
| Highlighted research (home) | `src/data/highlights.ts` |
| Projects | `src/data/projects.ts` |
| Publications | `public/paper.bib` |
| Members | the database, seeded from `prisma/members.json` |
| Open positions | `src/app/join/page.tsx` |
| Shapes of all of the above | `src/lib/types.ts` |

### Publications

`public/paper.bib` is parsed on the server. arXiv entries (or `@misc` / `@unpublished`) are listed under **Preprints**, everything else under **Published**. Optional extra fields per entry:

| Field | Effect |
|---|---|
| `highlight={true}` | Show under "Selected papers" on the home page. With no flagged entries, the newest published papers are shown. |
| `pdf={...}` | PDF link. arXiv entries get one automatically. |
| `code={...}` | Code link. |
| `image={/images/papers/<file>}` | Preview figure. Without it a "Paper figure" placeholder holds the space. |

These four fields are stripped from the BibTeX a visitor copies.

Preview figures are Figure 1 of each paper, cut from the PDF with `scripts/paper-figure.py` (needs `pip install pymupdf`):

```bash
python scripts/paper-figure.py paper.pdf fig.png          # finds the "Figure 1" caption and renders the figure above it
python scripts/paper-figure.py paper.pdf fig.png images   # anchor on embedded raster images if the auto crop grabs text
```

Save the result as `public/images/papers/<bibkey>.webp` (about 1000 px wide) and reference it with `image={...}`.

### Images

- **Home graphics**: `public/images/idsec-acronym.webp` (name graphic) and `public/images/idsec-research-loop.webp` (research overview). Both have transparent backgrounds; in dark mode they sit on a light plate so the dark lettering stays readable.
- **Highlighted research and projects**: set `image` on the entry (`/images/projects/...`). Entries without one show a placeholder.
- **Member photos**: the seed links `public/images/people/<id>.jpg` automatically; the admin form can upload one too. Initials are shown when there is no photo. To prepare photos, run `scripts/crop-photos.sh <folder>` for face-centred 400px squares (macOS, uses Vision face detection).
- `public/images/group.jpg` is left over from the previous design and is no longer shown.

Source documents (member sheets, research-area notes, original images, saved pages) are kept locally in `DOCUMENTS/`, which is git-ignored.

## Backend & database

- **Database**: SQLite via Prisma (`prisma/schema.prisma`, file `prisma/dev.db`). Switch to Postgres by changing `provider` and `DATABASE_URL`.
- **Modes**
  - Visitor: public pages and `GET /api/people` are read-only, no login.
  - Admin: log in at `/admin/login` with `ADMIN_PASSWORD`, then manage members at `/admin` (create / edit / delete, photo upload, links, research directions, position).

### Setup

Create `.env` in the project root (it is git-ignored, and there is no example file to copy):

```bash
DATABASE_URL="file:./dev.db"
ADMIN_PASSWORD="choose-a-password"
SESSION_SECRET="a-long-random-string"
# UPLOAD_DIR="uploads"   # optional: where uploaded photos are stored
```

Then:

```bash
npx prisma migrate dev   # create the database
npm run db:seed          # load the members from prisma/members.json
npm run dev
```

`npm install` runs `prisma generate` for you. If TypeScript complains that `@prisma/client` has no exports, run `npx prisma generate` again. `npm run db:studio` opens Prisma Studio for direct table editing.

`.env` and `prisma/dev.db` are not in git, so a fresh clone or a new git worktree needs this setup before People or `/admin` will load.

### REST API

| Method | Path                | Auth  | Purpose              |
|--------|---------------------|-------|----------------------|
| GET    | /api/people         | none  | list members         |
| GET    | /api/people/:id     | none  | one member           |
| POST   | /api/people         | admin | create               |
| PUT    | /api/people/:id     | admin | update               |
| DELETE | /api/people/:id     | admin | delete               |
| POST   | /api/upload         | admin | upload a photo (jpg/png/webp/gif ≤5 MB) → `{ url }` |
| GET    | /api/files/:name    | none  | serve an uploaded photo |
| POST   | /api/auth/login     | —     | `{ password }` → sets session cookie (7 days) |
| POST   | /api/auth/logout    | —     | clears the cookie    |

Member body: `{ name, role, title, photo?, interests: string[] | "a, b", bio?, joined?: "YYYY-MM-DD", links?: { homepage, email, scholar, github, linkedin, twitter }, sortOrder? }`.
Roles: `professor | postdoc | phd | master | ra | intern | alumni`.

Members are listed by the date they joined (earliest first); undated members go last. Uploaded photos are stored in `uploads/` unless `UPLOAD_DIR` says otherwise.
