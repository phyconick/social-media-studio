# Social Media Studio

Social Media Studio is a local React + Vite app for turning rough education-focused content ideas into editable social media creatives.

It takes a messy brief, turns it into a structured context, generates a slide sequence, lets you edit each slide, and exports the final slides as PNGs that match the live preview as closely as possible.

## Current Features

- Converts a rough brief into one of three formats: `carousel`, `story`, or `post`
- Applies one of three built-in brand kits with different voice, audience, and color profiles
- Generates a multi-step slide narrative from hook to takeaway
- Lets you edit eyebrow, headline, body, and CTA for the selected slide
- Supports per-slide regeneration for quick copy/visual variation
- Shows a visible tool pipeline: Context Agent, Brand Tool, Story Tool, Visual Tool, and Polish Tool
- Exports a single slide or all slides as PNG files
- Uses the actual rendered slide markup for export, so downloaded PNGs stay aligned with the live preview

## How It Works

The app currently runs fully on the client with deterministic logic in [src/main.jsx](/c:/Users/aryan/OneDrive/Desktop/Brain/src/main.jsx). There is no backend and no API key requirement.

The generation flow is:

1. Parse the brief and detect format, topic, audience, and intent.
2. Apply the selected brand kit.
3. Build slides for the detected format.
4. Pair each slide with a visual direction from the local visual bank.
5. Render the selected slide in the live preview.
6. Export the same rendered slide component to PNG using `html-to-image`.

## Tech Stack

- React 19
- Vite 6
- `lucide-react` for icons
- `html-to-image` for PNG export from rendered DOM nodes

## Run Locally

```bash
npm install
npm run dev
```

Open the local Vite URL shown in the terminal.

## Build

```bash
npm run build
```

The production build is written to `dist/`.

## Project Notes

- Main app logic lives in `src/main.jsx`
- Styling lives in `src/styles.css`
- Exported slides are downloaded as `.png`
- The current visuals use remote Unsplash images as preview backgrounds

## Possible Next Steps

- Replace deterministic generation with real model-backed prompts
- Add richer per-layout styling for carousel/story/post variants
- Add ZIP export for `Export All`
- Move generation logic out of `src/main.jsx` into smaller modules
