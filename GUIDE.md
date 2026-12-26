# Parkbound

A mobile-first national park trip planner with seasonal routes, travel budgets, offline itineraries and a digital park passport.

Serve the repository root with any static HTTPS host. For local development run `python3 -m http.server 8000` and open http://localhost:8000. No build step, API keys or accounts are required. Run `node test.cjs` to check the catalog and planning logic.

The 12 suggested trips use Southern California as a starting region for driving and regional airports for fly-and-drive itineraries. Times and spending defaults are estimates. The interactive map uses Leaflet and OpenStreetMap. Dashed lines indicate visit order. Tiles require internet access. Check road, trailer, pet and entry restrictions with each park before travel. Maps links and current park information require internet access.

Trips and visits stay in local browser storage. Export a backup from More before switching devices or clearing site data. Reopen after the first online visit to use cached resources. Update the cache version in sw.js when publishing changes.

Scenic artwork and badge illustrations are AI-generated. They are illustrative and unsuitable for wayfinding.
