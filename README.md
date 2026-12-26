# ruostejarvi.fi (trial)

Static copy of the WordPress site, built with Eleventy and edited with Pages CMS.

- `npm start`: preview at http://localhost:8080
- `npm run build`: write the site to `_site/`
- `src/pages/`: page texts
- `src/doccarit/<category>/`: documents, listed automatically on the Dokumentit page
- `.pages.yml`: what editors see in Pages CMS
- `scripts/import.mjs`: one-off import from WordPress; overwrites `src/pages/`
