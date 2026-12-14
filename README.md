# Ephrem Creative: video editor and motion designer portfolio

Portfolio site for **Ephrem Deneke** (Ephrem Creative), freelance video editor and motion designer in Addis Ababa, Ethiopia. Built with React and Vite.

## Design

- **The edit suite.** A neutral graphite page with every video in a true-black frame, so the work is the only colour on the page.
- **One typeface.** Archivo (Google Fonts), condensed for display type and regular width for reading.
- **Program monitor hero.** The name spans the full width above a looping title sequence with a live timecode.
- **Dark by default**, with a light mode toggle in the nav.

## Sections

| Section  | Component                          |
| -------- | ---------------------------------- |
| Hero     | `src/components/Hero/Hero.jsx`     |
| Work     | `src/components/Work/Work.jsx` and `ProjectCard.jsx` |
| Color    | `src/components/ColorLab/ColorLab.jsx` |
| Services | `src/components/Services/Services.jsx` |
| About    | `src/components/About/About.jsx`   |
| Contact  | `src/components/About/Contact.jsx` |
| Player   | `src/components/Modal/VideoModal.jsx` |

## Adding a project

1. Put the video and a poster image (a JPG frame from the video) in `public/`.
2. Add an entry to `src/data/projects.js`. Use `category: 'short-form'` or `'motion'`, and `formatType: 'vertical'` or `'landscape'`.
3. In the motion grid, `bento: 'tall'` makes a card span two rows (good for vertical pieces) and `bento: 'wide'` makes it span two columns.

Keep web videos small: aim for roughly 5–10 MB per 30 seconds (H.264, "Fast start" enabled).

## Development

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

Deploys to Vercel with the included `vercel.json`.

## License

© Ephrem Deneke. All rights reserved.
