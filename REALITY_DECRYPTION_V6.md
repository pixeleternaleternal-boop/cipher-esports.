# Cipher // Reality Decryption (V6)

## Implemented sequence
1. Black screen, digital cipher characters and the first glow.
2. Code cloud moves around the original isolated C emblem, with two rotating hexagonal reactor rings.
3. `DECRYPTING REALITY...` changes to `DECRYPTION COMPLETE`.
4. Canvas particles converge toward the **actual on-screen bounding boxes** of the home page title, logo, buttons, status chip and hero copy. Text-shaped particle targets are sampled from an offscreen canvas. The logo is sampled from its transparent image when loaded.
5. Background transitions from black to light gray, then the Canvas fades to transparent, exposing the real interactive homepage beneath it. This is not a pre-rendered video or a fake static page.

## Implementation details
- Source: `components/IntroSequence.tsx`.
- The homepage marks target elements using `data-decrypt-target` in `app/page.tsx`; the header logo is marked in `components/Shell.tsx`.
- Animation: Canvas 2D, `requestAnimationFrame`, target sampling, cubic easing.
- Desktop: up to 1,800 glyph particles. Mid-size: 1,000. Mobile: 420.
- Intro length: approximately 4.8 seconds. One time per browser tab session.
- Skip: button or Escape. Replay: footer `REPLAY INTRO` button.
- Reduced motion: intro is skipped automatically.
- No sound/autoplay audio.
- The original Cipher emblem is kept in `public/cipher-mark.png` with transparent background.

## Test status
- TSX/TypeScript syntax transpilation: passed.
- CSS parse: passed.
- ZIP integrity: passed.
- Full Next.js production build and actual browser FPS/visual inspection: **not verified** in this environment because dependency installation was incomplete. Test on Windows before deployment.
- Supabase setup is still needed for persistent forms and member dashboards.

## Suggested manual checks
1. Extract in a fresh folder and run `start.bat`.
2. First visit: watch all five phases and confirm the code resolves into the homepage, not a cut to another screen.
3. Replay via footer; test Skip and Escape.
4. Test at 1440px desktop, 768px tablet and 390px mobile.
5. Test Windows reduced-motion accessibility setting.
6. Check CPU load, dropped frames and browser console. If needed, lower particle counts in `IntroSequence.tsx`.

Visual in this file was generated with Microsoft Copilot. The transparent C emblem was generated using the user-provided Cipher logo as reference.
