# V11: 10-second cinematic web intro

Implemented in the homepage as a browser Canvas animation, not a rendered 4K video.
- 0-2s: dark metallic glyph field and virtual macro camera glide.
- 2-5s: streaming glyph motion with camera tracking.
- 5-8s: glyphs settle into a sampled mask of the **original complete logo image**, with a restrained virtual orbit.
- 8-10s: virtual dolly-out, original logo image fades in at center, soft sweep and still hold.
- Original `/cipher-logo.jpg` is used unchanged as the final image, including its text, colors and proportions.
- Homepage refresh/replay, Skip/Escape and reduced-motion bypass are retained.

Limitations: Browser Canvas 2D approximates depth; this is not true volumetric 3D or a 4K encoded video. The final image is original, but intermediate letter placement is an artistic approximation. No live browser visual test or production build completed here because npm dependencies are unavailable.
