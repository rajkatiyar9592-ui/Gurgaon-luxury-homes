# Add a new property to Gurgaon Luxury Homes

This website is a static GitHub Pages website. A new property must have its own HTML page to be individually crawlable and eligible to appear in Google Search. Adding a card only to the homepage is not enough for a reliable dedicated Google result.

## Daily listing workflow (phone-friendly)

1. Open the repository: https://github.com/rajkatiyar9592-ui/Gurgaon-luxury-homes
2. Open the `properties` folder. If it does not exist, create it.
3. Choose **Add file → Create new file** and name it `properties/your-property-name.html` (use lowercase words and hyphens).
4. Copy the contents of `property-template.html` from the repository root into the new file.
5. Replace every square-bracket placeholder:
   - property name, property type, sector and Gurgaon location
   - a unique page title and 1–2 sentence meta description
   - image URL (use a photo you own or have permission to use)
   - verified configuration, area, price and features
   - canonical URL, using the exact new page URL
   - WhatsApp message property name (URL-encode spaces as `%20`)
6. Do not publish placeholder text, guessed amenities, unverified prices or a copied description from another listing.
7. Commit the new file to the default branch.
8. Open `sitemap.xml`, add a new `<url><loc>FULL_PAGE_URL</loc><lastmod>YYYY-MM-DD</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>` entry, and commit it.
9. In Google Search Console, use **URL inspection**, paste the exact new page URL, and select **Request indexing** if available.

## Important

- Keep the page publicly accessible and linked from the homepage or the relevant Homes/Commercial category page.
- Every property page needs a unique title, description, accurate text and a working image.
- Google decides whether and when to index or show a page. Indexing requests do not guarantee inclusion or ranking.
- Search results can take days or longer to update.
- The existing Admin Panel in `index.html` is not connected to a live database. It cannot publish a new property by itself. Do not rely on it to publish listings.
- Never put a buyer's private phone number on the site without their permission.

## Existing property pages

- ROF Pravasa: https://rajkatiyar9592-ui.github.io/Gurgaon-luxury-homes/homes/rof-pravasa.html
- Laburnum Homes: https://rajkatiyar9592-ui.github.io/Gurgaon-luxury-homes/homes/laburnum-homes.html
- VISTA CENTRE: https://rajkatiyar9592-ui.github.io/Gurgaon-luxury-homes/commercial/vista-centre.html
