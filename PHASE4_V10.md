# V10 Phase 4 - Page Morphing

Implemented:
- New `components/intro/PageMorph.ts` samples live homepage DOM elements marked `data-decrypt-target` (hero title, buttons, statement, chip, C logo).
- Converts their visible geometry into a low-resolution mask and selects up to 750 target coordinates (260 mobile).
- Glyphs move from the central pulse field to the sampled positions, then dissolve as the background transitions from black to light gray.
- The logo construction and pulse remain connected. Refresh/replay/skip/reduced-motion behaviors remain in the lifecycle.

Limitations: This is **coordinate-based visual reconstruction**, not literal conversion of particles into DOM nodes. Exact final-frame continuity, resize during intro, browser performance, and accessibility review are still Phase 5-7 work.

Checks: syntax parse passed, ZIP integrity passed. Full build and live browser rendering not verified.
