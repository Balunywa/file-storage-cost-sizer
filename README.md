# File storage cost sizer

A web app that compares four ways to move file server data to the Microsoft cloud: SharePoint, OneDrive, Azure Files, or a mix. It includes storage, licenses, backup, usage fees and network costs.

**Open it:** https://balunywa.github.io/file-storage-cost-sizer/

## What it does

- Suggests an option based on what kind of files you have, and names any cheaper one
- Walks through three short steps, then shows results on one page
- Prices every Azure Files fee separately: space, writes, reads, snapshots, file details, backup, downloads, VPN and private link
- Shows a line-by-line breakdown, a three-year forecast and a what-if table
- Downloads an Excel workbook or a PDF report
- Answers common questions, with links to Microsoft's pages

Your numbers stay in your browser. "Copy link" puts them in the link, so only share it with people who may see them.

## Prices

Defaults are US list prices for East US. You can change every price in the app, and each one shows its source.

- **Azure storage, reads, writes, backup and VPN:** a GitHub Action reads Microsoft's public [Azure price list](https://prices.azure.com/api/retail/prices) every Monday and saves changes to `prices.json`. It stops if a price is missing or moves by more than half.
- **Everything else:** typed in by hand on 22 December 2026. Microsoft 365 prices are not in that list. Prices marked "confirm" came from third-party guides or forums.

To change a default, edit `RATES` in `engine.js`.

## Limits

This is an estimate, not a quote. It uses public list prices. Enterprise agreement, partner and volume pricing is not included, and neither are enterprise costs such as support plans, security tools, staff time, training and tax. Licenses you already own are left out too. How often files are read and written is an estimate unless you enter your own numbers. This is an independent tool, not made or endorsed by Microsoft.

## Files

| File | What it is |
|---|---|
| `engine.js` | The prices and all the maths |
| `app.js`, `index.html`, `style.css` | The page |
| `export.js` | Excel and PDF downloads |
| `scripts/update-prices.mjs` | Weekly Azure price update |
| `vendor/` | ExcelJS, jsPDF and jsPDF-AutoTable, with their licenses |

Run the tests with `node --test tests/*.test.js`.
