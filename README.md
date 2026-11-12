# Limra Nursery & Primary School website

A single-page website prototype for a pitch to the management of Limra Nursery & Primary School, Madurai.

Before presenting or publishing, read [CONTENT_VERIFICATION.md](CONTENT_VERIFICATION.md).

## Run it

Needs Node 22 or later.

```bash
npm install
```

```bash
npm run dev
```

The site opens at http://localhost:5179.

| Command | What it does |
|---|---|
| `npm run build` | Typechecks and builds to `dist/` |
| `npm run preview` | Serves the production build |
| `npm test` | Runs manifest, content and form tests |
| `npm run verify:media` | Checks every thumbnail and embed against YouTube |

**For the pitch:** photos and films load from YouTube, so the site needs internet access. Test the venue's connection beforehand.

## Deploy to Vercel

Import the folder as a Vite project, or run:

```bash
npx vercel --prod
```

The defaults work: build command `npm run build`, output directory `dist`. Get the permissions in CONTENT_VERIFICATION.md first, because the site shows identifiable children.

## Stack

React 19, Vite, TypeScript, Tailwind CSS 4, GSAP with ScrollTrigger and SplitText, Lucide. The versions match the sibling `hab` project.

## Layout

```
src/
  components/
    animations/  GSAP setup and the shared scroll-reveal hook
    layout/      Navbar, Footer
    sections/    One component per page section
    ui/          Media image, video dialog, logo, icons
  data/
    media.ts     Media manifest: every film, its source and its status
    content.ts   Page copy and which film goes where
    site.ts      Verified school facts and navigation
  hooks/         Active-section tracking
  lib/           Enquiry validation
  styles/        Design tokens and component styles
```

## Design decisions

- **The arch is the signature.** The dome on the crest becomes a window. The hero opens through it, and it returns on the images that mark a threshold. The open book from the crest appears once, above "Your Child's Next Chapter".
- **Type.** Young Serif for display, for the feel of a school primer. Figtree for text, whose round forms echo the logo lettering.
- **Thumbnails are cropped by measurement.** Many YouTube thumbnails contain black bars or blurred sides. `ratio` in the manifest stores the real picture's shape, and `MediaImage` crops to it at any frame size.
- **Native scrolling only.** Sticky positioning and horizontal overflow do the storytelling, so the scroll is never hijacked.
- **Motion is opt-in from script.** Nothing is hidden in CSS, so content stays visible if JavaScript fails. All GSAP motion sits behind `prefers-reduced-motion: no-preference`.
- **Native `<dialog>` for video.** It provides focus trapping and Escape handling without a dependency.

## Adding a film

Add an entry to the right category in `src/data/media.ts`, reference its id from `src/data/content.ts`, then run `npm test` and `npm run verify:media`. Check the thumbnail for a child's name before using it.
