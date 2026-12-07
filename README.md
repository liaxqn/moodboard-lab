# Moodboard Lab

**Collect a feeling. Make it yours.**

A Pinterest-inspired creative studio that turns a reference image into an editable visual identity. Explore curated inspiration, extract a five-color palette, experiment with typography, and export a moodboard or reusable CSS design tokens.

Built with Next.js and an AI-assisted development workflow, with a focus on visual design, creative tooling and browser-based image processing.

## Preview

![Moodboard Lab desktop design preview](docs/desktop-preview.png)

<details>
<summary>Mobile design preview</summary>

![Mobile moodboard design preview](docs/mobile-preview.png)

</details>

These are rendered design previews, not screenshots from a verified production deployment.

## Features

- Four illustrated inspiration presets with animated gallery entrances and hover effects.
- Upload or drag and drop a JPG, PNG, WebP, GIF or AVIF image (up to 15 MB). Animated images are treated as stills.
- Extract five representative colors from the uploaded image; edit colors and copy their HEX codes.
- Choose from four curated font pairings and customize the board title and creative direction.
- Preview changes in an editorial, scrapbook-inspired layout.
- Export a 1600 × 1120 PNG moodboard and download CSS design tokens.
- Automatically save the latest board in the same browser using localStorage.
- Responsive layout with reduced-motion support.

No login, database, API keys or paid AI service is required. Uploaded images are processed locally in the browser.

## Tech stack

| Technology | Role |
| --- | --- |
| Next.js (App Router) | Application framework and page routing |
| React | Interactive editor and state management |
| JavaScript | Application and image-processing logic |
| CSS | Responsive styling and animation |
| Canvas API | Color extraction and PNG generation |
| localStorage | Browser-side board persistence |
| Node.js test runner | Palette algorithm unit tests |

## Getting started

Prerequisite: Node.js 20.9 or newer (an actively supported LTS release is recommended) and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Run tests and check the production build:

```bash
npm test
npm run build
npm start
```

## Project structure

```text
moodboard-lab/
├── app/
│   ├── layout.jsx       # Root layout and metadata
│   ├── page.jsx         # App Router home page
│   ├── studio.jsx       # Client-side editor
│   └── globals.css      # Styling and animations
├── lib/
│   ├── palette.js       # Color extraction and contrast utilities
│   └── palette.test.js  # Unit tests
├── public/             # Original SVG inspiration illustrations
├── docs/               # Rendered design previews
├── package.json
├── .gitignore
└── README.md
```

## How it works

1. An uploaded image is decoded and sampled with the browser Canvas API.
2. Pixel colors are quantized into RGB bins and ranked by frequency. Distinct representative colors are chosen, with fallback tones when needed.
3. React state drives the editable palette, typography and live composition.
4. The latest board is saved locally, with uploaded images downscaled for storage.
5. A separate canvas renders the PNG export; CSS tokens are generated from the selected palette and fonts.

## Deployment

The app is prepared for a Next.js-capable hosting provider such as Vercel. A public production URL has not yet been verified.

1. Create a GitHub repository and upload this project's contents to its root.
2. Visit [Vercel](https://vercel.com/new) and import the repository.
3. Select the Next.js framework preset. Leave the build settings at their defaults and do not add environment variables.
4. Deploy. Open the assigned production URL and manually verify image upload, color editing, persistence and exports on desktop and mobile.
5. Add the confirmed live URL to this README and to the GitHub repository's About section.

## Development notes and limitations

- Palette extraction is deterministic pixel analysis, not a trained or generative AI model. AI assisted the development workflow.
- Typography pairings are curated presets and available system fonts may vary by device.
- The inspiration gallery uses CSS Grid with staggered offsets, not a true masonry algorithm. Animation is implemented in CSS, inspired by [Motion's examples](https://motion.dev/examples); the Motion library is not a dependency.
- The PNG export has a separate, clean canvas layout rather than being an exact screenshot of the editor.
- Local saves do not sync across browsers or devices.
- All three palette unit tests passed. A full production build and browser acceptance test remain unverified because npm registry access was unavailable in the packaging environment.

## Future improvements

- Multi-image boards and a draggable collage editor.
- More typography and layout presets.
- Color accessibility checks and suggested design prompts.
- Optional cloud saves and shareable boards.

---

A small studio for big ideas, created through AI-assisted development and iterative visual design.
