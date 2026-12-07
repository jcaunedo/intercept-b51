# Intercept Live · Monitoring

The Monitoring page of Intercept Live on its own: a clinician's panel of patients as live bedside monitors, with its
filters, the live feed, the alert modal and alert toasts. A trimmed copy of the page from the Intercept UCL repo, made to
be shown on its own (a portfolio piece), so the rest of the app isn't in it.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check, then build to dist/
npm run preview  # serve dist/ as it will be hosted
```

## Deploy on Netlify

Connect the repo in Netlify; `netlify.toml` sets everything: build command `npm run build`, publish folder `dist`,
Node 22. The page is one static HTML file plus its assets, with relative paths, so it also works from a subfolder or in
an iframe. It's marked `noindex` (in `index.html` and a Netlify header) so the demo URL stays out of search results;
remove both to let search engines index it.

## What's in it, and what isn't

- **Works:** the Monitoring panel (hospital tabs, search, quick filters, the Filters panel, sort, views, list), the live
  feed panel, the alert modal (with its video consult, messages and pathway), alert toasts, the account menu's status
  and preferences, light and dark mode. The sample data is a scripted live feed: vitals move, alerts fire, change and
  resolve on a loop.
- **Shown but inert:** the Sidebar's other items (Ask Intercept Live, Inbox, Messages, Protocols, Patients, Schedule,
  Analytics, Documentation, Support). Cards and alerts don't open a patient's page.
- **Not in the source:** the other pages' code. Where the page still needs their types, the file is a type declaration
  (`.d.ts`: type shapes only, no UI). Ask Intercept Live, the census list and the huddle call render nothing
  (`src/layouts/intercept-live/intercept-live.tsx`, top of the file).

## Structure

- `src/main.tsx`, `src/app/monitoring-demo.tsx`: the entry, and the page with its sample data.
- `src/layouts/intercept-live/`: the app shell (Sidebar, header), the Monitoring panel, the alert modal and the sample
  data they use, as in the source repo, trimmed.
- `src/components/`, `src/lib/`, `src/styles/`: the UCL components, motion and tokens the page uses.

The copy doesn't follow the source repo: a change there reaches this one only by copying it again.
