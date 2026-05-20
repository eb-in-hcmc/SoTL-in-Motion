# SoTL in Motion

A submission site for the Scholarship of Teaching and Learning at **RMIT University Vietnam**. Faculty and staff use it to register projects — works-in-progress as well as completed work taking on new life after dissemination. Responses feed into a Google Sheet maintained by the SoTL coordinator.

**Live site:** _(add Vercel URL here once deployed)_
**Contact:** Dr. Ebony Coletu · ebony.coletu@rmit.edu.vn

---

## What's in this repo

| File | Purpose |
|---|---|
| `index.html` | The complete single-page site. No build step. Open in any browser to preview locally. |
| `google-apps-script.gs` | The Google Apps Script that receives submissions and appends rows to a Google Sheet. Lives in the Apps Script editor, not on the web server — kept here as the canonical copy. |
| `README.md` | This file. |

---

## How submissions flow

```
Visitor fills out the form on the site
        ↓
Browser POSTs JSON to the Apps Script Web App URL
        ↓
Apps Script writes a new row to the Google Sheet
```

The Web App URL is hardcoded in `index.html` (search for `GOOGLE_SCRIPT_URL`). If you ever rotate it, that one line is the only place to update.

---

## Editing the site

The whole site is a single file. Most edits are just find-and-replace.

### Common edits

- **Update conference dates or links** → search `2026/october/sotl-2026` in `index.html`
- **Update contact info** → search `ebony.coletu` in `index.html`
- **Change form fields, labels, or options** → search for the field name (e.g. `working`, `launched`, `artifacts`) in `index.html`. If you rename or add a field, also update `FIELDS` and `HEADERS` in `google-apps-script.gs` so the sheet columns stay in sync.
- **Tweak colors or fonts** → CSS custom properties at the top of the `<style>` block (`--rmit-red`, `--rmit-navy`, etc.)

### Deploy workflow

1. Edit `index.html` directly on GitHub (pencil icon on the file page), or locally and `git push`
2. Commit the change with a short message
3. Vercel detects the push and redeploys in ~20 seconds — no action needed

---

## Editing the Google Apps Script

The script lives in two places: this repo (canonical copy) and the Apps Script editor attached to the Google Sheet (the running deployment).

To update:

1. Edit `google-apps-script.gs` in this repo and commit
2. Open the Google Sheet → **Extensions → Apps Script** → paste the new code in
3. **Deploy → Manage deployments → pencil icon → Version: New version → Deploy**

The deployed URL stays the same across new versions, so `index.html` doesn't need updating.

---

## First-time setup

If you're setting this up from scratch (new sheet, new Vercel project), the order is:

1. **Create the Google Sheet** and paste `google-apps-script.gs` into its Apps Script editor
2. **Deploy as Web App** (Anyone can access) — copy the `/exec` URL it gives you
3. **Paste that URL** into `GOOGLE_SCRIPT_URL` in `index.html`
4. **Test locally** by opening `index.html` in a browser and submitting once; confirm a row appears in the sheet
5. **Push to GitHub**, then import the repo into Vercel — the site goes live at `<repo-name>.vercel.app`

Full setup instructions for the Apps Script side are in comments at the top of `google-apps-script.gs`.

---

## Project history

This site replaces an earlier outreach PDF that asked the same questions. The form structure mirrors that document, with two additions: a separate **Collaborators** field, and a **conference plans** question for the SoTL 2026 Conference in Melbourne (7 October 2026, Storey Hall).
