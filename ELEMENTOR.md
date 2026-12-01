# Import sclosr into WordPress + Elementor

Six importable templates, one per page: `sclosr-home.json`, `-services`, `-process`, `-about`, `-contact`, `-landing`.
Each section is its own HTML widget inside one full-width container, so you can edit, reorder or delete sections in Elementor.

## 1. Point the templates at your assets
The CSS, JS and fonts are served from your Vercel deployment. The templates are already built for https://sclosr-kappa.vercel.app. To change it, rebuild with:

    SITE_URL=https://sclosr-kappa.vercel.app node build.mjs

(or find and replace `https://YOUR-VERCEL-URL.vercel.app` in the six JSON files with any text editor).

To avoid depending on Vercel later, upload the `dist/assets` folder to your WordPress host (for example `/wp-content/uploads/sclosr/assets`) and build with `SITE_URL=https://yourdomain.com/wp-content/uploads/sclosr`. The form still posts to the Vercel `/api/inquiry` function unless you change `window.SCLOSR_API` in the footer widget.

## 2. Requirements
- Elementor 3.6+ with **Containers** active (Elementor > Settings > Features).
- Import and edit as an Administrator. HTML widgets with scripts need the `unfiltered_html` capability.

## 3. Import
1. Elementor > Templates > Saved Templates > **Import Templates**, select the six JSON files.
2. Create a WordPress page for each, with these exact slugs: `services`, `process`, `about`, `contact`, `lp`, plus a page for the home (set under Settings > Reading as the static front page).
3. Edit each with Elementor, open the folder icon (My Templates), **Insert** the matching template.
4. Page settings > Page Layout: **Elementor Canvas** (removes the theme header and footer, since the pages bring their own).
5. Publish. Use Yoast or Rank Math to set `lp` to noindex.

## 4. Forms
Set `RESEND_API_KEY` and `INQUIRY_TO` (or `INQUIRY_WEBHOOK`) in Vercel, and optionally `ALLOWED_ORIGIN=https://yourdomain.com`, then redeploy.

## 5. Caching plugins
In WP Rocket, LiteSpeed, Autoptimize and similar, exclude `main.js` and `style.css` from minify, combine and "delay JS", or the animations may not start.
