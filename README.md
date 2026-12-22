# File storage cost sizer

A one-page calculator that compares three ways to move file server data to the Microsoft cloud:

1. All SharePoint Online
2. All Azure Files
3. A mix of both

It includes storage, backup, usage fees and network costs, and forecasts 12 and 36 months.

## Use it

Open `index.html` in a browser. There is nothing to install or build. What you type stays in your browser. "Copy link" puts your numbers in the link, so only share it with people who may see them.

## Prices

Defaults are US list prices for East US, read on 22 December 2026. Every price can be changed on the page, and each one shows its source. Prices marked "confirm" came from third-party guides or forums.

To change a default, edit the `RATES` list in `index.html`.

## Limits

This is a planning estimate, not a quote. It does not include Microsoft 365 licenses, moving the files, tax or discounts. The usage allowance ($4 per TB) is an estimate, not a Microsoft price. Not affiliated with Microsoft.

## Test

```
node --test tests/*.test.js
```
