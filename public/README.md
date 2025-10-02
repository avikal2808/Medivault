Place favicon and related icon files in this directory to be served at the root of your app.

Recommended files:
- favicon.ico (recommended: contains 16x16 and 32x32 sizes)
- icon-192.png (192x192)
- icon-512.png (512x512)
- apple-touch-icon.png (180x180)
- site.webmanifest (optional)

Notes:
- If `src/app/favicon.ico` exists, Next's App Router will generate a metadata route for it and it may take precedence. To ensure the `public/` icons are used, remove `src/app/favicon.ico` or keep only the `public/` versions.
- After changing icons, restart the dev server and hard-refresh your browser (Ctrl+F5) or open DevTools → Network → Disable cache → Reload.
