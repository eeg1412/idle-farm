---
name: idle-farm-manor-owner-parts
description: Generate, align, composite, and QA new modular 2D paper-doll portrait parts (outfits, shoes, hairstyles, eyes, headwear, skin tones, and expression variants) for the Manor Owner (庄园主) portrait selector in Idle Farm (放置庄园). Use whenever the user asks to add new clothes, hats, hair, shoes, eyes, expressions, or seasonal costumes for the Idle Farm manor owner avatar, or asks to verify paper-doll layer alignment and compositing.
---

# idle-farm-manor-owner-parts

Create pixel-aligned, native-transparent 2D paper-doll components for the Idle Farm (放置庄园) Manor Owner dual-body avatar system, verify alignment programmatically, and pass visual QA before delivery.

## When to Use

- Adding new outfits (服装), shoes (鞋子), hairstyles (发型), eyes (眼睛), headwear (头饰), or seasonal costumes to the Idle Farm Manor Owner portrait selector.
- Creating new expression variants (表情差分: happy, surprised, angry, blush, wink) on the blank-face neutral base bodies.
- Adding new skin tones or verifying layer fusion for existing or newly drawn modular parts.

## Architecture & Asset Rules

All parts share an `832 x 1248 px` native transparent `RGBA` PNG canvas (`aspect_ratio="2:3"`), facing gentle 3/4 front-right (~5.5-head cozy anime farm RPG proportions, crisp dark-brown linework, warm cel-shading).

- **Dual-Body Shared-Head Layout**:
  - `body_a` (upright relaxed stance) and `body_b` (softer poised stance) share the exact same head coordinates (`head_top = 225`, `head_cx = 404`, `head_offset_px = [0, 0]`).
  - **Shared layers (generate 1 PNG total)**: `eyes`, `hair`, `headwear`, and `expression` variants work across BOTH `body_a` and `body_b` at `(0, 0)` offset.
  - **Body-bound layers (generate 2 PNGs: A-cut and B-cut)**: `body` (skin tones), `outfit`, and `shoes` must be generated separately for `body_a` and `body_b` because shoulder slope, waist taper, arm spacing, and foot stance differ.
