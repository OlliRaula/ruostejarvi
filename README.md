# ruostejarvi.fi

Website of Ruostejärven suojeluyhdistys ry, the association for protecting lake Ruostejärvi in Tammela. Built with Eleventy and edited with Pages CMS.

- `npm start`: preview at http://localhost:8080
- `npm run build`: write the site to `_site/`
- Pushing to `main` publishes the site to GitHub Pages (`.github/workflows/pages.yml`)
- `src/pages/`: page texts
- `src/doccarit/<category>/`: documents, listed automatically on the Dokumentit page
- `src/vanhat/`: the old site, copied as is to `/vanhat/`
- `.pages.yml`: what editors see in Pages CMS
- `scripts/import.mjs`: one-off import from WordPress; overwrites `src/pages/`
