# Module Decor website

Needs Node.js 18 or newer (https://nodejs.org).

    npm install
    npm run dev        # local preview, usually http://localhost:5173
    npm run build      # creates dist/ (upload its contents to your host)
    npm run preview    # check the built site

## Where to edit
| What | File |
|---|---|
| Phone, WhatsApp, email, address, social links, form service | `src/app.js` (`SITE`) |
| Reviews, figures, products, page text | `src/app.js` |
| Design | `src/styles.css`, `src/polish.css` |
| Animations | `src/animations.css`, `src/animations.js` |
| Product photos | `public/images/products/` (see below) |
| Other photos (hero, banners, about, gallery) | `public/images/` |

## Before going live
- Replace the dummy phone and WhatsApp numbers and add your social links.
- Add real client reviews (the section is hidden until you do).
- Confirm the figures, ATA 300, lead time, warranty and FAQ answers.
- Replace the photos, which were cut from a screen recording.
- Set `formEndpoint` so enquiries and attachments reach you; until then forms open an email app.

Social and WhatsApp icons: Font Awesome Free (CC BY 4.0).

## Changing photos
Full list with file names: **IMAGES.md**. Replace a file and keep its name.

- **Products:** 8 photos each in `public/images/products/`, named `<product>-1.jpg` to `<product>-8.jpg`.
  `-1` is the main photo (also used on the home page and Recent builds); all 8 appear as thumbnails on the product page.
  The file name is shown under each photo while `showPhotoNames` is true (top of `src/app.js`); set it to false before going live.
- **Gallery:** put any number of photos in `src/gallery/`. Name them `<category>_<anything>.jpg`,
  for example `workshop_09.jpg` or `foam-inserts_dubai-job.jpg`. The part before the underscore becomes
  the filter button, so a new category appears automatically. The page shows 12 photos and a
  "Load more photos" button reveals 12 more each time (change `GALLERY_PAGE` in `src/app.js`).
- **Home, banners, About, Materials:** `public/images/site/` and `public/images/materials/`.

Use landscape photos about 1200 x 900 px, under 300 KB each. Restart `npm run dev` if a new gallery photo doesn't show.
To add or rename a product, edit the `PRODUCTS` list in `src/app.js`; specifications can be set per product there too.
