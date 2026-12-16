# Kirubananthan Ravichandran — Portfolio (React + Vite)

A standalone React recreation of the TickBig portfolio, built from a screen recording of the original.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Production build

```bash
npm run build      # outputs to dist/
npm run preview    # serve the build locally
```

## Structure

```
public/images/     kiruba-cutout.png (hero, background removed), kiruba-portrait.jpg (contact avatar)
src/components/    Navbar, Hero, Story, Experience, Workflow, Projects(+ProjectArt),
                   Achievements, Skills, Marquee, Contact, Footer
src/hooks/         useReveal (scroll entrance animations)
src/styles/        global.css (tokens, then one block per section)
src/data.js        all copy and numbers in one place
```

## Notes

- Fonts are bundled locally (Archivo variable for headings, JetBrains Mono for the contact terminal); body text uses Arial.
- The hero layout is sized in proportional units, so the stat cards, rings and connector lines scale together.
- To change content, edit `src/data.js`.
