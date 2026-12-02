# Dr. ARK Website: Look v2

A visual redesign of the live site at drarkfitness.com. It replaces the "Look and feel" section of `2026-12-01-website-design.md`; everything else in that document (site map, data, admin, pricing, AI layer, copy rules) still stands.

## Why

Dr. ARK saw the launched site and found it plain: "just the same website", with the photo in a separate box, no place for the video, and almost no movement. He wants it **authoritative, minimal, well organized and beautiful**, optimized first for **phones** and then for a **MacBook**, with **minimal effects where suitable**. It must never look like a banner or an ad. Every word must stay readable by Google and AI tools (SEO, GEO, AEO).

Asfand Khan Fitness is the reference for **polish and organization**, not something to copy: not its fonts, not its all-capitals headlines, not its typing or marquee effects.

The offer and copy are reworked **after** this, as a separate project. This project keeps today's words; it changes how they are laid out and shown.

## Goals

1. **The photo is part of the page.** The hero is a full-width band with Dr. ARK's photo blended into the background (no box, no border, no card). The band is dark in both light and dark mode, so the photo always blends.
   - Phone: the photo fills the top of the screen and fades into the dark band; the label, headline, one line and the WhatsApp button sit over the lower, darker part.
   - MacBook (1280 to 1512 px wide): text on the left half, photo on the right, fading into the background towards the text and the bottom edge.
   - No photo set in the admin: the same dark band with text only, and no empty space.
2. **A clear place for the video.** "Why Dr. ARK" becomes a proper media section: a large 16:9 video frame (the YouTube thumbnail with a play button; the player loads on tap) beside the short story and credentials. With no video link in the admin, the frame shows Dr. ARK's photo with the credentials over it, so the section never looks empty and never shows "coming soon".
3. **Organized and readable.** One type scale and one spacing rhythm used everywhere:
   - Headlines larger and heavier than today, sentence case, tight line height; one word may still be the gold serif italic.
   - Each section starts with its small label and number ("01 / Results").
   - Body text 17 px on phones, 18 px on a MacBook, lines no wider than about 65 characters.
   - Generous space between sections; hairline dividers instead of boxes.
4. **Results look like evidence.** Larger client photos, the marker rows ("Weight 96 kg → 82 kg  −14 kg") and the quote. On phones the cards sit in a row you swipe sideways; on a MacBook they show side by side.
5. **Minimal effects, on phones too.**
   - Kept: each section fades in and rises a little as it scrolls into view (once); the thin gold progress line at the top; the header gains a light blur after the first screen; cards lift 2 px on hover (desktop only); questions open and close smoothly.
   - The cursor glow is kept only on desktop, at the same soft strength.
   - Everything moves only when the device allows motion; with "reduce motion" on, nothing moves.
6. **Every page gets the new look.** The template pages (program, about, method, conditions, GLP-1, results, questions, tools, resources, privacy, terms) use the same type scale, spacing, labels and dark page header band, without per-page design work.

## Non-goals

- New copy, new sections or new offer content (next project).
- Admin changes.
- New photos (Dr. ARK adds them later through the admin; the design must look right with the one photo he has now and improve when more arrive).

## Anti-goals: failure even if it works

- Looks like an ad or a landing page: flashing, bouncing, countdowns, big gold boxes, floating or sticky buttons, capital-letter shouting.
- Text that is hidden until an animation runs, so a crawler, a phone with JavaScript off, or a slow phone sees a blank section.
- Slower than today on a mid-range Android over 4G.
- Copying Asfand Khan's fonts, headline style or signature effects.

## Constraints

- All rules in `CLAUDE.md` still apply, except the one changed below. Copy rules, medical rules, one price per visitor, one main button per screen, no floating WhatsApp button, cookies only.
- Speed: home page main content under 2.5 s on a mid-range Android over 4G; under 150 KB of JavaScript. The hero photo is the largest image: served in a modern format, sized for the screen, loaded first.
- AI readability: every word in the HTML the server sends; one `h1` per page; headings in order; the existing structured data, `llms.txt`, sitemap and robots stay as they are.
- Accessibility: WCAG AA contrast in both modes, including text over the hero photo; tap targets 44 px.
- Fonts stay Outfit (headlines and body), Cormorant Garamond italic (one gold word) and JetBrains Mono (labels and numbers). No new font downloads.

**Rule change for `CLAUDE.md`:** the old rule "effects are all off on touch devices" becomes "the fade-and-rise on scroll and the progress line also run on phones; hover lift and cursor glow stay desktop only; nothing moves under reduce-motion".

## Approaches

| | Approach | Trade-off |
|---|---|---|
| **A (picked)** | The browser's own scroll animations (CSS), plus a few lines of JavaScript where a browser lacks them | Fastest and lightest; text is always in the page; older iPhones get a plain fade |
| B | An animation library (Framer Motion or GSAP with smooth scrolling) | More choreography, but 40–60 KB more JavaScript and laggy smooth-scroll on cheaper Android phones |
| C | CSS for most, a library loaded late for two or three signature moments | Richer but more to maintain, and the signature moments are effects Dr. ARK said he does not want |

Dr. ARK chose minimal effects, which is approach A at its lightest. Text is visible by default; the animation only adds the fade on browsers that support it.

## Sketches

Phone, first screen:

