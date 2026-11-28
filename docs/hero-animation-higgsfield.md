# Hero animation — Higgsfield brief

A seamless background loop for the hero. It should fit the site that's already there: warm ink `#0F0E0C`, bone text `#EDE8DF`, one signal-orange accent (`#FF6A3D`), Instrument Serif headings, and the "grounded, verified AI systems" story.

**Concept: "Verified Signal".** A dark, slowly breathing lattice of fine luminous threads, loosely shaped like a sphere, like a neural or agent graph seen from inside. Small signal-orange pulses travel node to node along the threads. Now and then a pulse reaches a node and a thin ring closes around it, as if the step was checked before the signal moves on. That echoes the portfolio's themes: agents, retrieval, verification.

It plays inside the square "Fig. 01" frame in the hero, so compose it **square (1:1), centered, dim, and free of text**.

## Recommended run (best quality per credit)

**Step 1: key frame (image).** Generate one still first, so the video can start and end on the same frame and loop seamlessly.

- Model: any high-quality image model on Higgsfield, at 1:1.
- Prompt:

> Abstract macro visualization of a luminous neural lattice in deep black space, thousands of hair-thin glowing filaments woven into a loose translucent sphere, sparse nodes like tiny points of cold light, warm bone-white filaments (#EDE8DF) with rare signal-orange (#FF6A3D) highlights on warm ink black (#0F0E0C), subtle volumetric haze, shallow depth of field, ultra-minimal, elegant, editorial, high dynamic range, dark low-key lighting, generous even margin around the sphere, no text, no logos, no people, 1:1 square

**Step 2: loop (video).**

- Model: **Seedance 2.5** (`seedance_2_5`), mode `omni_reference`
- Media: the step-1 frame as both **`start_image` and `end_image`**. This is what makes it loop.
- Aspect ratio `1:1` · duration `8` s · resolution `1080p` · `generate_audio: false`
- Do a `draft: true` run first (480p, cheap), then finalize the one you like with `draft_job_id`.
- Prompt:

> Slow, hypnotic, seamless loop. The luminous filament lattice gently breathes, expanding and contracting by a few percent. Small signal-orange (#FF6A3D) light pulses travel along the threads from node to node in calm, deliberate paths. Occasionally a pulse arrives at a node and a thin, precise ring of light closes around it, then the pulse continues. Very slow push-in camera drift with subtle parallax between near and far filaments. Motion is smooth, minimal and meditative, never flashy. Colors stay strictly warm ink black and bone white, with orange used only for the pulses. The final frame matches the first frame exactly. No text, no logos, no people, no lens flares, no fast motion, no color shifts.

**Alternative:** for a more cinematic, film-grade look, use **Cinema Studio Video 3.0** (`cinematic_studio_3_0`), 1080p, 8 s, genre `auto`, with the same start and end image and prompt. It costs more credits.

**Avoid:** blue or purple tints, neon, gradient washes, text or UI overlays, fast cuts, strobing. These clash with the editorial dark style and with reduced-motion users.

## Drop-in integration

1. Export **MP4 (H.264)**, plus a **WebM** if you can. Keep it under about 4 MB by trimming bitrate; it plays at 35% opacity, so heavy compression won't show.
2. Save the files as `public/hero-loop.mp4`, `public/hero-loop.webm`, and `public/hero-loop-poster.jpg` (the step-1 frame).
3. In `components/hero.tsx`, replace `<SentientSphere />` inside the Fig. 01 frame with:

```tsx
{prefersReducedMotion ? (
  <img src="/hero-loop-poster.jpg" alt="" className="h-full w-full object-cover" />
) : (
  <video
    className="h-full w-full object-cover"
    autoPlay
    muted
    loop
    playsInline
    preload="metadata"
    poster="/hero-loop-poster.jpg"
    aria-hidden="true"
  >
    <source src="/hero-loop.webm" type="video/webm" />
    <source src="/hero-loop.mp4" type="video/mp4" />
  </video>
)}
```

Also change the figure caption to `Fig. 01 — Verified signal` / `Loop · 8s`.
