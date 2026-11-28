# Veo prompts — black, sharp versions of every site video

Use these in **Google Flow** to regenerate the site's clips on **pure black** with **sharp detail**.

## Why the first set came out soft and brown

- **Brown:** the style asked for a "warm ink-black" background (#0F0E0C) plus "volumetric haze". Veo rendered both as brown fog.
- **Soft:** "shallow depth of field" blurs most of the frame. AgentDock and LexiAssist suffered most.
- **Fix:** pure #000000 background, no haze or fog, deep focus with everything sharp, and higher-quality model settings.

## Settings (every clip)

1. **Still image first:** aspect ratio **16:9**, highest quality setting.
2. **Video:** **Frames to Video**
   - Start frame: your still. End frame: the same still, so it loops seamlessly.
   - Model: **Veo 3.1 (Quality), not Lite.** Lite is the main cause of softness.
   - Resolution: **1080p**, or **4K** if offered. Silent.
3. Make 2–3 takes per scene and keep the sharpest one.

## Add to the end of every image prompt

```text
Pure black background (#000000), completely black and empty around the subject — no fog, no haze, no smoke, no vignette, no floor glow, no gradient. Deep focus: every element tack-sharp and crisp, fine lines perfectly clean, high detail, studio-quality render, 16:9. Bone-white luminous lines (#EDE8DF); signal-orange (#FF6A3D) only on tiny highlights. Minimal, centered, generous empty black space. No readable text, letters, numbers, logos, people, screens, blue or purple tones.
```

## Add to the end of every video prompt

```text
Locked-off shot with an extremely slow push-in. Background stays pure black (#000000) the entire time — no fog, haze, smoke or glow spreading into the background. Everything stays in sharp focus; no motion blur, no depth-of-field blur. Calm, minimal, unhurried motion; nothing transforms into new objects. Orange only on the small highlights. Silent: no music, no sound effects, no voice. No text, letters, logos, people, lens flares, camera shake, flicker or cuts. The shot ends exactly as it began, for a seamless loop.
```

---

## 01 Hero: Verified signal

**Image:** A loose translucent sphere woven from thousands of hair-thin glowing filaments, floating in pure black, a few tiny orange nodes inside, perfectly centered, filling about 60% of the frame height.

**Video:** The filament sphere gently breathes, expanding and contracting by a few percent. Tiny orange pulses travel along the threads from node to node; occasionally a thin, crisp ring of light closes around a node, as if a step is verified, then the pulse moves on.

## 02 PaperLens: claims traced to evidence

**Image:** A few crisp, thin, translucent blank sheets of paper floating in layered depth, faint highlighted bands across them, sharp hairline threads running from the bands to small glowing anchor points arranged like a citation graph beside them.

**Video:** One by one, the highlighted bands on the floating sheets softly glow; a thin thread of light travels from each band to its anchor point, and a tiny orange ring closes around the anchor as it connects. The sheets drift almost imperceptibly.

## 03 AgentDock: sandboxed, approval-gated runs

**Image:** A neat row of five clear glass cubes with crisp, bright edges floating in pure black, each a sealed sandbox with sharp internal grid lines, a thin glowing gate frame at the end of the row, a small orange light beside the first cube. No floor and no reflections.

**Video:** The small orange light slips into one glass cube and circles inside it three times; the cube's edges brighten once. The light moves to the gate frame and waits; a thin crisp ring closes around the gate like an approval, and the light passes through. The other cubes stay sealed and still.

## 04 LexiAssist: dense text made readable and spoken

**Image:** On the left, a dense block of tiny crisp abstract glyph-like marks (not readable letters); on the right, the same marks arranged into a few wide, calm, evenly spaced lines; below them a sharp, thin sound-wave line.

**Video:** The dense block of marks gently loosens and drifts to the right, settling into wide, evenly spaced lines. As each line settles, the sound-wave line beneath it ripples with a single orange crest, like the text being read aloud.

## 05 DeepVision Suite: where the model looks

**Image:** A few simple matte geometric objects (a sphere, a cone, a cube) on a dark table edge, crisply lit, beside a small grid of sharp feature-map tiles floating like a contact sheet. Pure black surroundings.

**Video:** A warm amber-orange heat glow slowly blooms over the single object the model focuses on, like an attention map, then gently fades. The feature-map tiles light up one by one in sequence, as if each layer of the network is being inspected.

## 06 AI Labs: critic marks flaws; repair resolves them

**Image:** An empty floating picture frame with crisp edges in pure black, a small lens-shaped critic eye hovering beside it, and a thin sharp loop path of light running from the frame back to its starting point.

**Video:** A soft abstract image gradually forms inside the frame. The lens drifts across it and marks two small flaws with tiny crisp orange rings. A light travels along the loop path back to the frame, and the marked areas quietly resolve. The loop glows once and settles.

## 07 Open source: contributions merging upstream

**Image:** Several thick, calm, crisp luminous threads flowing horizontally across pure black like large projects, with a few thin sharp threads reaching toward them from one small central node.

**Video:** Thin threads of light extend from the central node and gently merge into the thick flowing threads; at each merge point a small soft sage-green glow (#9DBF95) settles, like a merged contribution.

## 08 Research: flagging the outlier output

**Image:** A steady horizontal stream of tiny crisp glowing particles flowing through pure black, passing through a thin, sharp vertical frame of light that acts as a detector.

**Video:** The particle stream flows calmly through the detector frame. Now and then a single particle flickers unnaturally; a thin crisp orange ring closes around it and gently lifts it out of the stream, while the rest flows on clean and steady.

## 09 Contact: a connection being made

**Image:** A single thin, sharp luminous horizon line across pure black with one small bright node at its center and lots of empty black space above.

**Video:** Faint crisp threads slowly converge from both edges toward the central node along the horizon line; when they meet, the node glows warm orange once, like a connection being made, then softly settles.

---

## When you have the new clips

Save them anywhere (Downloads is fine) and send the paths. They'll be processed the same way as before:

- Veo watermark removed.
- Graded to true black.
- Encoded as 1080p scroll versions and seamless loops.
- Posters regenerated.
