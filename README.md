# Rajan Kumar Tiwari — Developer Portfolio

Responsive multi-page portfolio built with React and Vite, using the existing dark glassmorphism design.

## Pages
- Home, About, Experience, Services, Skills
- Projects (category filters + project detail dialog)
- Certificates (credential placeholders ready for actual certificate scans)
- Blog / Learning Journal, FAQ, Contact (working contact form UI)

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

## Add your resume later
Place the final PDF in `public/` with this exact name: `Rajan-Kumar-Tiwari-Resume.pdf`. The Home page Download Resume button already points to it.

## Add certificates later
Create `public/certificates/` and place your genuine certificate image/PDF files there. Replace the clearly marked placeholder cards in `CertificatesPage` in `src/App.jsx` with the actual credential title, issuer, date and file path. No certificate has been invented.

## Contact form
The Contact page submits through FormSubmit AJAX to the email configured by `EMAIL` in `src/App.jsx`. The first-time FormSubmit email activation is required. Test the form after deployment and confirm receipt in the inbox; the email address is also shown as a direct mailto fallback.

## SEO before deployment
Update `YOUR-DOMAIN` in `public/robots.txt` and `public/sitemap.xml` to the final public domain before submitting the sitemap to Google Search Console. Page titles, descriptions, canonical URLs, Open Graph and Twitter metadata are configured in the app and `index.html`.

## Existing setup
The Vercel rewrite is retained for nested routes. Existing portfolio pages, profile photo, navigation, project links and visual theme are preserved.
