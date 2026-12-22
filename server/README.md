# Portfolio tracker

This is a separate Node/Express service that sends anonymous portfolio events to a Google Sheet.

## Setup

1. Create a Google service account and share the target sheet with its email as an Editor.
2. Copy `.env.example` to `.env`, then fill in the account values, Sheet ID, and allowed frontend URL.
3. Run `npm install` then `npm start` from this `server` directory.
4. Deploy this folder as its own Node service (for example, on Render) and set the same environment values there.
5. Set `VITE_ANALYTICS_URL` on the Vercel portfolio project to the tracker service URL, without `/api/track`.

Tracked events: page views, session end, project-link clicks, resume downloads, and contact-link clicks. The frontend sends no data until `VITE_ANALYTICS_URL` is configured.
