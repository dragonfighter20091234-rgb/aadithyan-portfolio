# Aadithyan — Creative Developer Portfolio

A responsive, single-page portfolio built with Vite, vanilla JavaScript modules, Three.js, GSAP, ScrollTrigger, SplitText, Lenis, and opt-in Howler audio.

## Local setup

Requirements: Node.js 20 or newer and npm.

```sh
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`). Create the production bundle with `npm run build`; use `npm run preview` to view that bundle locally.

## GitHub Pages deployment

The included workflow at `.github/workflows/deploy.yml` builds the site and deploys it with GitHub Pages whenever `main` is updated.

1. Push this repository to GitHub. The GitHub Actions build sets Vite’s base to `/aadithyan-portfolio/`. If you rename the repository, update that path in `vite.config.js`.
2. In the repository, open **Settings → Pages** and choose **GitHub Actions** as the build and deployment source.
3. Push to `main` or run the **Deploy portfolio to GitHub Pages** workflow manually from the Actions tab.

The `npm run deploy` script is also available for a `gh-pages` branch deployment if you prefer that workflow. Do not commit API keys or other secrets.

## Netlify deployment

The `netlify.toml` file sets the production build command to `npm run build` and publishes `dist/`. The Netlify build uses `/` as Vite’s base path. Connect the GitHub repository `dragonfighter20091234-rgb/aadithyan-portfolio` to a Netlify project and use `main` as the production branch; pushes will then build and publish automatically.

## Replace the placeholders before sharing

- **CV:** replace `public/assets/aadithyan-cv-placeholder.txt` with the approved PDF and update the `Download CV` link in `index.html`.
- **Contact details:** replace `hello@example.com`, `yourusername` in the GitHub and LinkedIn URLs, and any availability or location copy in `index.html` and `src/translations.js`.
- **Education and skills:** update the placeholder text in the About section in `index.html` and its five-language entries in `src/translations.js`.
- **Projects:** replace the three sample entries in `src/portfolio-content.js` with real titles, summaries, descriptions, years, roles, stacks, image treatments, and links. Translated project copy lives in the `projects` arrays in `src/translations.js`.
- **Contact form:** create a Formspree form, then replace `https://formspree.io/f/REPLACE_ME` in `index.html` with its endpoint. Until configured, the form validates locally and explains that it is not connected.
- **Sound:** add a licensed, compressed MP3 at `public/assets/replace-with-licensed-track.mp3` and update the credit and source link in `index.html`. The track path is in `src/audio.js`. Sound stays off unless requested; it loads only after a visitor chooses sound. The current Pixabay link is a source placeholder, not a selected track attribution.
- **Toolkit:** replace the sample technology names in `src/portfolio-content.js`.

## Structure

- `index.html` — semantic page sections, metadata, and replaceable personal links.
- `src/main.js` — scrolling, loader, rendering, language selection, modal, and form behavior.
- `src/hero-scene.js` — lazy Three.js scene and its GLSL shader.
- `src/audio.js` — opt-in Howler audio setup.
- `src/translations.js` — interface, service, form-state, and project copy for English, Malayalam, Spanish, Hindi, and French.
- `src/portfolio-content.js` — English service data and replaceable projects and technologies.
- `src/style.css` — responsive visual system and reduced-motion rules.

## Accessibility and performance notes

The page supports keyboard operation, visible focus states, a contained project dialog, live form feedback, and `prefers-reduced-motion`. Reduced-motion mode skips the intro and WebGL scene, shows the About copy without a scrub reveal, and leaves the marquee still. Three.js and Howler are split into lazy chunks; the scene pauses when hidden or outside the viewport and caps pixel ratio at 1.5 on smaller screens.

