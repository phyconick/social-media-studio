# Social Media Studio

A Cuemath-style studio for turning rough parent-content ideas into polished social creatives.

## What It Does

- Converts a rough brief into a social format: carousel, story, or square post.
- Uses a visible Context Agent to extract audience, goal, topic, tone, and format.
- Runs a Tool Process for brand voice, story structure, visuals, and polish.
- Produces editable slides with per-slide regeneration.
- Exports the selected creative as an SVG file.

## Process Architecture

This mirrors the same pattern as the mistake detection AI:

1. Context Agent reads the messy user input and creates a structured working context.
2. Brand Tool applies a reusable voice, color, and audience profile.
3. Story Tool turns the context into a hook-to-takeaway narrative.
4. Visual Tool chooses image direction for each slide.
5. Polish Tool keeps copy short, clear, and parent-friendly.

The current version runs locally without API keys, so it is safe to deploy publicly. A future backend can replace the deterministic agent functions in `src/main.jsx` with real server-side model calls.

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The production build is written to `dist/`.