- **Optional Dual-Layer Depth (`back` + `front`) for Headwear, Long Hair, and Outfits**:
  - Wide-brimmed hats, bonnets, rear visors, or ribboned headwear that wrap behind the head/hair use two `832 x 1248` transparent PNGs: `<id>_back.png` (`headwear_back`, rear brim underside / back ribbons) and `<id>.png` (`headwear_front`, crown / front brim / front ornaments). Simple surface headwear (clips, goggles, brimless caps) stays single-layer (`headwear_front` only). `headwear_front` is drawn over the hair and ears, so any part that belongs behind the ear, or any visible inside of the hat opening, MUST go to `<id>_back.png`, even on a brimless cap.
  - Long flowing hairstyles that drape behind the shoulders/torso use two `832 x 1248` transparent PNGs: `<id>_back.png` (`hair_back`, full continuous back hair behind the body/outfit with no body cutout hole) and `<id>.png` (`hair_front`, bangs, crown, and cheek/chest-framing front strands). Short hair or front-draped braids stay single-layer (`hair_front` only).
  - Dresses, flared skirts, capes, or garments that extend behind the near-side hanging arm use two body-bound `832 x 1248` transparent PNGs per body type:
    - `<id>.png` (`outfit_front`): bodice, neckline, sleeves, cuffs (for bell/flared sleeves, the front lit ruffle stays in `outfit_front`), and apron bib + waist belt / front bow.
    - `<id>_back.png` (`outfit_back`): skirt, apron skirt below the waist, back-waist large bow / rear ribbons, and any rear/underside cuff lining of bell sleeves that sits behind the arm.
    - Trousers, overalls, and narrow skirts that do not occlude the near-side arm stay single-layer (`outfit_front` only), unless a loose sleeve shows its inner cuff lining: that near-side lining needs `<id>_back.png` (see **Cuff Lining** in Step 2).
  - **Base-Body Arm Masks (`armMasks`) & `hideBaseArms` Hook**: `body_a` and `body_b` each maintain a full two-arm-and-hand alpha mask (`body_a_arms_mask` / `body_b_arms_mask`) plus a horizontal split threshold `frontMaxX` (`405` in `832 x 1248` source space; `220` in `470 x 1020` cropped runtime space), registered under top-level `armMasks` in `src/content/manor-owner.json`. Because the character faces 3/4 front-right, when an outfit defines `outfit_back` (and does not set `hideBaseArms: true`), the compositor extracts ONLY the near-side right arm/hand (`x < frontMaxX`, viewer's left) from the active skin's `body` via `destination-in` with `armMasks[bodyType]` and draws it directly between `outfit_back` and `outfit_front` (flat composite, no contact shadow), while the far-side left arm/hand (`x >= frontMaxX`, viewer's right) stays on the `body` layer behind `outfit_back` for 3/4 depth. Outfits that replace the base arm silhouette set optional `hideBaseArms: true` on the outfit entry so the compositor erases BOTH base arms across the full width from `body` via `destination-out` with `armMasks[bodyType]` and skips the near-side arm overlay.
- **Bundled Anchor Files**: Load `assets/anchors/body_a_porcelain.png` and `assets/anchors/body_b_porcelain.png` via `get_skill_resources` (or reference them from the workspace) before generating any part. Never use NPC reference sheets (such as `01-tasks.png`) as image references when generating clothing, hair, or headwear, because the image model will copy the NPC's uniform and accessories instead of creating original designs.

## Workflow

### Step 1: Load Bundled Anchors & Spec

Fetch the anchor files and reference spec using `get_skill_resources`:

- `assets/anchors/body_a_porcelain.png` (Master anchor for `body_a` and all `shared` head layers)
- `assets/anchors/body_b_porcelain.png` (Master anchor for `body_b` outfits, shoes, and skin tones)
- `assets/anchors/head_fit_short_hair.png` (`body_a` wearing short hair; second reference for fitted closed-crown caps, rim position only)
- `references/compositing_spec.md` (Full Z-order, safe crop boxes, and TypeScript Canvas 2D compositor)
- `scripts/split_outfit_layers.mjs` (Lossless pixel-level dual-layer outfit splitter with seam-safe overlap, Node.js + `sharp`)
- `scripts/verify_and_composite.mjs` (Automated RGBA audit and compositing QA script using Node.js + `sharp`)
- `scripts/check-outfit-fit.mjs` (Cuff / neckline fit check across Body A and Body B, plus 8x close-up export)

### Step 2: Generate Components with Nano Banana (`image_gen:generate_image`)

Always set `aspect_ratio="2:3"` and request an isolated modular paper-doll layer on a completely transparent background (`native transparent PNG, alpha=0 everywhere else`) with the mannequin completely removed.

1. **Shared Head Layers (`eyes`, `hair`, `headwear`, `expression`)**:
   - Pass ONLY `body_a_porcelain.png` in `image_references`, except for fitted closed-crown caps (see **Fitted-Cap References** below) and layer splits (when splitting an existing single-layer hat or long hair into `_back` and front PNGs, pass `[body_a_porcelain.png, original_part.png]` to preserve the exact design, palette, and pixel position).
   - **Eyes (default set)**: Keep a unified default expression (fully open eyes, relaxed neutral eyebrows, small calm closed-mouth gentle smile line) so future expression variants swap cleanly. Never draw glasses unless explicitly requested.
   - **Hair (single-layer vs. `hair_back` + `hair_front`)**:
     - **Hat-Safe Upper-Skull Envelope (CRITICAL)**: For ALL hairstyles (short or long), keep the **upper-back-of-head silhouette above ear level (`y < 295`) snugly within the skull envelope (`x >= 338` on the left-back)**—never draw stray tufts or spikes shooting horizontally backward/outward past the back of the skull above the ear. Put tousled volume, curls, and spiky texture on the bangs, crown top, and below ear level (`y >= 295`, nape/ear-side) so tight closed-crown hats (newsboy, deerstalker, bucket hat) cover the upper skull cleanly with zero pokethrough and zero flat guillotine cuts.
     - Short hair / front-only braids: generate 1 PNG (`hair_front`).
     - Long flowing hair behind the shoulders: generate `<id>_back.png` (continuous full back hair sheet behind the neck/shoulders/torso—do NOT cut a body-shaped hole in it) and `<id>.png` (`hair_front`: crown, bangs, and cheek/front-shoulder strands only).
   - **Headwear (single-layer vs. `headwear_back` + `headwear_front`)**:
     - Forehead accessories (such as goggles) and hair clips: place cleanly above the eyebrows; 1 PNG (`headwear_front`).
     - **Closed-Crown Back-Skull Coverage (CRITICAL)**: Fitted closed-crown caps (newsboy, beret, beanie, baseball cap, helmet) MUST wrap deep enough down and back around the occiput (extending left to `x <= 332`, lowest rim point at `y ≈ 315..323`) so the cap sits naturally on the skull instead of perching shallowly on top.
     - **Closed-Crown Rim Ends (CRITICAL)**: The rim, cuff, or headband is one continuous smooth arc of even width. It passes over the top of the ear, meets the back-of-head contour, and closes there with a blunt rounded end; the far-side end closes the same way at the temple. NEVER let either end wrap around or behind the ear, curl inward, or taper into a hook, spike, or sliver. Such an end looks correct on the bald mannequin but floats over the hair as a detached claw. State this in the prompt. Decorative parts that hang on purpose (ear flaps, animal ears, ribbons) may extend below the rim, but the rim itself still follows this rule.
     - **Fitted-Cap References**: Pass `[body_a_porcelain.png, head_fit_short_hair.png]`. State in the prompt that Image 1 decides head position and scale, that Image 2 only shows how the rim sits over hair and ear, and that no hair, ear, or skin from either image may appear in the hat layer.
     - Hats with rear brims, rear visors, or rear ribbons: generate `<id>_back.png` (ONLY the rear brim underside / rear visor / back ribbons that sit behind the head and hair) and `<id>.png` (`headwear_front`: ONLY the crown, front brim, and front ornaments that sit in front of the hair). Both layers must align seamlessly at the head/temple contour with zero overlapping double-edges.
   - **Expression variants**: Draw only eyes, eyebrows, mouth, and optional cheek blush aligned to the blank face (nose dot is already on the base body).

2. **Body-Bound Outfits (`outfit_a` and `outfit_b`, optional `_back` layer & `hideBaseArms`)**:
   - First generate the complete single-layer `body_a` outfit referencing ONLY `body_a_porcelain.png`.
   - Then generate the matching complete single-layer `body_b` outfit passing BOTH `[body_b_porcelain.png, outfit_a.png]` in `image_references` and instructing the model to tailor the exact design from the second image onto the Body B silhouette in the first image. Dual-reference tailoring keeps every button, fold, and pattern consistent across Body A and Body B.
   - **Body B Sleeves Follow Body B Arms (CRITICAL)**: Dual-reference generation tends to copy the `body_a` sleeve position. The `body_b` near-side arm sits about `6–9 px` further right than `body_a`'s at cuff height (source `y = 510..545`). State in the prompt that Image 1 (`body_b_porcelain`) alone decides shoulder, sleeve, cuff, and neckline position, and that Image 2 supplies design, colors, and patterns only. This applies to EVERY sleeve length, short and puff sleeves included. After generation, compare the cuff position on both bodies; if the `body_b` sleeve did not move with the arm and the cuff no longer wraps the arm on both sides, regenerate `body_b`.
   - **Cuff Lining (all sleeve lengths, overalls included)**: Removing the mannequin makes the model cut the visible inner cuff lining along the arm outline, which leaves a gap or stub as soon as the arm sits elsewhere. Request the lining as one complete, uncut ellipse across the whole sleeve opening.
     - *Near side (viewer's left)*: move the complete lining to `outfit_back` (`--back-poly` / `backPolys`), so the arm is drawn over it. Never leave it in `outfit_front`, where it covers the arm outline.
     - *Far side (viewer's right)*: the far arm is drawn BELOW `outfit_back`, so a complete lining would cover it. Trim the lining to meet the far arm's outer outline on each body separately, with no gap and no overlap.
   - **Collar and Neckline**: Leave the neck opening empty, and remove any rear inner collar that would cover the neck. Remove only the fill INSIDE the opening; keep the full dark outline along the collar edge and both collar tips. When a repair damages the outline, restore it from the untouched original instead of delivering a bare edge.
   - **Generate Complete First, Then Lossless Pixel-Level Split (CRITICAL)**: NEVER ask the image model to generate bodice (`outfit_front`) and skirt (`outfit_back`) as two separate images, because independent generations misalign waistlines, fabric folds, patterns, and color temperature. Always generate the complete single-layer outfit first, then split it losslessly with `scripts/split_outfit_layers.mjs` (Node.js + `sharp`). Along any seam where `outfit_back` meets 100%-opaque `outfit_front` pixels, retain a `2–3 px` overlap (`--overlap 3` default) filled by propagating adjacent `outfit_back` pixels upward/inward—preventing `1 px` seam gaps while avoiding light-colored cuff/bodice bleed.
   - **Layer Ownership Rules**:
     - `outfit_front` (`<id>.png`): bodice, neckline, sleeves, cuffs (front lit ruffle of bell sleeves), apron bib, and waist belt / front bow.
     - `outfit_back` (`<id>_back.png`): skirt, apron skirt below the waist, back-waist large bow / rear ribbons, and rear/underside shadow lining of bell-sleeve cuffs behind the arm.
     - Neither layer may contain baked-in skin tone or contact shadows.
   - **Tiered Splitting Strategy (`x < frontMaxX` Near-Side Focus)**: Because the 3/4 view only composites the near-side right arm (`x < frontMaxX`, viewer's left) in front of `outfit_back`, match effort to garment silhouette:
     - *Trousers / overalls / narrow skirts not overlapping the near-side arm*: keep single-layer (`outfit_front` only) when no inner cuff lining is visible; otherwise split only the near-side lining into `outfit_back`.
     - *Short-sleeve / sleeveless / puff-sleeve dresses (cuffs above waist)*: batch-split semi-automatically with `scripts/split_outfit_layers.mjs` using `--waist-y` / `--waist-poly` or `--config <json>`, and assign any visible near-side cuff lining to `outfit_back` with `--back-poly` / `backPolys`.
     - *Half-sleeve / 3/4 bell-sleeve / long-sleeve full-skirt dresses*: focus precision on the viewer-left cuff curve (`x < frontMaxX`, via `--left-cuff-poly`). The far-side right half (`x >= frontMaxX`) sits behind the skirt and does not require fine cuff splitting.
     - *Bell sleeves with double-layer ruffle interiors*: assign the rear shaded inner cuff lining to `outfit_back` (`--back-poly` / `backPolys`) and keep the front lit outer ruffle in `outfit_front`.
   - **Custom Arm Silhouette (`hideBaseArms: true`)**: If an outfit draws its own sleeves/arms that diverge from the base body's arm path, set `hideBaseArms: true` in the outfit entry (omit or set `false` for normal outfits).

3. **Body-Bound Shoes (`shoes_a` and `shoes_b`)**:
   - **CRITICAL SINGLE-REFERENCE RULE**: Generate `shoes_a` referencing ONLY `body_a_porcelain.png`, and generate `shoes_b` referencing ONLY `body_b_porcelain.png` (describe the matching shoe design in text). Do NOT pass `shoes_a.png` as a second image reference when generating `shoes_b`, because dual-reference shoe generation copies `shoes_a`'s wider foot spacing and misses `body_b`'s closer feet.
   - Always specify that shoes must fully wrap toes, heels, and soles so zero bare foot skin pokes out.

### Step 3: Programmatic Audit & Compositing Verification

Run `scripts/verify_and_composite.mjs` with Node.js (`node scripts/verify_and_composite.mjs ...`) to verify every newly generated PNG:

- Confirm `mode == "RGBA"`, `size == (832, 1248)`, and transparent background (`alpha < 10` exceeds 50%).
- Composite each new part onto its target anchor(s) in exact Z-order (optional `--headwear-back`, `--hair-back`, `--outfit-back`, `--arm-mask`, `--front-max-x`, and `--hide-base-arms` omitted when unused):
  - Default (`!shoes.overOutfit`): `headwear_back -> hair_back -> body (minus both arms if hideBaseArms) -> shoes -> outfit_back -> body_front_arm (x < frontMaxX, if outfit_back && !hideBaseArms) -> outfit_front -> eyes -> hair_front -> headwear_front`
  - Tall knee-high boots (`shoes.overOutfit`, e.g. `shoes_m2_riding_boots`): `headwear_back -> hair_back -> body (minus both arms if hideBaseArms) -> outfit_back -> body_front_arm (x < frontMaxX, if outfit_back && !hideBaseArms) -> outfit_front -> shoes -> eyes -> hair_front -> headwear_front`
- **Mandatory Dual-Layer Outfit Verification**: Every newly added dual-layer outfit MUST be composited with `--outfit-back` and `--arm-mask` on both `body_a` and `body_b`, testing both light (`porcelain`) and dark (`cocoa`) skin tones to confirm the near-side right arm (viewer's left, `x < frontMaxX`) sits cleanly over `outfit_back` and beneath `outfit_front`, while the far-side left arm (viewer's right) stays naturally behind `outfit_back`, with zero halo, missing fabric, or clipped fingers.
- **Mandatory Outfit Fit Check**: The `AUDIT PASS` line from `verify_and_composite.mjs` covers image format, size, and transparency only; it says nothing about alignment. For every new or edited outfit, run from the repository root:

  ```
  node .agents/skills/idle-farm-manor-owner-parts/scripts/check-outfit-fit.mjs --src <source dir> --only <outfit id> --closeups <local evidence dir>
  ```

  - Fix every `错误` (broken cuff lining, lining over the arm, missing collar outline, see-through neck seam), then re-run until it reports 0. If a reported spot is a false positive, record the close-up and the reason in the review report.
  - For every `提醒` (`body_b` sleeve did not follow the arm), decide from the close-up: the cuff must wrap the arm on both sides with a closed lining; otherwise regenerate or repair it.
  - After export, run it again without `--src` to check the runtime WebP files.
- Apply the closed-crown hat hair-tucking rule when testing hats that cover the top skull (`verify_and_composite.mjs` / `composite.ts`): if a headwear entry defines an optional `clip_poly`, apply polygon `destination-out`; otherwise clear hair strictly above `headwear_front`'s top contour (`+4 px`) and inside concave crown-to-visor/bow pockets (`y < 292`) within the hat's own columns—never horizontally slicing hair outside the hat—applied to both `hair_front` and `hair_back` (if present).
- **Mandatory Closed-Crown Hat Stress Test**: Every newly added closed-crown hat MUST be verified against `hair_m5_mahogany_spiky` and `hair_m1_flax_curly`, and every newly added hairstyle MUST be verified bare-head AND under `headwear_m5_deerstalker` and `headwear_m3_bucket_hat` to confirm zero pokethrough and zero flat cut edges before delivery.
- **Mandatory Rim-End Check**: Composite every new or edited fitted closed-crown cap on the bald `body_a` and with at least one short, one bob, and one long hairstyle. Enlarge BOTH rim ends to at least 4x with nearest-neighbor scaling and open each image. A hook, spike, sliver, inward curl, or rim piece floating over the hair is a FAIL. Regenerate the hat, or, when the crown and pattern are correct and only the rim ends are wrong, reshape the ends on a copy of the source PNG and redraw the closing outline in the existing line color and width. Keep the untouched original in the local `raw/` directory, then repeat this check.
- Generate full-body and close-up QA contact sheets cropped to the character safe zone (`x: 185..655, y: 165..1185`): head close-ups for head parts, feet close-ups for shoes, and for outfits the 8x near cuff / neckline / far cuff close-ups on BOTH bodies in `porcelain` and `cocoa` (written by `check-outfit-fit.mjs --closeups`). Misalignment of a few pixels is invisible in full-body views, so an outfit without these close-ups has NOT passed.

### Step 4: Visual QA Gate (Subagent Review)

Open every outfit close-up one by one, not only the combined contact sheet. Inspect the generated QA sheets with `view_file` and launch a strict QA subagent (`invoke_subagent`) to review:

- Orientation (gentle 3/4 front-right) and art style consistency (crisp dark-brown linework, warm cel-shading).
- Originality (zero copying of NPC uniforms or hairstyles).
- Cuffs and necklines on both bodies: closed cuff lining that reaches the arm, unbroken arm outline, continuous collar outline, no background showing between neck and collar, no leftover stubs.
- Fitted-cap rim ends on both sides, over hair: smooth even-width arc, blunt rounded closure, no hook, spike, or inward curl.
- Seam fusion (necklines, shoulders, wrists, trouser hems, zero bare toes/heels poking out, zero hat-crown hair clipping, zero floating specks).

If any component FAILS, regenerate only the failed component, re-run `scripts/verify_and_composite.mjs`, and re-verify until PASS.

### Step 5: Package & Deliver

- Update `manifest.json` with the new component IDs, Chinese display names, style tags (`neutral`, `feminine`, `masculine`), `path` (and optional `back_path` for dual-layer headwear/hair/outfits, optional `hideBaseArms` for outfits replacing base arms, top-level `armMasks` for body arm masks, plus optional `clip_poly` for irregular closed-crown hats), and any `shoes_over_outfit_ids` or `closed_crown_hat_ids` flags inside `z_order_rules`. When exporting to `src/content/manor-owner.json`, outfit `back_path` maps to `body_a_back` / `body_b_back`.
- Embed each approved component PNG directly in chat using exact `![label](watermarked_img_*.png)` syntax alongside the verified composited preview.

## Gotchas

- **Never pass `shoes_a` as a 2nd reference for `shoes_b`**: Always single-reference `body_b_porcelain.png` for Body B shoes to prevent foot-spacing drift.
- **Body B sleeves copy Body A**: Dual-reference outfit generation reproduces the `body_a` sleeve position on `body_b`. Check the cuffs of every sleeve length with `check-outfit-fit.mjs`.
- **Recheck after every repair**: Cleaning a neck opening or cuff can erase the outline next to it. Re-run the fit check and reopen the close-ups after each pixel edit, on both bodies.
- **Never copy NPC reference clothes**: Anchor all new designs to the blank base body PNGs, not `01-tasks.png`.
- **Keep default eyes neutral**: Save closed-eye laughs, wide grins, or frowns strictly for dedicated expression variant layers, not base eye options.
- **Skin tone balance**: Keep light tones warm and natural (around `#FDE2C9` porcelain) rather than paper-white (`#FDEEE8`), which blends into white base layers and clashes with the warm farm palette.
- **Hat rim hooks behind the ear**: Fitting a cap to the bald mannequin makes the model trace the ear and leave a claw-shaped rim end. It is invisible on the bald head; judge the rim only with hair on.
- **Closed-crown hat clipping**: When adding a new full-coverage hat, add its ID to `z_order_rules.closed_crown_hat_ids` in `manifest.json` (a top-level list makes the exporter fail) so the compositor automatically tucks tall hairstyles cleanly beneath the crown.
