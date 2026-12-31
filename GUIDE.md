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


## Explore and trip readiness in 1.8

Explore ranks the 12 seasonal routes locally. Season contributes 35%, unvisited park share 25%, distance to the first stop 20%, spending target 10% and travel mode 10%. Peak timing is 60–90 days ahead of a representative date for each season. Unknown factors receive half credit. Two additional picks favor later travel windows. Why this trip? explains the recommendation without changing the current draft.

The distance estimate uses a supported home gateway. Budget comparisons use your latest edited spending target and current rates on a fresh seasonal plan. They omit trip-specific bookings and receive neutral credit when airfare or driving costs are unknown. Trailer and motorhome preferences favor itineraries without a boat transfer. Always confirm road and site restrictions.

Open My Trips → Itinerary → Trip readiness or Plan → Route & parks → Trip readiness. Add lodging, record permits and deadlines, keep rig notes, review park links, and check packing tasks. Use Save trip or Update trip to record changes in My Trips. Deadlines appear inside the planner. Make bookings separately with the provider.

Active stays replace the fallback nightly rate for the number of nights entered. Check for overlapping stays, additional rooms and changes in dates. Cancelled bookings and skipped parks are excluded from the estimate. Enter permit and other fees separately in Budget.

Companion animal examples link to the National Park Service pet guidance for [Zion](https://www.nps.gov/zion/planyourvisit/pets.htm), [Bryce Canyon](https://www.nps.gov/brca/planyourvisit/pets.htm), [Capitol Reef](https://www.nps.gov/care/planyourvisit/pets.htm), [Arches](https://www.nps.gov/arch/planyourvisit/pets.htm), [Canyonlands](https://www.nps.gov/cany/planyourvisit/pets.htm), [Joshua Tree](https://www.nps.gov/jotr/planyourvisit/pets.htm), [Death Valley](https://www.nps.gov/deva/planyourvisit/pets.htm), [Channel Islands](https://www.nps.gov/chis/planyourvisit/pets.htm) and [Yellowstone](https://www.nps.gov/yell/planyourvisit/pets.htm). For other parks, use the linked park planning resources to check current policies.

Print & share previews names, dates, trip costs, route details and active bookings. Keep sensitive information in private fields. The itinerary omits private notes, rig details, packing tasks and confirmation numbers. Sharing uses the device share sheet with clipboard and text file fallbacks. Local data backups include all private fields in plain text.


## Travel intelligence and park conditions in 1.9

Open **Plan → Route & parks → Park conditions** or **My Trips → Itinerary → Trip readiness → Park conditions**. Choose a stop, or open a park from the passport or map. Preview a date and compare half-day, full-day and longer visits without editing your itinerary.

- **Conditions and closures** open the park’s official NPS page. Check road access, trail restrictions and operating hours there before leaving. Parkbound does not monitor closures in the background.
- **Weather** uses the [National Weather Service API](https://www.weather.gov/documentation/services-web-api) on request. It sends the park pin, with no need for your GPS position. Current alerts apply to that point. A date outside forecast coverage shows the next available periods separately. Weather requests and external pages require a connection.
- **Offline planning** includes regional seasonal guidance, outing ideas and estimated sunrise and sunset at the park pin in local time. Terrain, elevation and travel within a park can change what you experience.
- **Booking reminders** prefill an editable reservation for an included park. Check the linked provider for actual availability. Specific guidance covers selected campgrounds at Zion, Arches, Grand Canyon, Joshua Tree and Yosemite, plus Haleakalā sunrise. Elsewhere, 90 days is a suggested planning checkpoint. Saving a record neither reserves space nor schedules a push notification.
- **Compare entrance passes** uses a 2026 snapshot of [NPS fees and passes](https://www.nps.gov/planyourvisit/passes.htm) and the individual park fee pages linked in the comparison. Review party size, residency, eligibility and future rates. The estimate assumes one private vehicle and one standard admission per stop, with daily Isle Royale fees and shared Sequoia and Kings Canyon entry within seven days. Undated trips use peak rates. Other costs such as camping, tours, parking and ferries remain separate.
- **Apply to budget** adds your choice to existing manual fees. Remove duplicates from Flights, fees & other. Choose No automatic entry fees to return to manual budgeting. Save or update the trip to retain changes.

## Road routes in 1.10

Open **Map → Drive** or **Plan → Route & parks → Driving plan**.

1. Edit drive preferences to end at the final park or include the return or airport leg. The default daily driving limit is six hours. Long legs show suggested overnight splits. Review your dates and book lodging separately. Manual mileage stays in effect until you change it.
2. Choose **Find road routes**. Use the preset start or search a US city, street address or public landmark. You can also enter latitude, longitude. Confirm the correct match. A search inside this screen changes the trip origin only when you apply a route.
3. Compare miles, drive time and fuel. Additional options depend on the router. **Use this route** updates the draft. Save or update the trip to retain the route. The solid road line is a simplified car route to approximate access points. Dashed lines show visit order. Check road openings and vehicle restrictions independently. Ferry parks use the mainland departure point. Eight transfer destinations need separate arrangements.
4. **Fuel & top-offs → Top-off plan → Find nearby fuel** checks mapped stations near a point up to ten route miles before the target. Results include off-route stations. Confirm access, range, stock and hours. On long legs, lodging and campground links search near suggested breaks.
5. **Weekly fuel prices** accepts a personal [EIA key](https://www.eia.gov/opendata/register.php). This optional feature requests the selected grade and uses reported state prices, then regional averages, then built-in prices. Manual and starting-price overrides have priority. Opening Fuel after seven days refreshes eligible trips while a key remains in memory. Reloading clears the key. Dated prices persist with a saved trip. These are estimates, not pump quotes.

Road lookups use [Photon](https://photon.komoot.io/) for address text and [OSRM](https://project-osrm.org/) for coordinates. Estimated state crossings sample a simplified line against [US Atlas](https://github.com/topojson/us-atlas) Census boundaries via jsDelivr. Missing coverage falls back to a proportional split using the draft mileage. Verify state allocations when changing origins. Station searches use [Overpass](https://overpass-api.de/) and send a single route point. Map and routing data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). These shared services are intended for occasional interactive use. Configure dedicated services before scaling. Use the existing offline plan if online searches fail. Saved route lines can be displayed offline but map tiles need a connection.

Changing origin, direction or included stops clears an incompatible road result. Calculate again to restore the road line. Local backups include the exact route and any address. Public itinerary text omits the precise origin of an online route.

## RV, camping & pets in 1.11

Open **Plan → Route & parks → RV, camping & pets** or use **Trip readiness**. Individual map stops and passport profiles also open the park checks. A passport park outside the current itinerary uses the active travel profile for preview only.

1. Choose **Change travel party** for dogs and travel mode. Choose **Set up vehicle** to record loaded measurements in feet, inches and pounds. Include mirrors, racks and rooftop equipment. For trailers, record the trailer alone, the measured hitched combination and hitch-to-rear-axle distance separately. Zero means unknown. Set sleeping equipment, required hookups and dump access.
2. Open each stop. Warnings concern named roads or individual campground options. They do not establish that your route uses that road or that another approach is safe. Leave room for parking, clearance, slides and turns. The router uses passenger-car data and does not route around restrictions.
3. Choose **Check a specific campsite** to compare a listing's actual limits, dog policy and amenities. Select which equipment the limit covers. Results are temporary. Only the site name and park carry into a new stay. Use **Add to stays** for a listed campground. Replace the draft nightly allowance with the provider quote, verify dates and nights and save the record. This does not make a reservation. Save or update the trip in My Trips.
4. Profiles are local to each trip, one per travel mode, and copy forward into new plans. Local backups include measurements and private notes. Shared itineraries omit this information and include a brief pet note per stop when dogs are traveling.

The December 2026 snapshot includes companion animal guidance for 64 parks and 31 campground examples across the 12 seasonal routes. Campground and road coverage is selective. Unknown limits and seasonal amenities need confirmation. Live availability is outside Parkbound. Nearby searches open Google Maps with the park or ferry gateway and category. Service animal rules differ.

Official links are included in each park screen. Examples include [Zion large vehicles](https://www.nps.gov/zion/planyourvisit/large-vehicles.htm), [Glacier road limits](https://www.nps.gov/glac/planyourvisit/maps.htm), [Death Valley rules](https://www.nps.gov/deva/learn/management/rules-and-regulations.htm), [Upper Pines](https://www.nps.gov/yose/planyourvisit/pinescampgrounds.htm), [Devils Garden](https://www.recreation.gov/camping/campgrounds/234059), [Joshua Tree camping](https://www.nps.gov/jotr/planyourvisit/jumbo-rocks-campground.htm) and [NPS pets](https://www.nps.gov/subjects/pets/index.htm). Recheck alerts and individual listings before traveling.

## Trip management in 1.12

Open My Trips → Itinerary → Trip calendar. Use Dates & parks to set departure and visit lengths. Tap a visit to choose its start or drag it within the displayed week. The driving order stays fixed. Later visits shift and the estimate updates. Two adjacent half days can share a date. Check the drive and park access separately. Changing visit lengths resets custom spacing after confirmation.

Booking dates stay fixed. Review warnings for overlapping stays, bookings beyond the trip, and permits outside a park visit. Set deadlines in Booking reminders. Export a .ics snapshot for Google or Apple Calendar. Pending deadlines request a one-day alert. Verify alerts in your calendar and replace old imports after changes. Parkbound does not send background notifications.

Spending compares logged amounts with the current estimate. Save or update the trip after edits. Finish trip saves it to My Trips → Saved → History without marking parks visited. Open a past itinerary to reopen it. Private backups include expenses. Calendar files omit expense records, private notes and booking references.
