# Crystal Cuticles

A premium, responsive marketing website for Crystal Cuticles, a luxury nail-art studio in Vadal, Junagadh. The website showcases nail designs, services and client experiences while directing visitors to WhatsApp, phone and social channels.

## Features

- Responsive luxury editorial design
- Adaptive glossy navigation for light and dark backgrounds
- Animated hero, typography and section reveals
- Filterable nail-art gallery with fullscreen lightbox
- Automatically moving, manually scrollable image gallery
- Animated “Choose Your Vibe” carousel
- Draggable before-and-after comparison
- Services, testimonials and Instagram showcase
- Direct WhatsApp booking and click-to-call actions
- Google Maps location link
- Mobile sticky booking button
- Reduced-motion accessibility support
- Locally hosted images for reliable loading
- SEO and Open Graph metadata

## Technology

- React
- TypeScript
- Vite
- Framer Motion
- Lucide React
- Modern responsive CSS

## Local development

Requirements: a current Node.js LTS release and npm.

```bash
npm install
npm run dev
```

Open the local URL displayed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The optimized production files are generated in `dist/`.

## Project structure

```text
public/
  The brand logo and favicon are served from ImageKit.
  images/                   Locally hosted nail-art images
src/
  App.tsx                   Page sections and interactions
  nailArtImages.ts          Central gallery image data
  styles.css                Responsive design and animations
  main.tsx                  React entry point
```

## Updating content

- Edit gallery titles, categories and image paths in `src/nailArtImages.ts`.
- Place replacement images in `public/images/`.
- Update business details near the top of `src/App.tsx`.
- Set `instagramUrl` in `src/App.tsx` when the Instagram profile URL is available.
- The primary booking action currently opens WhatsApp with a pre-filled message.

## Business information

- Phone: +91 8849020423
- Email: crystalcuticles17@gmail.com
- Location: Vadal, Junagadh, Gujarat 362310
- Instagram: profile URL coming soon

## Deployment

The included `vercel.json` configures the project for Vercel as a Vite single-page application. Other static hosts can deploy the generated `dist/` directory.

© 2026 Crystal Cuticles. All rights reserved.
