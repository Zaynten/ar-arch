# AR Architects — studio website

React + Vite, Framer Motion, GSAP (ScrollTrigger) and Lenis smooth scrolling.

    npm install
    npm run dev       # local preview
    npm run build     # production build in /dist

## Replacing placeholder content
- **Images:** the current images are original generated renders (`public/images/*.svg`, made by `scripts/gen-images.mjs`).
  Drop in real photography (.jpg/.webp) and change the paths in `src/data.js` (projects) and the `<Img src>` / `<img src>` in
  `Hero.jsx` and `Sections.jsx` (hero, studio, full-bleed).
- **Studio details, projects, team, stats:** all in `src/data.js` (email, phone, address and team names are placeholders).
- **Contact form:** opens the visitor's mail client with the enquiry pre-filled. Connect a form service (Formspree, Resend, etc.) in `Contact()` in `src/components/Sections.jsx` for direct submission.
