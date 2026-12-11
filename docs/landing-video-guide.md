# "See how it works": landing video guide

A practical plan for the ~60–90 s product walkthrough on the landing page.
We have no testimonials yet, so the video *is* the proof: show the product doing the job, fast.

- **Deliverable:** `public/landing/teamlypro-demo.mp4` (full video, with audio)
  + `public/landing/teamlypro-loop.mp4` (6–8 s muted loop for autoplay)
- **Poster:** `public/landing/video-poster.webp` (already in the repo; the bottom-left is kept dark for the headline and buttons)
- **Recommended route:** Claude Code builds the video **as code with Remotion** (React → MP4)
- **Alternative route:** screen recording (Screen Studio or Loom) + captions

---

## 1. Storyboard (target length 75 s)

Format: 1920×1080, 30 fps. Sample business: **Oak & Fade Studio** (barbershop), team **Maya, Diego, Aisha, Tom**.
Keep one idea per scene. On-screen text should be readable with the sound off.

| # | Time | Visual | On-screen text | Voiceover |
|---|------|--------|----------------|-----------|
| 1 | 0:00–0:05 | Dark warm background, the booking card slides in and a slot gets tapped | **One link. Your whole team. $0.** | "Your clients want to book. Your team wants fewer DMs." |
| 2 | 0:05–0:12 | A phone lights up with DMs, missed calls and a double-booked calendar, then everything fades out | **DMs. Missed calls. Double bookings.** | "Stop juggling DMs, calls and a paper diary." |
| 3 | 0:12–0:22 | Create the team: business name, slug `oak-and-fade`, add the service "Skin fade · 45 min · $35" | **Set up in minutes** | "Create your team, add your services and prices. That takes about two minutes." |
| 4 | 0:22–0:32 | Team page: invite Diego, Aisha and Tom; the availability grid fills in | **Everyone sets their own hours** | "Invite your team. Each person sets their own hours and the services they do." |
| 5 | 0:32–0:47 | Phone mockup on `teamlypro.com/oak-and-fade`: pick Skin fade, then Diego, then Thu 17, then 2:15 PM, then **Confirm booking** and the ✓ toast | **Clients pick the service, the person and the time** | "Share one link. Clients pick the service, choose their person and grab a free slot." |
| 6 | 0:47–0:57 | Desktop team calendar: the new booking drops into Diego's column; the 2:15 slot greys out on the phone | **No double bookings. Ever.** | "It lands straight in your team calendar, and that slot disappears for everyone else." |
| 7 | 0:57–1:07 | Three big cards appear one after another | **Free forever · No per-seat fees · No commissions** | "Free forever. No per-seat fees. No commissions on your bookings." |
| 8 | 1:07–1:15 | Logo, URL and the button | **Create your free booking page** · teamlypro.com | "Teamlypro. Get your booking link today. It's free." |

**The muted loop (6–8 s):** scene 5 alone (service, person, slot, confirm, ✓). It works without sound and loops cleanly if it starts and ends on the same frame.

**Copy rules:** lead with the benefit, keep each line under 8 words, and say "free" early and often. Don't promise features the app doesn't have (for example SMS reminders or payments) unless they ship first.

---

## 2. Route A (recommended): Claude Code + Remotion

### Why Remotion
- The video is React code: brand colors, Inter and the UI mockups come straight from this codebase.
- Copy edits mean changing a string and re-rendering. There's no timeline to redo.
- It renders deterministic MP4s from the CLI (`npx remotion render`).
- **License:** Remotion is free for individuals and small companies (check the current terms at remotion.dev/license; larger companies need a company license).

### Where it lives
Put it in a **separate folder outside the Next.js app** so it doesn't bloat the app's dependencies, for example `../teamlypro-video/` next to this repo. Only the rendered MP4s get copied into `public/landing/`.

### Step by step

