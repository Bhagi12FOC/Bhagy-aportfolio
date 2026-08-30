# Bhagya Bandara — Portfolio

A single-page personal portfolio built with React, Vite, Tailwind CSS, and lucide-react.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically http://localhost:5173).

## Build for production

```bash
npm run build
```

Output is written to `dist/`. Preview it locally with `npm run preview`.

## Replacing placeholders before publishing

- **Portrait**: replace `public/profile.png` with a real, background-removed photo (same file name, or update the `src` in `src/components/Hero.jsx` and `src/components/Leadership.jsx`).
- **CV**: replace `public/cv/bhagya-cv.pdf` with the real CV (same file name, or update the `href` in `src/components/Hero.jsx`).
- **Project images**: replace the files in `public/projects/` referenced by `src/data/projects.js`.
- **Project URLs**: update the `url: '#'` placeholders in `src/data/projects.js`.
- **Social links**: update the `href: '#'` placeholders in `src/data/social.js`.
- **Contact form backend**: the form currently opens a `mailto:` link (see `submitContactForm` in `src/components/Contact.jsx`). Swap that function's body for an EmailJS/Formspree call to send messages without opening the visitor's email client.

`generate_assets.py` is a one-off script used to create the placeholder images/PDF above; it is not part of the app and can be deleted.
