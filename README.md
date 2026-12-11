# NOIRCESS

Technology. Innovation. Impact.

The original static website remains at repository root. The isolated next-generation application is under `web/` on `feature/noircess-next`; do not change production project settings during migration.

## Foundation development
Requires Node.js 22+ and npm. From the repository root:

```sh
cd web
npm install
npm run dev
npm test
npm run lint
npm run typecheck
npm run build
npm start
```

Generate and commit the real web/package-lock.json after a successful registry install; subsequent installs should use npm ci. The migration environment could not resolve the npm registry, so no synthetic lockfile is included. Recheck framework security advisories before promotion. Asset preparation copies allowed image/icon files from the original assets directory to generated web/public/assets; never place manually managed files there. No environment variables are required for the transitional form (existing Formspree endpoint). Future server contact integration must keep secrets server-side.

Six core routes: /, /products, /solutions, /work, /company, /contact. Legacy HTML aliases redirect to corresponding clean routes. Old files are retained as content references, not served by the new app. The new pages contain deliberately minimal baseline content; full page migration, detail routes, brand components, search, legal and contact API are later tasks. No test enquiries should be sent to real recipients without approval.

See [workstreams](docs/NOIRCESS-NEXT-WORKSTREAMS.md), [baseline](docs/engineering-baseline.md) and [asset review](docs/public-asset-review.md).