```bash
# 0. Have the app running with demo data so you can capture real screens
npm run dev            # http://localhost:3000

# 1. Scaffold Remotion (choose the "Blank" or "Hello World" TypeScript template)
cd ..
npx create-video@latest teamlypro-video
cd teamlypro-video
npm i

# 2. Open Claude Code in that folder and paste the master prompt below
claude

# 3. Preview while iterating
npx remotion studio

# 4. Render the full video (H.264, high quality)
npx remotion render TeamlyproDemo out/teamlypro-demo.mp4 --codec=h264 --crf=18

# 5. Render the muted loop
npx remotion render TeamlyproLoop out/teamlypro-loop.mp4 --codec=h264 --crf=20 --muted

# 6. Copy into the app
cp out/teamlypro-demo.mp4 out/teamlypro-loop.mp4 ../team-appointments/public/landing/
```

### Capturing real screenshots (optional but recommended)
1. Seed a demo team called **Oak & Fade Studio** with slug `oak-and-fade`, add the 4 members and services like "Skin fade · 45 min · $35", "Classic cut · 30 min · $28", "Beard trim · 20 min · $18", and book about 15 appointments on one day.
2. Capture these pages at 1920×1080 with deviceScaleFactor 2: `/oak-and-fade` and `/oak-and-fade/book` (public booking), `/dashboard` (team calendar), `/team` (members), `/profile`, and `/confirmation/<id>`. Capture the public pages at 390×844 too, for the phone mockup.
3. Claude can do this with Playwright: "write a script that logs in and screenshots these routes into `public/shots/`".
4. If you'd rather not use real screens, the polished mockups already in `public/landing/` (`hero-booking.webp`, `feature-calendar.webp`, `feature-booking-link.webp`, `feature-team.webp`) work as stills with Ken Burns pans.

### Master prompt (paste into Claude Code inside `teamlypro-video/`)

