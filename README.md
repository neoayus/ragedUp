# Rage: the artist archive
`npm install`, `npm run dev`, `npm run build`.
- Records: `src/data/records.json`. Copy an entry and edit it; only `title` is required. `cover` is an image name, path or URL. Empty links are hidden.
- Platform links (icons and `/links` page): `src/data/links.json`.
- Videos, shows, vault, visuals: `src/data/content.js`. About page facts: `src/data/info.json`.
- Art: `public/assets/artist/`. Audio: put files in `public/audio/` and set `audio:'/audio/x.mp3'` on a track.
- Hosting: send all routes to `index.html`.
- The vault has no real security. Never commit private material.
- Hide the unannounced album with `showUpcomingAlbum = false` (its images still ship; delete `mr.webp` too).
