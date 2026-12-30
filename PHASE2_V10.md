# V10 Phase 2 - Logo Construction

Implemented step by step:
1. New `components/intro/LogoConstruction.tsx` scene renderer uses the actual transparent Cipher C image as the silhouette source.
2. Samples the image alpha into points, which move from controlled radial positions to their final locations with staggered easing.
3. Fades the exact original logo over the assembled silhouette to preserve the supplied identity.
4. Integrated the V10 lifecycle and engine into `Shell.tsx`, replacing V9 as the active intro.
5. Responsive canvas resolution (capped DPR), Skip/Escape, replay, refresh, and reduced motion handling.

The `pulse`, `morph`, and `reveal` scene slots are placeholders until phases 3-5. The reveal currently fades to a pale color and closes; **true page morphing is not implemented yet**.

QA: TS/TSX syntax parse passed. ZIP integrity checked. Full Next.js build and browser visual/performance test not completed.
