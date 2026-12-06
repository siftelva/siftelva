# Siftelva website (GitHub Pages)

Static site: HTML + CSS + vanilla JS. The files in this folder ARE the website (index.html is at the top level).

## Files
- `index.html`, `privacy.html` — pages
- `css/styles.css` — design (colours/fonts at the top)
- `js/config.js` — email and WhatsApp shown on the site
- `js/main.js` — menu, tabs, contact form
- `assets/`, `favicon.ico` — logos and icons
- `.nojekyll` — tells GitHub Pages to serve files as-is (keep it)

## Publish on GitHub Pages (free)
1. Create an account at https://github.com and click **New repository**. Name it `siftelva` (or `yourusername.github.io` for a root address). Set it to **Public**.
2. Click **uploading an existing file**, drag in everything from this folder (including the `assets`, `css`, `js` folders, and the `.nojekyll` file; if hidden files won't drag, create an empty file named `.nojekyll` via *Add file → Create new file*). Click **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, branch **main**, folder **/(root)**, then **Save**.
4. After 1–2 minutes your site is live at `https://YOURUSERNAME.github.io/siftelva/`.
5. **Update later:** open a file in the repo, click the pencil, edit, and **Commit changes**; or upload replacements. Changes go live in about a minute (hard-refresh with Ctrl+F5).

## Custom domain (optional, e.g. siftelva.com)
Buy the domain, then in **Settings → Pages → Custom domain** enter it and follow GitHub's DNS instructions (tick *Enforce HTTPS*).

## Contact form (important, one-time step)
The form sends inquiries to the email in `js/config.js` using FormSubmit (free, no account).
- It must be tested on the **live https site**, not by double-clicking the file; browsers block it from a local file.
- **First time only:** send one test inquiry from the live site. FormSubmit emails an activation link to your inbox (check Spam). Click it. After that every inquiry arrives by email.
- The site shows "sent" only when FormSubmit confirms delivery.

## Edit prices / services
In `index.html` search for `EDIT PRICES HERE` (pricing) and `id="services"` (services). Keep the "Service required" dropdown (`id="f-service"`) in sync with service names.

## Pre-launch checklist
- [ ] Site opens on your GitHub Pages address; all links, tabs, FAQ items and the mobile menu work
- [ ] Form test sent and activation link clicked; a second test arrives in your inbox
- [ ] Prices match what you want to quote
- [ ] Sample section still says "Illustrative Sample — Not a Real Client Engagement"
- [ ] No client, result or guarantee claims added
