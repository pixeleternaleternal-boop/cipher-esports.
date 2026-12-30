# Cipher Esports | FCDS

A Next.js 15 + TypeScript + Supabase starter implementation with original supplied logo, bilingual navigation, public pages, join/contact forms, member login, role-aware administration, and SQL schema.

## Run locally (Windows PowerShell)
1. Install Node.js 20+.
2. Extract ZIP, open a terminal in `cipher-esports`.
3. `npm install`
4. `Copy-Item .env.example .env.local`
5. Create a Supabase project. Paste `sql/schema.sql` into its SQL Editor and run it.
6. Fill `.env.local` with Supabase URL, publishable/anon key, and **secret service role key**. NEVER expose service key in browser or Git.
7. `npm run dev` then open http://localhost:3000.
8. Create a user from Supabase Authentication > Users, then insert that user's UUID into `profiles` as `president` (see SQL comment).
9. Login at `/login` and manage records at `/dashboard`.

## Important scope and limitations
- No invented names, match results, sponsors or statistics. Empty states are intentional.
- Arabic is the default; navigation toggles English, but not every body paragraph is fully translated yet.
- Public pages, CRUD UI, and server-side authorization are implemented as a starter, not production audited.
- Full live countdown, brackets, lightbox, upload management, notification delivery, meeting calendar, advanced media galleries, training attendance tracking, moderation workflows, rate limiting/CAPTCHA and full bilingual CMS need further development.
- The logo is used as supplied JPEG. The original photo background is retained.
- Supabase free project can pause after inactivity; deploy only after security, accessibility and end-to-end tests.
- All private tables have RLS enabled, and no client-side direct write policies. Service role access occurs only in API routes.
- Public member records are publicly readable: never put private member data in `members`; keep it in protected tables.
- Do not store sensitive private notes in publicly readable content fields.

## Basic manual smoke test
- Browse `/`, `/about`, `/structure`, `/roster`, `/matches`, `/games`, `/news`, `/media`, `/join`, `/contact`.
- Toggle EN and verify menu and direction.
- Test mobile menu and reduced-motion mode.
- Without Supabase: join form should return a clear database configuration error, not pretend to save.
- With Supabase: submit join/contact and check rows; sign in; create/update/delete records; verify member cannot edit other users' tasks; verify anonymous access to `/api/admin/tasks` returns 403.

## Deployment
Deploy Next.js to a Node-compatible hosting provider; configure environment variables securely; set domain, TLS, backups, monitoring, and spam controls. Confirm Vercel plan eligibility if using Vercel.

## Assets
Original logo supplied by project owner. No third-party photography or artwork copied. External Google Fonts are loaded at runtime and can be self-hosted for production.

## Update: grayscale theme and Next.js client boundary fix
- The home page is now explicitly a Client Component. This prevents the Next.js runtime error about passing the `render` function from a Server Component into the client-only `Data` component.
- The primary palette is now charcoal, black, gray and white instead of blue/violet.
- To replace an older installation, extract the new ZIP into a fresh folder, then run `start.bat`. Do not reuse an old `.next` cache.

## Cipher // The System update
The design was reworked into an editorial black, metallic gray and off-white system. New features include a decoding hero headline, orbiting logo stage, live countdown when a scheduled match exists, match center, player roster cards with dynamic game filters, interactive org chart, game showcase with screenshots/credits, media lightbox, achievements archive, improved navigation and Command Center styling.

- For a **new** Supabase database, run `sql/schema.sql`.
- For a database set up using the **previous** version, run `sql/upgrade_v2.sql` instead. Do not rerun the old non-idempotent policies.
- Real names, photos, matches, games, sponsors and verified achievements are not included and must be added by an authorized administrator.
- Public pages work with honest empty states before content is entered. Join/contact persistence and member dashboard require Supabase credentials.
- This is not a fully audited production application. Rate limiting, email notifications, richer bilingual copy, calendar UI, upload workflows, automated e2e testing and a full deploy are still pending.
- No stock images were included. The isolated emblem PNG was derived from the user-supplied original JPEG.
- Syntax parsing of the TypeScript/TSX source passed. A full Next.js production build was not possible in the sandbox because npm dependency installation did not complete.

## V3: AAA / Command Center / Network / Match / Studio / Vault

New pages and components:
- `components/DeepFeatures.tsx`: AAA player cards with mouse tilt and glowing edges, dynamic roster filters, linked player dossier; interactive hexagonal organization network; Match Center with live status, countdown and round-based bracket; studio game showcases with cover, credits, trailer and play links; unlockable achievements archive with optional certificate links.
- `components/CommandCenter.tsx`: private operations dashboard with task Kanban, deadlines, council meetings and decisions, training schedule, committee projects and notifications.
- `sql/upgrade_v2.sql` now includes V3 migrations for existing projects. New projects use `sql/schema.sql` only.
- Public placeholders are intentional until the team adds verified player, tournament, game and achievement data.

### Content entry notes
- Player roster: `members` with `ign`, `name_ar`, `game`, `rank`, `role_game`, `photo_url`, `roster`, and optional `committee_slug`.
- Org chart: `committees.slug` must match `game-development`, `media`, `organization`, `supervision`; `members.committee_slug` and `committee_projects.committee_slug` must match those slugs. Leadership can use `president` and `council`.
- Matches: `status` values `upcoming`, `live`, `past`; use `round` (e.g. `Quarterfinal`, `Semifinal`, `Final`) and `bracket_position` to populate the bracket.
- Games: `screenshot_url`, `trailer_url`, `credits`, `genre`, `platforms`, `link_url`.
- Achievements: `title_ar`, `tournament`, `event_date`, `placement`, `image_url`, `evidence_url`.
- Notifications: president may create alerts for a user UUID, recipients can mark their own as read.

### Current limitations
- The bracket groups entered rounds but is not an automatic tournament advancement engine.
- Video trailers from third-party streaming services open in a new tab; direct MP4/WebM trailers play in the modal.
- Training attendance is a simple stored field, not yet per-player attendance records.
- Meetings are list-based rather than a calendar grid; notifications are stored in the database but not delivered by email or push.
- No real photos or team data were invented. Supabase credentials are required to activate persistence and private dashboard.

## V4 visual update: transparent logo + cinematic opening
- `public/cipher-mark.png` is a transparent tightly cropped emblem, without the gray photographic background or the wordmark. It is used in navigation, footer, hero and intro.
- The new intro is in `components/IntroSequence.tsx`: black boot screen, changing encrypted code, emblem reveal, radial white wipe into the real home page. It runs for approximately 3.15 seconds, is skippable, appears once per browser tab session, and is disabled for reduced-motion users.
- The hero has deeper metallic grayscale lighting, subtle circuit-like texture, concentric rings, improved contrast, and restrained motion. Existing public pages, roster, command center, database code and `start.bat` are retained.
- Visual in this file was generated with Microsoft Copilot. The isolated emblem PNG was generated from the original user-supplied Cipher logo as a visual asset; the original JPEG is also included for reference.
