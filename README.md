# Floka Studio

A premium studio-style portfolio website built with React, Vite, Framer Motion, GSAP, and Tailwind CSS v4.

## Scripts

- `npm install` to install dependencies
- `npm run dev` to start local development
- `npm run build` to create the production build in `dist`
- `npm run preview` to preview the production build locally
- `npm run lint` to run ESLint

## Deploy

This project is ready to deploy as a static Vite site.

### Vercel

Use these settings:

- Framework preset: `Vite`
- Build command: `npm run build`
- Output directory: `dist`

### Netlify

Use these settings:

- Build command: `npm run build`
- Publish directory: `dist`

### Static Hosting

Upload the generated `dist` folder contents after running:

```bash
npm run build
```

## Notes

- The hero video is served from `public/Hero Video.mp4`
- Build output is ignored by Git through `.gitignore`
- The app is optimized for static deployment
