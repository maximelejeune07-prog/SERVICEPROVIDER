# IGNITY Service Provider Directory

A single-page web app for browsing IGNITY's vetted service provider network.

## Deploy on Netlify (3 steps)

1. Go to [netlify.com](https://netlify.com) and log in (or create a free account)
2. From the dashboard, click **"Add new site" → "Deploy manually"**
3. Drag and drop this entire folder onto the upload area — done ✓

Your site will be live at a `*.netlify.app` URL within seconds.

---

## Connect your Google Sheet (optional)

To use a live Google Sheet as the data source instead of the hardcoded fallback:

1. Open your Google Sheet (columns: `categorie, service, prestataire, note, references, contact_interne, contact_externe`)
2. **File → Share → Publish to web → Sheet 1 → CSV format → Publish**
3. Copy the generated URL
4. Open `data.js` and replace the `GOOGLE_SHEET_CSV_URL` value at the top of the file
5. Redeploy on Netlify (drag & drop again)

The app will show a **"Données live"** badge when the Sheet is fetched successfully, or **"Données locales"** if the fetch fails (fallback to hardcoded data).

---

## File structure

```
/
├── index.html   ← full UI (search, filters, cards, modal)
├── data.js      ← hardcoded fallback data + Google Sheet URL config
└── README.md    ← this file
```

## Local preview

Open `index.html` directly in your browser — no build step required.
