# Portfolio tracker

This is a separate Node/Express service that records portfolio events in Google Sheets.

## Setup

1. Create a Google service account and share the target sheet with its email as an Editor.
2. Copy `.env.example` to `.env`, then fill in the account values, Sheet ID, and allowed frontend URL.
3. Run `npm install` then `npm start` from this `server` directory.
4. Deploy this folder as its own Node service (for example, on Render) and set the same environment values there.
5. Set `VITE_ANALYTICS_URL` on the Vercel portfolio project to the tracker service URL, without `/api/track`.

On the first event, the service creates a `Site Analytics` tab with named columns and IST timestamps, plus an `Overview` tab with event counts and top pages/projects. It migrates valid existing events from `Sheet1` into the new tab and leaves the original tab untouched. Visitor IP addresses are recorded after the session ID, followed by a city-level estimate from a local GeoIP database. Precise browser location is collected only when a visitor opts in and grants browser permission.

Tracked events: page views, session end, project-link clicks, resume downloads, and contact-link clicks. The frontend sends no data until `VITE_ANALYTICS_URL` is configured. Because IP addresses are personal data, keep the spreadsheet access limited to intended viewers.
