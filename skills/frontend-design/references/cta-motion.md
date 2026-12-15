# Attention motion on a CTA button

A button that has to pull attention without a layout change is usually done with a pulse, a ripple, or a moving highlight. These are the rules that separate a finished effect from one that reads as cheap or broken.

## What the effect should be

- **A coloured band, not a hairline.** A 1–2px ring reads as an unstyled border or a focus outline. Build the ripple from two stacked box-shadows: a spread band plus a blurred halo, so it has thickness and a soft edge.
- **One idea per button.** A ripple and a separately pulsing rim are two rhythms; even when both are correct in isolation they drift out of phase and read as a glitch. Keep one animation on the button.
- **Match the strength to the surface.** On a light card, a pale tint disappears; use a saturated tint of the same hue at partial alpha and check it against the actual background, not against white.

## The fade must be continuous with the travel

A ripple that reaches its maximum radius and then fades where it stands looks like it "expands and stops", which is the single most common complaint. Two properties must move together: the radius grows for the whole cycle, and the alpha falls for the whole cycle, reaching zero exactly at the end.

- Do not park the radius at a maximum for the last third of the timeline while only the alpha drains.
- Do not hold the alpha near full for most of the cycle and then drop it at the end; that reads as a cut.
- The visual extent is `spread + blur`. Measure it against the container's padding before shipping: a glow that leaks outside a card boundary looks like a rendering bug, and the leak becomes obvious as soon as the alpha stops fading early.

## CSS: the timing function applies per keyframe segment

`animation-timing-function` is applied **between each pair of keyframes**, not once across the whole animation. This has a consequence that is easy to miss:

Adding intermediate keyframes to "smooth out" a fade re-runs the easing curve inside every segment. With `ease-out` and four stops, the element accelerates and decelerates three times per cycle, which reads as a stutter or a triple pulse rather than one wave. If the motion feels wrong after adding stops, suspect the segment count before suspecting the duration.

To get a decelerating travel and an independent, even fade:

- Keep the travel in a **single segment** (0% → 100%) so the easing runs once.
- Move the fade to a **second animation on a different property** and list both: `animation: wave 2.8s cubic-bezier(.2,.55,.35,1) infinite, fade 2.8s linear infinite;`. `box-shadow` and `opacity` are separate properties, so the two curves do not fight.
- Or keep the colour alpha inside the shadow and let it follow the same easing — simpler, but the alpha then drops fastest at the start and the ring spends its last third nearly invisible.

## Verify by sampling, not by eye

A single screenshot cannot show whether the motion is right. Freeze the animation at chosen times and read the computed values:

1. Inject `.selector::before{animation-play-state:paused!important;animation-delay:-Xs!important}` for each sample time `X`.
2. Read `getComputedStyle(el, '::before').boxShadow` (and `opacity`) and extract the spread and the alpha.
3. Tabulate 6–8 points across the cycle and check that the radius is always increasing and the alpha always decreasing, with no plateau in either.

## Make the approved state restorable

Before the first edit of an effect the user is iterating on, copy the whole stylesheet (and the exact block) into a dated review folder. When they say "put back the one I liked", restore from the copy rather than reconstructing numbers from the chat; the numbers discussed in conversation are rarely the ones that shipped.
