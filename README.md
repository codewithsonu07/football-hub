# FOOTBALL HUB

A static football media site: HTML5, CSS3 and vanilla JavaScript. No build step, no backend.

## Files
- `index.html`, `style.css`, `script.js`
- `assets/images/fallback.svg` is used if any external photo fails to load
- `assets/logos/logo.svg`, `assets/icons/favicon.svg`

## Demo data
All scores, news and player stats are **sample data** and are labelled as such on the page. To go live, replace the `MATCHES`, `NEWS` and `PLAYERS` arrays at the top of `script.js` (or fetch them from a football API).

## Deploy to GitHub Pages
1. Create a new repository on GitHub and upload the whole `football-hub` folder contents (so `index.html` sits at the repo root).
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. After a minute your site is live at `https://<username>.github.io/<repo-name>/`.

You can also open `index.html` directly in a browser to test locally.

## Notes
- Photos load from Unsplash and Google Fonts needs internet; both have local fallbacks.
- Club names are used for identification only; no affiliation.
