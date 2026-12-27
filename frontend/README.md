# AXIZ Production

The frontend uses Next.js App Router with static HTML exports. Run these commands from frontend with Node.js 24 and npm.

- Install dependencies with `npm ci`.
- Run `npm run dev` or `npm start` for local development on http://localhost:3000.
- Run `npm run build` and then `npm test` to generate and verify the HTML in `out/`.
- Run `npm test -- http://localhost:3000` to check a running server.

Firebase Hosting serves `out/` with clean URLs. Upload the entire export including `_next/` and the route data files. The previous CRA build folder and ZIP are obsolete.

Set SITE_URL in .env.local before building to change the default https://axizpro.com canonical origin. Set NEXT_PUBLIC_BACKEND_URL to the public contact API origin. The previous REACT_APP_SITE_URL and REACT_APP_BACKEND_URL names are also accepted.

Page routes live in src/app, interactive views in src/views and shared metadata in src/lib/seo.js.
