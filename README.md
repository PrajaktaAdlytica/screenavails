# ScreenAvails · The Edit Suite

A responsive concept website and browser-local Rights Availability workbench for an independent film and television distributor.

- `npm ci` installs the locked dependencies.
- `npm run dev` starts the Vite preview.
- `npm run build` produces a static client and the bundled Sites Worker.
- `npm run test:sites` checks the asset and route-fallback behavior after building.

The workbench at `/demo/workbench` uses fictional agreements. North Relay can be approved for English only after both sources are opened and the later amendment is selected. Ivory Weather stays open pending an executed schedule. Use “Download simulated decision” to export each reviewed record. The pilot and contact forms demonstrate browser-local completion. Preview events contain predefined interaction categories only.

Original film images are included in `public/media`. The font and icon license files are next to their respective assets. Simplified geographic outlines are from [World GeoJSON](https://github.com/johan/world.geo.json).

## Vercel

1. Open [Vercel New Project](https://vercel.com/new), connect GitHub, and import `PrajaktaAdlytica/screenavails`.
2. Use the repository root and the Vite framework preset. The committed configuration runs `npm run build`, serves `dist/client`, and rewrites direct page requests to the app shell. This version needs no environment variables.
3. Deploy from `main`. Open the assigned URL and refresh `/products/rights-availability`, `/demo/workbench`, and `/sign-in` to check direct links. Subsequent pushes to the production branch trigger new deployments.

The sign-in, pilot, and contact flows are browser previews. The published site uses fictional case records and does not send requests or authenticate accounts.