```
┌──────────────────────────┐
│ Dr. ARK          ☾  [WA] │  header (blurs after scroll)
│                          │
│   [ photo, full width,   │
│     fading to dark ]     │
│                          │
│ DR. ARK'S 16-WEEK REBUILD│  small gold label
│ Bring your sugar down.   │  large headline
│ Lose the belly. Keep     │
│ eating roti.             │  ("roti" gold italic)
│ One line of what it is.  │
│ [ Message Dr. ARK on WA ]│  the one main button
│ See how the Rebuild works│  quiet text link
│ MBBS · PMDC · NASM · PN  │
└──────────────────────────┘
```

MacBook, first screen:

```
┌───────────────────────────────────────────────────────────┐
│ Dr. ARK   Program  Results  About  Tools  Questions  ☾ [WA]│
│                                    ░░▒▒▓▓ photo ▓▓▓▓▓▓▓▓▓ │
│  DR. ARK'S 16-WEEK REBUILD         ░░▒▒▓▓       ▓▓▓▓▓▓▓▓▓ │
│  Bring your sugar down.            ░░▒▒▓▓       ▓▓▓▓▓▓▓▓▓ │
│  Lose the belly. Keep eating roti. ░░▒▒▓▓       ▓▓▓▓▓▓▓▓▓ │
│  One line of what it is.           ░░▒▒▓▓       ▓▓▓▓▓▓▓▓▓ │
│  [ Message Dr. ARK on WhatsApp ]   ░░░▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒ │
│  MBBS · PMDC 829867-03-M · NASM · Precision Nutrition      │
└───────────────────────────────────────────────────────────┘
```

## Rules added at approval (Dr. ARK, 2026-12-01)

**Governing principle:** the visual hierarchy comes from typography, photography, spacing and alignment, not from effects. If removing an effect makes the page cleaner without reducing usability, remove it. The target is a polished doctor's professional website that happens to sell a coaching program, not a sales page dressed up as a doctor's website.

1. **The hero photo is a real image**, not a CSS background: a responsive `<img>` (or `<picture>`) placed behind the text, with `srcset` and `sizes`, a modern format (AVIF/WebP), set dimensions, `fetchpriority="high"` and no lazy loading. The fade is a CSS mask or gradient over it.
2. **One main button on the first screen.** The hero's "Message Dr. ARK on WhatsApp" is the only prominent action. The header's WhatsApp control stays a quiet outline or icon-sized utility, never a second filled button.
3. **The phone hero is editorial, not cinematic.** On a 390 × 844 screen the label, headline and the WhatsApp button are all visible without scrolling; the photo takes no more than about half the screen height.
4. **Animation is progressive enhancement only.** Every element is fully visible by default. The fade-in is applied only where the browser supports it and motion is allowed. No animation must mean the same, fully usable website.
5. **The cursor glow is removed.** It is not needed for the site to feel premium.
6. **YouTube loads only on tap.** On page load only an optimized thumbnail and a play icon are shown; the iframe is created after the visitor taps.
7. **Results are evidence, not advertising.** Each card keeps the starting point (age range, focus), the time period, the measured change, the client's own words and "what this result does not show". The numbers are emphasized visually but never framed as a promise.
8. **Swipe without telling.** On phones the next result card peeks into view at the edge. No arrows, no "swipe" text, no dots, no moving cards.
9. **Labels stay small.** "01 / Results" is a small, quiet label. The hierarchy is headline, then body, then evidence or action.
10. **One rule for light and dark.** The top band (the hero on the home page, the page-header band on inner pages) is always dark. Everything below it follows the visitor's light or dark mode. The header sits transparently over the dark band and takes the page colour once you scroll past it. There are no other dark bands mid-page, and boxed cards are used sparingly.

This replaces any conflicting line above (including "the cursor glow is kept only on desktop").

## Settled after the builder review

- **The photo:** the current hero photo is a portrait on a bright gold gradient background (not dark), so the hero adds a dark shade at the top for the header and menu, and the menu text over it is the light band colour. *(Corrected after the final review.)*
- **The admin's hero crop** is not used: it is a pixel transform for a fixed 4:5 frame and does not carry over to the new hero shapes. The hero keeps the face in view with a fixed focus near the top of the photo. *(Builder's call, revised while planning; no admin change.)*
- **Hero words:** label, headline, identity line, the WhatsApp button, the "See how the Rebuild works" link and the credentials sit in the dark band. The three-sentence lead paragraph moves directly below the band, still in the HTML right after the `h1`. *(Builder's call; the copy project rewrites these words anyway.)*
- **Video:** YouTube only, as already decided. An uploaded file or a Vimeo link shows the no-video fallback. The fallback uses the "About" photo from the admin (`photo_about`) if one is set, otherwise the hero photo. With neither, the section shows the story and credentials in two columns with no media frame. *(Builder's call.)*
- **Client photos:** before and after side by side when both exist, as the old site did, with the result's existing consent; after only when there is no before photo. *(Follows the old site's established practice.)*
- **Swipe row:** home page only. `/results` keeps a grid, one card per row on phones. *(Builder's call.)*
- **Inner pages:** the label and number go on each page's header band only; markdown headings are not numbered. *(Builder's call.)*

## Left to the builder

- Exact sizes, spacing values and breakpoints within the goals above.
- The exact dark of the hero band (a near-black navy from the existing palette) and how the photo fades (gradient mask direction and strength), checked for contrast.
- How the fade-in falls back on browsers without scroll animations.
- Whether the cursor glow survives if it costs speed (drop it if it does).
