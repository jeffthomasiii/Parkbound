# Parkbound

A mobile-first national park trip planner with seasonal routes, travel budgets, offline itineraries and a digital park passport.

Serve the repository root with any static HTTPS host. For local development run `python3 -m http.server 8000` and open http://localhost:8000. No build step, API keys or accounts are required. Run `node test.cjs` to check the catalog and planning logic.

The 12 suggested trips use Southern California as a starting region for driving and regional airports for fly-and-drive itineraries. Times and spending defaults are estimates. The interactive map uses Leaflet and OpenStreetMap. Dashed lines indicate visit order. Tiles require internet access. Check road, trailer, pet and entry restrictions with each park before travel. Maps links and current park information require internet access.

Trips and visits stay in local browser storage. Export a backup from More before switching devices or clearing site data. Reopen after the first online visit to use cached resources. Update the cache version in sw.js when publishing changes.

Scenic artwork and badge illustrations are AI-generated. They are illustrative and unsuitable for wayfinding.

## Planning in version 1.3

Plan → Route & parks lets you choose half-day or full-day visits, skip stops, add travel days and set a departure date. Each included park starts on a new day. You can mark past visits without a date in More → Passport. Keeping or skipping visited parks affects only the plan being edited. Save before switching routes.

Budget → Fuel uses rough, editable state mileage sequences for drives from the Inland Empire or the listed regional gateways. Review the route after changing origin or removing parks. Include all miles in order, including the return drive. The Google Maps link sends the selected route and origin to Google when opened.

Fuel prices are a snapshot of [AAA state averages](https://gasprices.aaa.com/state-gas-price-averages/) from December 26, 2026. The median is across 50 state averages. Premium is the default. Enter current prices for each state as needed. Fuel range is MPG × tank gallons × usable fraction, rounded down to whole miles. Starting with a full tank, each interval is priced at its starting state, with an optional override at mile zero. The estimate counts only gallons consumed. Refill targets are approximate mileage markers. Check actual station availability separately.

## Park pages and onboarding in 1.4

Open More → Passport and tap a patch, or use Find a park to filter by name, state and visit status. Each guide includes a suggested duration for the park alone, a planning tip, official NPS homepage and planning links, a visit record and a personal note. Notes follow the park across itinerary outlines and are included in local backups. Route previews indicate the length of the whole trip. Parkbound is independent of the National Park Service.

Terms are presented once per browser per terms version, including after upgrading from a release without terms. Acceptance is separate from travel data and is never imported from a backup. Declining pauses the app and still allows export. More → Settings → About Parkbound provides the terms, tour replay and official NPS app link. Update termsVersion in guide.js when terms change and refresh the cache version in sw.js.

## Guided tour in 1.5

More → Settings → About Parkbound → Replay tour highlights seven controls in sequence. Use Next and Back to move between steps. Finish, Skip tour and Escape restore the previous screen. The spotlight is a preview so it cannot change trip or passport records. Existing users can replay the tour without accepting the same terms again.

## Custom trips in 1.6

Open Plan or My Trips and choose New trip +. Build your own lets you search the full passport by park or state. Explore unvisited parks starts with visited parks filtered out. To adapt a seasonal route, open that route and choose Customize a copy from New trip +.

Use Review order to move or remove stops, then Create plan. Adjust the time at each park under Route & parks and save your trip. Reopen it in My Trips to view the itinerary or map.

Choose the order and a driving gateway. Check mileage under Budget → Fuel after changing the route. Additional map points are approximate park locations from the [national park list](https://en.wikipedia.org/wiki/List_of_national_parks_of_the_United_States). Check official park directions for entrances, ferries and flights.

## Driving plans in 1.7

Select a starting point in Plan, then open Route & parks → Driving plan. The suggested order compares reversals of groups of stops, keeps the endpoints fixed and only proposes changes that save estimated mileage. Review the proposed sequence and save the updated plan. Check travel days and reservations separately.

The offline model uses 71 city gateways and approximate driving corridors to 56 park access points. Channel Islands and Dry Tortugas end at mainland or Keys departure points. The remaining eight parks, disconnected regions and unrecognized starting cities require manual mileage or separate trips. Select a nearby gateway to approximate a different origin. Automatic plans support up to 30,000 miles.

The model finds the shortest available path in this limited network for each leg. Mileage and state boundaries are rough estimates. Times use 38 mph under 100 miles, 46 mph under 250 miles and 54 mph for longer legs. Traffic, weather, seasonal closures, vehicle restrictions, local touring, breaks, flights and boat crossings are outside the model. Confirm routes and distances with navigation tools before travel.

Budget → Fuel → Top-off plan shows cumulative mileage targets. When a gateway town falls within the final 20% of usable range and within 25 miles of the target, Parkbound can move the refill earlier and recalculate from that point. A town suggestion does not verify station locations, operating hours or fuel stock. Update snapshot prices before budgeting.

Manual mileage overrides automatic totals. To resume automatic estimates, open Driving plan and choose Replace manual mileage. Trips with no mileage display a subtotal excluding fuel.