```text
You are building the "See how it works" product video for Teamlypro, a FREE team appointment-booking
app for barbershops, salons, spas, tattoo studios, physios, trainers and pet groomers. Clients open a
public booking link, pick a service, a staff member and a time slot; owners manage a team calendar,
services and member availability.

Use Remotion (this project was created with `npx create-video@latest`). TypeScript, React.

COMPOSITIONS (register both in src/Root.tsx):
- "TeamlyproDemo": 1920x1080, 30 fps, ~75 s (2250 frames), with voiceover + music tracks.
- "TeamlyproLoop": 1920x1080, 30 fps, 7 s (210 frames), no audio, first frame == last frame so it loops.

BRAND:
- Colors: cream #F6F4F1, sand #ded8ce, near-black #141414, primary indigo #4263eb (hover #4c6ef5),
  terracotta accent #c4683f, espresso #2e211b. Staff colors: Maya #4c6ef5, Diego #d9733f,
  Aisha #3f9a7b, Tom #b0793a.
- Font: Inter (load with @remotion/google-fonts/Inter), weights 400/500/600/700/800, tight letter-spacing
  on headlines (-0.03em).
- Look: warm, premium SaaS. Cream/sand backgrounds with soft diagonal "window light" patches
  (blurred light parallelograms), subtle film grain (SVG feTurbulence overlay at ~6% opacity),
  white UI cards with 20-24px radius and soft long shadows. Dark warm (espresso/charcoal) backgrounds
  for the intro and the outro.
- Logo: copy ../team-appointments/public/teamlypro-logo.svg into public/.
- Sample data: business "Oak & Fade Studio", URL teamlypro.com/oak-and-fade, staff Maya (Senior stylist,
  Admin), Diego (Barber), Aisha (Colorist), Tom (Barber). Services: Skin fade 45 min $35, Classic cut
  30 min $28, Cut & beard 60 min $45, Beard trim 20 min $18, Kids cut 30 min $22. Booking: Skin fade with
  Diego, Thu Dec 17, 2:15 PM.

VISUAL SOURCES (in this order of preference):
1. Real screenshots in public/shots/ (captured from http://localhost:3000; see the guide) placed inside
   a browser frame or an iPhone frame built with CSS.
2. The mockups in ../team-appointments/public/landing/*.webp (hero-booking, feature-calendar,
   feature-booking-link, feature-team, video-poster) copied into public/.
3. Rebuild key UI pieces as React components (booking card with staff picker, day strip, time-slot
   chips, "Confirm booking" button, team calendar day view) so you can animate taps and state changes.
   Prefer this for scenes 5 and 6 because the interaction should feel live.

STORYBOARD (scene / frames / on-screen text / VO line):
1. 0-150     "One link. Your whole team. $0."            VO: "Your clients want to book. Your team wants fewer DMs."
2. 150-360   "DMs. Missed calls. Double bookings."        VO: "Stop juggling DMs, calls and a paper diary."
3. 360-660   "Set up in minutes"                          VO: "Create your team, add your services and prices. That takes about two minutes."
4. 660-960   "Everyone sets their own hours"              VO: "Invite your team. Each person sets their own hours and the services they do."
5. 960-1410  "Clients pick the service, the person and the time"  VO: "Share one link. Clients pick the service, choose their person and grab a free slot."
6. 1410-1710 "No double bookings. Ever."                  VO: "It lands straight in your team calendar, and that slot disappears for everyone else."
7. 1710-2010 "Free forever · No per-seat fees · No commissions"   VO: "Free forever. No per-seat fees. No commissions on your bookings."
8. 2010-2250 Logo + "Create your free booking page" + teamlypro.com   VO: "Teamlypro. Get your booking link today. It's free."
TeamlyproLoop = scene 5 only (select service, then Diego, then Thu 17, then 2:15 PM, then Confirm, then ✓ toast, then back to start).

MOTION:
- Use spring() for UI entrances (damping ~200), interpolate() for pans; scene transitions with
  @remotion/transitions (fade / slide, 12-15 frames).
- Show a soft cursor or finger-tap ripple on each selection in scene 5. Selected states use indigo.
- Text: large (72-96 px headlines), max 2 lines, safe margins of 120 px, readable with sound off.
- Keep each scene in its own component under src/scenes/, shared UI in src/ui/, data in src/data.ts,
  timings in one config object so copy and durations are easy to tweak.

AUDIO:
- If public/audio/voiceover.mp3 exists, add it with <Audio>; otherwise leave a TODO and render without it.
- If public/audio/music.mp3 exists, add it at volume 0.18 under the VO (0.35 when there's no VO), with a
  1 s fade in and a 2 s fade out.
- Also generate captions (src/captions.ts) from the VO lines and render them as burned-in subtitles
  behind a prop flag `showCaptions` (default true).

DONE WHEN:
- `npx remotion studio` previews both compositions without errors.
- `npx remotion render TeamlyproDemo out/teamlypro-demo.mp4 --codec=h264 --crf=18` and
  `npx remotion render TeamlyproLoop out/teamlypro-loop.mp4 --codec=h264 --crf=20 --muted` succeed.
- Render stills of frames 75, 500, 1200, 1550, 1850 and 2200 with `npx remotion still`, look at them,
  and fix anything that is cropped, overlapping or hard to read before saying you're finished.
```

### Iterating with Claude
- "Make scene 5 two seconds shorter and the slot taps snappier."
- "Render stills of frames X, Y, Z and check text legibility on mobile (scale them to 390 px wide)."
- "Swap the mockup in scene 6 for the real `/dashboard` screenshot."

---

## 3. Voiceover

