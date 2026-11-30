# Warehouse UI

React and TypeScript frontend for managing warehouse inventory and tracking occupancy and shuttle status. Admins manage users and inventory, auditors review analytics, and technicians perform pallet movements. See [Design](DESIGN.md) and [AI usage](AI_USAGE.md).

## Repositories and hosted URLs

| Component | Repository | Hosted URL |
| --- | --- | --- |
| Frontend | [warehouse-ui](https://github.com/Arshadkvk/warehouse-ui) | Pending confirmation of the Vercel deployment URL |
| API | [warehouse-api](https://github.com/Arshadkvk/warehouse-api) | Pending confirmation of the Render deployment URL |

## Demo access

Contact the project author for the hosted Admin, Auditor, and Technician demo credentials.

The Render API runs on the free tier. The first login or API request may take longer while the service starts.

## Local setup

Start the Django API using the [backend setup instructions](https://github.com/Arshadkvk/warehouse-api). In the frontend root, create `.env` with `VITE_API_BASE_URL=http://127.0.0.1:8000`. Use the API origin without an `/api` suffix.

```cmd
npm ci
npm run dev
```

Open `http://localhost:5173`. Run `npm run build` to build the production bundle in `dist/`. Set `VITE_API_BASE_URL` to the hosted API origin for the Vercel build. The Vercel rewrite directs frontend routes to `index.html` so direct navigation works.

## Browser tests

Run against a dedicated demo database because the suite creates users and performs stock operations. Run `npx playwright install chromium` once, then start the frontend and API. In the CMD window that will run the tests, set the six variables to match the accounts created by `seed_demo`.

```cmd
set "EVAL_ADMIN_USERNAME=your_admin_username"
set "EVAL_ADMIN_PASSWORD=your_admin_password"
set "EVAL_AUDITOR_USERNAME=your_auditor_username"
set "EVAL_AUDITOR_PASSWORD=your_auditor_password"
set "EVAL_TECHNICIAN_USERNAME=your_technician_username"
set "EVAL_TECHNICIAN_PASSWORD=your_technician_password"
npm test
```

Playwright defaults to `http://localhost:5173`. Set `UI_BASE_URL` to test a different frontend and `API_BASE_URL` to override the direct API check's default of `http://127.0.0.1:8000`. The JSON report is written to `test-results/results.json` by default.

The supplied Playwright run recorded **1 passed and 20 failed** out of 21 tests. The unauthenticated redirect passed. The other tests stopped because the evaluation account environment variables were missing. A passing authenticated run remains unverified.
