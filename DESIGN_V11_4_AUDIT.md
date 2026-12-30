# V11.4 critical design review

## Issues found from code review
1. The desktop title was sized up to 202px and shifted by negative margins, creating a high risk of clipping at 1024-1400px.
2. Logo could reach 62vw and collide with both title and secondary copy.
3. At the 1024px breakpoint, the desktop two-column treatment could be too cramped.
4. Mobile logo stage had a large minimum height, causing excessive empty vertical space.
5. Supporting copy and buttons needed predictable layering and line-height.

## Fixes
- Reduced and bounded desktop title size, controlled leftward overlap with transform rather than an unstable negative margin.
- Adjusted emblem width, max size, and z-index to keep the emblem above part of the title but below actionable content.
- Added a 1024-1330px tuning breakpoint and compact phone rules.
- Reduced mobile stage height and tuned text/CTA spacing.
- Preserved existing intro, logo, page routes and backend.

## Verification
- ZIP integrity checked. Full browser layout and production Next.js build not verified due to missing dependencies.
