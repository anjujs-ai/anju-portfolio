# Anju J S — Personal Portfolio

A static, zero-dependency personal portfolio built with semantic HTML, custom CSS, and a centralized JavaScript data file.

## Files

- `index.html` — Page structure, semantic landmarks, metadata, and Open Graph tags.
- `styles.css` — Light/dark theme tokens, editorial typography, responsive layout, and reduced-motion rules.
- `profile-data.js` — **Single place to edit** all personal content (headline, introduction, projects, education, experience, and contact links).
- `script.js` — Renders sections from `profile-data.js` and handles theme switching, mobile navigation, and clipboard copy.

## How to Run Locally

Open `index.html` directly in any browser, or run a local static server from this folder:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## How to Customize

1. Open `profile-data.js`.
2. Replace every `[Add ...]` placeholder with your real role, introduction, education, experience, and email/links.
3. **Optional Portrait:** Save your image (e.g., `assets/portrait.jpg`) and set `identity.avatarUrl: "assets/portrait.jpg"`.
4. **Adding Projects:** Add or update objects in the `projects` array with `problem`, `approach`, `contribution`, `outcome`, `stack`, `repoUrl`, and `demoUrl`.
5. Once placeholders are replaced, set `draftNotice.enabled: false` to hide the top draft banner.

## How to Deploy

Upload the folder (`index.html`, `styles.css`, `script.js`, `profile-data.js`, and any `assets/` folder) to any static host such as **GitHub Pages**, **Netlify**, **Cloudflare Pages**, or **Vercel**.
