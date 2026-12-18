# Wandrly authentication preview

An isolated React + TypeScript preview of the Wandrly login and signup screens. It imports the existing `../css/styles.css` design system and does not replace the current static site.

## Run locally

From this directory, install dependencies with `npm install`, then start the preview with `npm run dev`. Open the URL Vite prints and use `/signup` or `/login`.

Mock login credentials: `demo@wandrly.com` / `Wandrly123`. All other valid login submissions show the requested incorrect-credentials state. Sign-up and Google authentication are UI previews only; no account data is stored.
