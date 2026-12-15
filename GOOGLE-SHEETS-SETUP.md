# Gurgaon Luxury Homes — Google Sheets setup

The website frontend is in `index.html`. The Google Apps Script backend is in `apps-script/Code.gs`.

## 1. Create the database spreadsheet
1. Sign in to the Google account where you want to keep property data and buyer enquiries.
2. Create a blank Google Sheet named **Gurgaon Luxury Homes Database**.
3. Copy the spreadsheet ID from its URL: the text between `/d/` and `/edit`.

## 2. Create the Apps Script backend
1. In the Sheet, open **Extensions → Apps Script**.
2. Replace the editor contents with the complete contents of `apps-script/Code.gs`.
3. In the code, replace `PASTE_YOUR_GOOGLE_SHEET_ID_HERE` with the spreadsheet ID.
4. In Apps Script, open **Project Settings → Script Properties → Add script property** and add both:
   - `SHEET_ID` = your private Google Sheet ID (do not put it in the public repository).
   - `ADMIN_PIN` = choose a private PIN that you do not use elsewhere. Never add it to the website code.
5. Save the project.
6. Select `setupSheets` in the function dropdown and click **Run**. Approve the requested Google Sheets permissions. This creates the Properties and Enquiries tabs.
7. Click **Deploy → New deployment → Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Deploy and copy the Web app URL ending in `/exec`.

The web app must be accessible to the website so visitors can submit their own enquiry and the public site can read only active property listings. The public list action does not return the Enquiries tab.

## 3. Connect the website
1. Open `index.html` in this repository.
2. Find `PASTE_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE`.
3. Replace it with the deployed Web app URL (keep the quotation marks).
4. Commit the change. GitHub Pages will publish the update.

## 4. Use the portal
- Open the website and scroll to **Admin: Manage property listings**.
- Enter the private Admin PIN you configured in Script Properties.
- Add a property with its name, type, location, price and optional photo URL.
- Published listings appear in the public Properties section.
- Buyer enquiries are appended to the private **Enquiries** tab after the visitor consents. WhatsApp also opens so the visitor can review and send the message.

## Important
- Keep the spreadsheet private. Do not share the Enquiries tab publicly.
- Never put the Admin PIN in `index.html`, a public repository, or a WhatsApp message.
- The website is an independent listing/enquiry portal, not a developer's official site.
- Verify listing permissions, prices, availability and property documents before publishing.
