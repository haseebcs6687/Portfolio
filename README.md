# Abdul Haseeb — Portfolio Website

## How to run
1. Open this folder in VS Code.
2. Install the "Live Server" extension (if not already installed).
3. Right-click `index.html` → "Open with Live Server".
   (Or just double-click `index.html` to open it in your browser — no build step needed.)

## Structure
- `index.html` — all page content/sections
- `css/style.css` — design system (colors, layout, responsive rules)
- `js/script.js` — nav highlighting, mobile menu, terminal typing effect, contact form

## To personalize further
- Replace the "AH" text avatar in `index.html` (`<div class="avatar">`) with a real photo:
  `<img src="assets/photo.jpg" alt="Abdul Haseeb">` and drop your photo into `assets/`.
- Add a LinkedIn link in the sidebar socials and Contact section once you have one.
- The contact form currently opens the visitor's email client (mailto). To make it
  submit without leaving the page, connect it to Formspree, EmailJS, or your own backend.
