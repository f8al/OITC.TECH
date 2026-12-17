# OITC.TECH

Vite + Vue 3 site for the Omaha IT Council (OITC), deployed to GitHub Pages.

    npm install
    npm run dev       # local dev server
    npm run build     # outputs dist/

- **Copy** lives in the views (`src/views/*`); **events + sponsor logos** in `src/data/events.js`.
- **Theme**: dark by default, toggle in the nav; choice saved in localStorage.
- **Routing** is hash-based, so deep links work on GitHub Pages with no 404 workaround.
- **Deploy**: push to `main`; `.github/workflows/deploy.yml` builds and publishes. In the repo go to Settings → Pages → Source: *GitHub Actions*.
- Custom domain: add `public/CNAME` containing the domain.
