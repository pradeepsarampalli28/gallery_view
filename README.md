# Her Gallery & Interactive Keepsake Archive

A React + Vite + Tailwind CSS web application combining:
1. **Heart-Framed Passcode Gate** (4-digit heart keypad + dual heart portrait frames)
2. **Kinetic Editorial & Floral Gift Reveal** (Optional blooming flower veil + word-highlighted typography)
3. **Living Animated ASCII / Text Portrait** (Top-to-bottom cascading character reveal, slow zoom-in, shimmer, and cursor ripple)
4. **Polaroid Scrapbook Wall** (Filterable gallery with lightbox zoom)
5. **Interactive 3D-Style Magazine Flipbook** (Cover, Heart Photo Mosaic, Official User Manual, Reasons List, Retro Search Spread)
6. **Love Meter & 3-Gift Keepsake Hub** (0%–1000% cat slider unlocking Virtual Bouquet, Ruled Typewriter Letter, and Anytime Passes)
7. **Dedicated Vinyl Music Lounge & Persistent Background Player** (Auto-plays after unlock, stays active across tabs, auto-pauses during video playback)
8. **Dedicated Video Memories Theater** (Portrait & widescreen video cards + cinema modal)

After the passcode, the experience is a single scrollable page. The photo archive
opens as a page-turning book on desktop and a swipeable one-photo book on mobile.
Sections reveal as they enter the viewport, with reduced-motion preferences
respected.

## Quick Start

```bash
npm install
npm run dev
```

## Adding Your Media
Drop your files into:
- `public/media/photos/`
- `public/media/music/`
- `public/media/videos/`

Then update the file paths and text inside `src/data/mediaConfig.js`.

Background music is attempted after the passcode is entered, since browsers
require a user gesture before playing audio with sound. Use the sticky header's
sound button to mute or unmute it. Add a track to `public/media/music/` and set
its `audioSrc` in `src/data/mediaConfig.js` to enable playback.
