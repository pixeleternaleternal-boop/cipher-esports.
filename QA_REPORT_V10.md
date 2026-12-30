# Cipher Esports V10 - Phase 7 QA report

## Executed checks
- 21 static/integration assertions in `qa-v10.cjs`: PASS. Includes required files, active V10 component, five scenes, home target markers, skip/replay/reduced-motion wiring, pulse/morph wiring, CSS parsing and Windows launcher command.
- TypeScript/TSX syntax parse: PASS (23 files, 0 syntax failures). This is **not** TypeScript type-checking.
- ZIP integrity: PASS.
- Original C logo image and `start.bat`: present in archive.

## Not verified / blockers
- `npm run build`: NOT RUN SUCCESSFULLY. Next.js package is not installed in this execution environment (`node_modules/.bin/next` missing). This is an environment limitation, not proof that the app builds.
- Browser visuals: NOT TESTED. No browser rendering or animation screenshots captured.
- Actual FPS and memory: NOT MEASURED. The frame meter is instrumentation only.
- Windows `start.bat`: NOT EXECUTED on Windows. Static inspection only.
- Supabase login, roles, data persistence and all other public/admin workflows: NOT END-TO-END TESTED.
- Keyboard focus trapping and screen-reader behavior: NOT AUDITED. Escape/Skip and reduced-motion conditions are present in code only.

## Release decision
**Candidate build, not production certified.** Complete `npm install`, `npm run build`, Chrome/Edge mobile and desktop animation QA, and Supabase E2E checks before production deployment.

## Reproduce on Windows
1. Extract the ZIP to a new directory.
2. Double-click `start.bat`; Node.js and internet for first install required.
3. Open http://localhost:3000 and refresh with F5; intro should replay.
4. Test Skip, Escape, Replay Intro, navigation and Windows reduced-motion setting.
5. In a terminal run `npm run build` and `node qa-v10.cjs`; save any errors.
