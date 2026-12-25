# Arnav Mehra

Run from this directory with Hugo (tested with 0.173.1).

    hugo server --disableFastRender

Open http://localhost:1313/. Build with `hugo --panicOnWarning`. The generated site lives in `public/`. This directory is separate from Angular’s Firebase placeholder in `../public/`.

Edit pages in `content/`. Add Markdown files under `content/projects/` and `content/writing/` to populate the indexes. The homepage selection is in `layouts/home.html`. Media and the résumé are shared with Angular via the mount in `hugo.toml`. Keep `../src/assets/` available when building.
