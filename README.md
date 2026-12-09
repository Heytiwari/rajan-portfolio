# Rajan Kumar Tiwari — Multi-page Developer Portfolio

A responsive multi-page portfolio built with React, Vite and Tailwind CSS.

## Pages
- Home (`/`)
- About (`/about`)
- Experience (`/experience`)
- Services (`/services`)
- Skills (`/skills`)
- Projects (`/projects`)
- Blog / Learning Journal (`/blog`)
- FAQ (`/faq`)
- Contact (`/contact`)

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Before publishing
- The supplied profile photo is kept at `public/rajan-profile.webp`.
- Confirm the email address in `src/App.jsx`.
- Confirm the LinkedIn URL in `src/App.jsx`.
- Add a resume PDF to `public/` and a download link if you want a resume button.
- Project descriptions and links are based on details available in the supplied portfolio. Replace or add project links as needed.

A Vercel rewrite is included so direct visits and refreshes on nested pages return the React app.
