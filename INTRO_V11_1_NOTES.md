# V11.1 intro fixes
- Final image now uses an alpha-transparent full logo PNG (C + CIPHER ESPORTS FCDS), no rectangular backdrop.
- Added a pre-hydration dark cover for the homepage, preventing the page from flashing before the intro mounts.
- Cover is released when the intro begins or is skipped/completed; reduced-motion bypass also releases it.
- Preserved the 10-second sequence, refresh replay, skip, and full website files.
- The transparent logo asset was AI-assisted; visual comparison against the original should be done before production use.
- Full Next.js build and browser visual tests were not possible in this environment.
- Visual in this file was generated with Microsoft Copilot.
