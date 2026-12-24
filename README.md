# ChartPulse browser extension

See the trend bias of any stock, index, forex pair, coin or commodity, and today's biggest movers, from your browser toolbar.

![The ChartPulse popup with a watchlist](docs/screenshot.png)

- **Search** more than 900 markets by name or ticker
- **Watchlist** of up to 20 markets, kept in your own browser
- **Gainers and losers** across every market ChartPulse follows
- One click opens the full page on [chartpulse.io](https://chartpulse.io/)

## What it can access

One permission: `storage`, to remember your watchlist. It cannot read the pages you visit, your tabs or your history. The only server it talks to is `chartpulse.io`, for the markets on your watchlist and the text you type in the search box. Details: [privacy policy](https://chartpulse.io/legal/privacy#browser-extension).

## Run it from source

1. Download this repository.
2. Open `chrome://extensions` and switch on **Developer mode**.
3. Choose **Load unpacked** and pick this folder.

Plain HTML, CSS and JavaScript. No build step, no libraries.

## Notes

Trend bias describes the current trend on four timeframes. It is not a forecast. Prices can be delayed. For education and research only, not investment advice.