**Option 1: record it yourself (most authentic, and it's free).**
- Use a quiet, soft-furnished room. A phone held 15–20 cm from your mouth or a USB mic (for example a Samson Q2U or Rode NT-USB Mini) is enough.
- Record each scene's line as its own take, 3 times, then keep the best one.
- Clean it up in Audacity (Noise Reduction, then Compressor, then Normalize) or Descript ("Studio Sound").
- Target about −16 LUFS loudness. Export `voiceover.mp3` (or one file per scene) into the Remotion `public/audio/` folder.

**Option 2: text-to-speech.** ElevenLabs or a similar tool: pick a warm, conversational voice, generate it line by line, and check the license allows commercial use.

Pacing: about 150 words per minute. The VO above is about 110 words, which fits 75 s with room to breathe.

## 4. Music (royalty-free)
- Free: YouTube Audio Library, Pixabay Music, Uppbeat (free tier needs a credit line).
- Paid, with clean licensing: Artlist, Epidemic Sound, Musicbed.
- Mood: warm, light, mid-tempo (95–115 BPM), lo-fi house or acoustic. No lyrics under the VO.
- Save the license or receipt next to the project (`teamlypro-video/LICENSES.md`).

## 5. Export settings

| File | Settings | Target size |
|------|----------|-------------|
| `teamlypro-demo.mp4` | H.264 (High), 1920×1080, 30 fps, CRF 18–20, AAC 160 kbps, `+faststart` | under 20 MB |
| `teamlypro-loop.mp4` | H.264, 1920×1080 (or 1280×720), 30 fps, CRF 22–24, **no audio**, `+faststart`, 6–8 s | under 2 MB |
| `teamlypro-loop.webm` (optional) | VP9, CRF 34, no audio | under 1.5 MB |

If a file comes out too big, re-encode it with ffmpeg:

```bash
ffmpeg -i teamlypro-demo.mp4 -c:v libx264 -preset slow -crf 21 -c:a aac -b:a 160k -movflags +faststart teamlypro-demo.web.mp4
ffmpeg -i teamlypro-loop.mp4 -c:v libx264 -preset slow -crf 24 -an -movflags +faststart teamlypro-loop.web.mp4
```

## 6. Putting it on the landing page
- Files: `public/landing/teamlypro-demo.mp4`, `public/landing/teamlypro-loop.mp4`, poster `public/landing/video-poster.webp`.
- Background loop markup: `<video autoPlay muted loop playsInline preload="metadata" poster="/landing/video-poster.webp" src="/landing/teamlypro-loop.mp4" />`
- Use the "Watch the demo" button to open the full video (with sound and controls) in a modal, and only load it when the modal opens.
- Respect `prefers-reduced-motion`: show the poster instead of autoplaying.
- Add captions (`.vtt`) to the full video, since most people watch muted.
- Optional: upload the full video to YouTube as well (good for SEO and sharing) and keep the self-hosted loop for the page.

---

## 7. Route B (alternative): screen recording

Faster for a first version, but it's harder to keep polished when the UI changes.

1. **Prepare:** seed the Oak & Fade demo data, use a clean browser profile, set a 1440×900 window, hide the bookmarks bar, and turn off notifications.
2. **Record with Screen Studio** (macOS; automatic zoom-on-click, smooth cursor, nice backgrounds) **or Loom** (quick, free tier). Use the same storyboard, recording each scene as its own clip.
3. **Phone part:** use Chrome DevTools device mode (iPhone 14) or record a real phone with QuickTime (connect the iPhone, then File, then New Movie Recording, then pick the iPhone).
4. **Edit** in Descript, CapCut or iMovie: cut the dead time, add on-screen text from the storyboard, music at about −20 dB under the VO, and auto-captions (Descript or CapCut both do it).
5. **Export** using the settings in section 5. The muted loop is the scene 5 clip trimmed to 6–8 s.
6. Screen Studio's background presets look generic. Pick a warm cream or sand solid (#ded8ce) to match the site.

## 8. Checklist before publishing
- [ ] Says "free" in the first 5 seconds and again at the end
- [ ] Every claim is true in the current app (no double bookings, no per-seat fees, no commissions)
- [ ] Readable with the sound off (captions plus on-screen text)
- [ ] Loop is 8 s or shorter, muted, under 2 MB, and loops without a visible jump
- [ ] Poster matches the first frame's mood (dark and warm)
- [ ] Tested on mobile Safari (autoplay needs `muted` + `playsInline`)
