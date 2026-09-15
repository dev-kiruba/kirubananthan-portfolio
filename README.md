# Kirubananthan Ravichandran — Python Full Stack Developer Portfolio

A modern, responsive developer portfolio built with **React + Vite**, **Framer Motion**, **CSS 3D effects**, and **EmailJS**.

## Highlights

- Dark navy / black visual system with cyan + violet accents
- Glassmorphism UI and responsive layout
- Smooth scrolling and scroll-triggered motion
- 3D project-card tilt on desktop
- Animated technology marquee
- Interactive hero code visual
- Responsive mobile navigation
- Accessible `prefers-reduced-motion` fallback
- Direct email contact form using `mailto:` — no third-party setup required
- GitHub / LinkedIn / project links
- Vercel and Netlify ready

## Tech Stack

React, Vite, JavaScript, CSS3, Framer Motion, Lucide React, EmailJS.

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.


## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this project to GitHub.
2. Import the repository into Vercel.
3. Framework preset: **Vite**
4. Build command: `npm run build`
5. Output directory: `dist`
6. Add these Environment Variables:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
7. Deploy.

## Deploy to Netlify

1. Connect the GitHub repository.
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add the same EmailJS environment variables.
5. Deploy.

## GitHub

Suggested repository:

`https://github.com/dev-kiruba/kirubananthan-portfolio`

Typical commands:

```bash
git init
git add .
git commit -m "Initial portfolio website"
git branch -M main
git remote add origin https://github.com/dev-kiruba/kirubananthan-portfolio.git
git push -u origin main
```

## Updating Content

Most personal/project content lives in:

`src/data/portfolio.js`

You can update projects, technologies, contact links, experience and profile copy without rebuilding the component architecture.

## Profile Image

Add a profile image later if desired. The current hero uses a lightweight developer-code visual so the site is fully usable without a photo.

## Important

- No EmailJS, Formspree, or other contact-service credentials are required.
- The current portfolio intentionally has **no resume download** because the resume is not ready yet.
- Phone number is intentionally public in the Contact section, as requested.
- Project demo links are the supplied live URLs. GitHub links are also included.
