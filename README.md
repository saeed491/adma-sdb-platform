# ADMA SDB Platform — public website

Static website about the ADMA SDB Platform (Abu Dhabi Maritime Academy with Orbion Maritime): 14 pages, 9 films, no build step, no outside scripts except Google Fonts.

## Publish on GitHub Pages (about 10 minutes)

1. Sign in to GitHub and create a new **public** repository, for example `adma-sdb-platform`.
2. On the repository page choose **Add file → Upload files** and drag in everything inside this folder (`index.html`, `publications.html`, `products/`, `assets/`, `.nojekyll`, `README.md`). The largest file is 18 MB, under GitHub's 100 MB limit. Commit.
   - If the browser upload struggles with the videos, upload `assets/video/` in a second commit, or use GitHub Desktop.
3. Go to **Settings → Pages**. Under *Build and deployment* choose **Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
4. After a minute the site is live at `https://<your-user-name>.github.io/adma-sdb-platform/`.

### Own address (optional)
In **Settings → Pages → Custom domain** enter a name such as `sdb.admaritime.ae`, then ask IT to add a CNAME record pointing to `<your-user-name>.github.io`. Tick **Enforce HTTPS** once it appears.

## Edit
- Text and figures for every page live in `build_site.py` (kept in the project folder). Change it, run `python3 build_site.py`, and upload the changed `.html` files.
- Small fixes can also be made directly in the `.html` files on GitHub (pencil icon).

## What is deliberately not on this site
Hyperspectral results (patent pending), survey data, vendor material, weather-model software and settings, vessel names, and internal parameter values.
