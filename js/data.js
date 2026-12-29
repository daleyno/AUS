/* ==========================================================================
   AUSTIN ITINERARY DATA. Everything you would want to edit lives here.

   ENTRY FIELDS
     t      time as shown (Central unless tz is set)      tz   "PT"
     k      kind: wake walk drive ride meal coffee see shop hotel sky drinks
                  music swim airport car flight
     n, d   name, one-line description (from the PDF)
     state  confirmed | rsvp | optional | verify          (reservation sign)
     hold   "deadline"  time that cannot slip             (red sign)
     sky    [status, note]  along | leash | patio | turns | check   (only where she is with us)
     at     address         map  Apple Maps search text
     more   [[label, text], ...]                          (Details)
     links  [[label, url], ...]
     walk   miles that count towards the day; est:true when not map-measured
   ROUTE    {route:{...}} a walking route sign, placed above the entries it covers
   CHOICE   {choice:"id"}  a plan selector followed by the entries it controls

   Distances marked "measured" were routed on OpenStreetMap footpaths on
   28 Dec 2026. Everything else is an estimate and is labelled that way.
   ========================================================================== */
window.AUS = window.AUS || {};

AUS.STEPS_PER_MILE = 2200;

AUS.trip = {
  flights: [
    { code: "AA 1711", line: "American Airlines", from: ["LAX", "Los Angeles", "3:22 PM", "PT"], to: ["AUS", "Austin", "8:15 PM", "CT"], date: "Mon 28 Dec 2026" },
    { code: "AS 352", line: "Alaska Airlines", from: ["AUS", "Austin", "3:33 PM", "CT"], to: ["SEA", "Seattle", "6:19 PM", "PT"], date: "Sat 2 Jan 2027" }
  ]
};

AUS.days = [
/* ------------------------------------------------------------------ MONDAY */
{ id: "mon", num: 1, wk: "Mon", day: "Monday", dd: "28", date: "December 28, 2026",
  title: "Arrival & cocktails", place: "Los Angeles → Austin",
  glance: "Rental pickup, check-in and a nightcap.", key: "AA 1711 lands about 8:15 PM",
  intro: "AA 1711 from Los Angeles, the rental car, then a drink near home. All times are Central unless marked PT.",
  around: "Flight, then rental car", fixed: "National pickup at 9:00 PM",
  entries: [
    { t: "3:22 PM", tz: "PT", k: "flight", n: "Depart Los Angeles", d: "American Airlines AA 1711.", flight: 0 },
    { t: "8:15 PM", k: "airport", n: "Arrive in Austin", d: "Estimate. Scheduled arrival 8:23 PM." },
    { t: "8:30 PM", k: "airport", n: "Baggage claim", d: "Collect bags and take Sky outside.", sky: ["along", "First stop outside"] },
    { t: "8:50 PM", k: "walk", n: "Walk to National", d: "Cross through the garage.", walk: 0.2, est: true,
      more: [["Way there", "Leave the terminal and take one of the marked crosswalks across the garage to the Rental Car Facility."]] },
    { t: "9:00 PM", k: "car", n: "Pick up rental car", d: "Inspect the car and load luggage.", at: "3819 Presidential Blvd", map: "National Car Rental, 3819 Presidential Blvd, Austin, TX",
      links: [["National at AUS", "https://www.nationalcar.com/en/car-rental-locations/us/tx/austin-bergstrom-international-airport-65x2.html"]] },
    { t: "9:20 PM", k: "drive", n: "Drive to the Carpenter", d: "Allow 25 minutes.", at: "400 Josephine St", map: "Carpenter Hotel, 400 Josephine St, Austin, TX" },
    { t: "9:45 PM", k: "hotel", n: "Park and check in", d: "The Carpenter Hotel, your home for five nights.", at: "400 Josephine St", map: "Carpenter Hotel, 400 Josephine St, Austin, TX",
      more: [["Unloading", "Use the 15-minute space on Josephine Street, in front of the hotel."], ["Parking", "On site, $35 per night. Spaces are limited and first come, first served; one car per reservation. Metered street parking is nearby."], ["Sky", "Dogs stay free. The hotel supplies a bed and bowl."], ["Phone", "512-682-5300"], ["Address", "400 Josephine St, Austin, TX 78704"]],
      links: [["Hotel FAQ", "https://www.bunkhousehotels.com/carpenter-hotel/faq"]] },
    { t: "10:00 PM", k: "sky", n: "Settle Sky", d: "Unpack essentials and take a walk.", sky: ["along", "Evening walk"], walk: 0.3, est: true },
    { choice: "monbar" },
    { t: "11:45 PM", k: "hotel", n: "Back to the room", d: "Wind down for the night." },
    { t: "Midnight", k: "hotel", n: "Bed", d: "9 AM wake-up tomorrow." }
  ],
  late: { drop: ["Carpenters Hall, if check-in runs close to its 11 PM last call. Switch to Half Step.", "The nightcap altogether. Tomorrow starts at 9 AM."], protect: "The rental pickup and Sky’s walk before anyone goes out." },
  notes: [["Parking", "Use the 15-minute space on Josephine to unload. Parking is limited."]] },

/* ----------------------------------------------------------------- TUESDAY */
{ id: "tue", num: 2, wk: "Tue", day: "Tuesday", dd: "29", date: "December 29, 2026",
  title: "Waterfront & western wear", place: "Lady Bird Lake · South Congress · East Austin",
  glance: "Breakfast tacos, the Capitol, boots with Anna, Suerte and two-stepping.", key: "Suerte, 5:00 PM",
  intro: "Walk with Sky in the morning. Meet Anna on South Congress at 3:30 PM.",
  around: "On foot, then short drives and a rideshare", fixed: "Leave the shops at 4:10 PM · Suerte at 5:00 PM",
  entries: [
    { t: "9:00 AM", k: "wake", n: "Wake up", d: "Shower and get ready." },
    { route: { no: 1, name: "The waterfront", t: "10:00–11:30 AM", mi: 2.3, min: "about 50 min moving", counted: true, basis: "Measured on the map, without detours or photo stops.",
        stops: [["The Carpenter", "Carpenter Hotel, 400 Josephine St, Austin, TX"], ["Butler Shores", "Butler Shores, Austin, TX", "0.3 mi"], ["Auditorium Shores", "Auditorium Shores, Austin, TX", "0.6 mi"], ["Congress Avenue Bridge", "Congress Avenue Bridge, Austin, TX", "0.7 mi"], ["The Confluence", "The Confluence, Waterloo Greenway, Austin, TX", "0.5 mi"], ["88 Rainey St", "88 Rainey St, Austin, TX", "0.2 mi"]],
        note: "Follow posted detours near the Confluence. Allow time for photos.",
        more: [["Pace", "The schedule gives this 90 minutes, so there is roughly 40 minutes for pictures and Sky."], ["Ends at", "La Santa Barbacha, 88 Rainey St, at 11:30 AM."]],
        links: [["Whole route in Google Maps", "https://www.google.com/maps/dir/?api=1&origin=Carpenter+Hotel+Austin+TX&destination=88+Rainey+St+Austin+TX&waypoints=Butler+Shores+Austin+TX%7CAuditorium+Shores+Austin+TX%7CCongress+Avenue+Bridge+Austin+TX%7CThe+Confluence+Waterloo+Greenway+Austin+TX&travelmode=walking"]] } },
    { t: "10:00 AM", k: "walk", n: "Leave the Carpenter", d: "Start Sky’s walk on foot.", sky: ["along", "All morning"] },
    { t: "10:10 AM", k: "walk", n: "Butler Shores", d: "Join the waterfront trail.", map: "Butler Shores, Austin, TX" },
    { t: "10:25 AM", k: "see", n: "Auditorium Shores", d: "Photograph the skyline.", map: "Auditorium Shores, Austin, TX" },
    { t: "10:45 AM", k: "walk", n: "Congress Avenue Bridge", d: "Cross toward downtown.", map: "Congress Avenue Bridge, Austin, TX" },
    { t: "11:00 AM", k: "see", n: "Lady Bird Lake & Confluence", d: "Explore Waterloo Greenway.", map: "The Confluence, Waterloo Greenway, Austin, TX", more: [["Detours", "Follow the posted signs near the Confluence."]] },
    { t: "11:30 AM", k: "meal", n: "La Santa Barbacha", d: "Breakfast tacos at 88 Rainey St.", at: "88 Rainey St", map: "La Santa Barbacha, 88 Rainey St, Austin, TX" },
    { t: "Noon", k: "coffee", n: "Fleet Coffee", d: "Next door on Rainey.", at: "88 Rainey St", map: "Fleet Coffee, Rainey St, Austin, TX" },
    { choice: "capitol" },
    { t: "12:30 PM", k: "see", n: "Texas State Capitol", d: "Explore the grounds and architecture.", sky: ["turns", "One of you waits outside"], map: "Texas State Capitol, Austin, TX", more: [["Sky", "Take turns inside. One of you stays on the grounds with her."]] },
    { t: "1:45 PM", k: "drive", n: "Return to the Carpenter", d: "Allow time for the trip back." },
    { t: "2:00 PM", k: "hotel", n: "Downtime", d: "Freshen up for dinner." },
    { t: "3:00 PM", k: "drive", n: "Leave for South Congress", d: "Bring Sky.", sky: ["along", "Back at the hotel by 4:20"] },
    { route: { no: 2, name: "South Congress boots", t: "3:30–4:10 PM", mi: 0.1, min: "1–2 min between doors", counted: true, basis: "Measured on the map. Time inside the shops isn’t counted.",
        stops: [["Allens Boots", "Allens Boots, 1522 S Congress Ave, Austin, TX"], ["Tecovas", "Tecovas, 1500 S Congress Ave, Austin, TX", "0.1 mi"]],
        note: "Two shops on the same side of the street. Stop at 4:10 PM.",
        more: [["Split", "Twenty minutes at Allens, twenty at Tecovas."], ["If you need more time", "South Congress is back on the plan Thursday at 4:15 PM."]] } },
    { t: "3:30 PM", k: "shop", n: "Meet Anna at Allens Boots", d: "1522 S Congress Ave", sky: ["check", "Ask at the door before going in"], at: "1522 S Congress Ave", map: "Allens Boots, 1522 S Congress Ave, Austin, TX", more: [["Phone", "(512) 447-1413"]], links: [["Allens Boots", "https://www.allensboots.com/"]] },
    { t: "3:50 PM", k: "shop", n: "Tecovas", d: "1500 S Congress Ave", sky: ["check", "Ask at the door before going in"], at: "1500 S Congress Ave", map: "Tecovas, 1500 S Congress Ave, Austin, TX", more: [["Hours", "Monday to Saturday, 10 AM–8 PM. Holiday hours may vary."]], links: [["Tecovas South Congress", "https://www.tecovas.com/stores/austin-tx-south-congress"]] },
    { t: "4:10 PM", k: "drive", n: "Leave South Congress", d: "Head back to the Carpenter.", hold: "Shopping cutoff", why: "Leaving on time protects the 5 PM reservation." },
    { t: "4:20 PM", k: "hotel", n: "Drop Sky off", d: "Back at the hotel." },
    { t: "4:30 PM", k: "drive", n: "Leave for Suerte", d: "Allow 30 minutes for traffic." },
    { t: "5:00 PM", k: "meal", n: "Suerte with Anna", d: "Confirmed for three outdoors.", state: "confirmed", at: "1800 E 6th St", map: "Suerte, 1800 E 6th St, Austin, TX", more: [["Address", "1800 East 6th Street, Austin, TX 78702"], ["Text", "512-522-3031"]], links: [["Suerte", "https://www.suerteatx.com/"]] },
    { t: "6:45 PM", k: "drive", n: "Return to the Carpenter", d: "Head back after dinner." },
    { t: "7:00 PM", k: "sky", n: "Walk Sky and relax", d: "Change into western wear.", sky: ["along", "Evening walk"], walk: 0.3, est: true },
    { t: "8:15 PM", k: "ride", n: "Leave for Sagebrush", d: "Take a rideshare." },
    { t: "8:45 PM", k: "music", n: "Sagebrush", d: "Live country and two-stepping.", at: "5500 S Congress Ave", map: "Sagebrush, 5500 S Congress Ave, Austin, TX", more: [["Address", "5500 S Congress Ave, Austin, TX 78745"], ["Hours", "3 PM–2 AM daily."]], links: [["Sagebrush", "https://sagebrushtexas.com/"]] },
    { t: "10:30 PM", k: "ride", n: "Return to the hotel", d: "Wind down." }
  ],
  late: { drop: ["Fleet Coffee. Take it to go.", "The Capitol interior. See the grounds only.", "Tecovas. South Congress is on the plan again Thursday."], protect: "The 4:10 PM shopping cutoff, Sky’s 4:20 drop-off and Suerte at 5:00 PM." },
  notes: [["Walking route", "Follow posted detours near the Confluence. Allow time for photos."], ["Sky", "Take turns inside the Capitol."], ["Timing", "Keep 4:10 PM as the cutoff for shopping to protect the reservation."]] },

/* --------------------------------------------------------------- WEDNESDAY */
{ id: "wed", num: 3, wk: "Wed", day: "Wednesday", dd: "30", date: "December 30, 2026",
  title: "Waco & the Silos", place: "Austin → Waco → Temple → Austin",
  glance: "Magnolia, Hotel 1928, Buc-ee’s and cocktails on Rainey Street.", key: "Leave Austin 10:00 AM",
  intro: "A day at Magnolia with Sky, then cocktails on Rainey Street back in Austin.",
  around: "Rental car · two hours each way with stops", fixed: "Silos shops close at 6 PM · Bar Fino kitchen at 10 PM",
  entries: [
    { t: "9:00 AM", k: "wake", n: "Wake up", d: "Shower, coffee and a walk with Sky.", sky: ["along", "Before the drive"], walk: 0.3, est: true },
    { t: "10:00 AM", k: "drive", n: "Depart the Carpenter", d: "Allow two hours for the drive to Waco.", sky: ["along", "With you all day"] },
    { choice: "takeaway" },
    { t: "12:30 PM", k: "drive", n: "Arrive at the Silos", d: "Free lot at 9th and Webster.", map: "S 9th St and Webster Ave, Waco, TX", sky: ["leash", "Off the artificial lawn"], more: [["Parking", "Free lot at the corner of 9th Street and Webster Avenue. Street parking runs along 6th, 8th and Webster."], ["Dogs", "Welcome on the property, leashed and off the green artificial turf. Not permitted at ticketed events."], ["Hours", "Monday to Saturday, 9 AM–6 PM. Holiday hours may vary."]], links: [["Magnolia shops", "https://magnolia.com/pages/shops"], ["Dog policy at the Silos", "https://help.magnolia.com/hc/en-us/articles/31170271426452-Dog-Policy-at-the-Silos"]] },
    { route: { no: 1, name: "Around the Silos", t: "12:30–4:00 PM", mi: 1.0, min: "spread over the afternoon", counted: true, est: true, basis: "Estimate. The lot to the Silos is a measured 0.3 mi each way; the rest is moving between shops.",
        stops: [["9th & Webster lot", "S 9th St and Webster Ave, Waco, TX"], ["The Old Church", "Old Church, Magnolia Market at the Silos, Waco, TX", "0.3 mi"], ["Magnolia Market", "Magnolia Market, 601 Webster Ave, Waco, TX"], ["Magnolia Home", "Magnolia Home, Waco, TX"], ["No. 16", "Magnolia Market, 601 Webster Ave, Waco, TX"], ["Shops at the Silos", "Magnolia Market, 601 Webster Ave, Waco, TX"], ["Silos Baking Co.", "Silos Baking Co, Waco, TX"], ["Magnolia Press", "Magnolia Press, Waco, TX"]],
        note: "Keep Sky leashed and off the artificial lawn.",
        more: [["Food stops", "Take turns going inside the bakery and the coffee shop. Staff can help if you ask."], ["Time check", "Shops close at 6 PM, so the bakery and coffee can slide if the shops run long."]] } },
    { t: "12:45 PM", k: "see", n: "The Old Church", d: "Photograph the restored building.", map: "Old Church, Magnolia Market at the Silos, Waco, TX" },
    { t: "1:00 PM", k: "shop", n: "Magnolia Market", d: "Look downstairs for the Sale Shop.", at: "601 Webster Ave", map: "Magnolia Market, 601 Webster Ave, Waco, TX" },
    { t: "1:45 PM", k: "shop", n: "Magnolia Home", d: "Furniture and interiors.", map: "Magnolia Home, Waco, TX" },
    { t: "2:30 PM", k: "shop", n: "No. 16", d: "Browse Chip’s shop at the Silos." },
    { t: "2:50 PM", k: "shop", n: "Shops at the Silos", d: "Explore the remaining boutiques." },
    { t: "3:15 PM", k: "meal", n: "Silos Baking Co.", d: "Pick up something sweet.", sky: ["turns", "Not inside the bakery"], map: "Silos Baking Co, Waco, TX" },
    { t: "3:30 PM", k: "coffee", n: "Magnolia Press", d: "Afternoon coffee.", sky: ["turns", "Not inside the coffee shop"], map: "Magnolia Press, Waco, TX" },
    { choice: "h1928" },
    { t: "4:00 PM", k: "see", n: "Hotel 1928", d: "Architecture and lobby if permitted.", state: "verify", stateText: "Ask first", sky: ["check", "Ask before bringing her in"], at: "701 Washington Ave", map: "Hotel 1928, 701 Washington Ave, Waco, TX", more: [["Access", "This is a look at the architecture. Ask staff before going into the lobby."], ["Phone", "254-342-3911"]], links: [["Hotel 1928", "https://hotel1928.com/"]] },
    { t: "4:30 PM", k: "drive", n: "Depart Waco", d: "Head south on I-35." },
    { t: "5:15 PM", k: "car", n: "Buc-ee’s, Temple", d: "Gas, snacks and a break for Sky.", sky: ["along", "Break outside"], at: "4155 N General Bruce Dr, Temple", map: "Buc-ee's, 4155 N General Bruce Dr, Temple, TX" },
    { t: "5:45 PM", k: "drive", n: "Depart Buc-ee’s", d: "Continue toward Austin." },
    { t: "7–7:30 PM", k: "drive", n: "Return to the Carpenter", d: "Arrival depends on traffic." },
    { t: "7:30–8:45 PM", k: "hotel", n: "Downtime", d: "Shower, change and relax with Sky." },
    { t: "9:00 PM", k: "drinks", n: "Bar Fino", d: "Cocktails and a light dinner.", key: true, sky: ["check", "Check pet access before going"], at: "88½ Rainey St", map: "Bar Fino, 88 1/2 Rainey St, Austin, TX", more: [["Food", "Order before the kitchen closes at 10 PM."], ["Closing", "The bar closes at 11 PM."], ["Sky", "Pet access isn’t confirmed. Check first, or drop her off back at the hotel."]], links: [["Bar Fino", "https://www.barfinoatx.com/"]] },
    { t: "10:45 PM", k: "hotel", n: "Return to the hotel", d: "Bar closes at 11 PM." }
  ],
  late: { drop: ["Magnolia Take Away. It’s optional, and it closes at 3:30 PM.", "Hotel 1928.", "The remaining boutiques at the Silos."], protect: "Sky’s break in Temple, and food at Bar Fino before 10 PM." },
  notes: [["At the Silos", "Shops close at 6 PM. Keep Sky leashed and off the artificial lawn."], ["Food stops", "Take turns going inside the bakery, coffee shop and restaurant."], ["Bar Fino", "Order food before the kitchen closes at 10 PM. Check pet access."]] },

/* ---------------------------------------------------------------- THURSDAY */
{ id: "thu", num: 4, wk: "Thu", day: "Thursday", dd: "31", date: "December 31, 2026",
  title: "New Year’s Eve", place: "Zilker · South Congress · Auditorium Shores", burst: true,
  glance: "Poolside cocktails, dinner with Anna and fireworks over Austin.", key: "Fireworks at midnight",
  intro: "A swim, South Congress and dinner with Anna before the midnight countdown.",
  around: "Rental car by day, on foot after 10:45 PM", fixed: "Elizabeth Street Café at 6:00 PM",
  entries: [
    { t: "9:00 AM", k: "wake", n: "Wake up", d: "Take the morning slowly." },
    { route: { no: 1, name: "Zilker Park", t: "9:45–10:30 AM", mi: 1.0, min: "about 45 min at Sky’s pace", counted: true, est: true, basis: "Estimate for an easy loop. The plan sets no fixed path.",
        stops: [["Zilker Park", "Zilker Metropolitan Park, Austin, TX"], ["Back to the car", "Zilker Metropolitan Park, Austin, TX"]],
        note: "A loose loop with Sky. Be back at the car by 10:30 AM.", more: [["Shape", "Walk out for about 20 minutes, then turn around."]] } },
    { t: "9:45 AM", k: "walk", n: "Zilker Park", d: "Morning walk with Sky.", sky: ["leash", "Morning walk"], map: "Zilker Metropolitan Park, Austin, TX" },
    { t: "10:30 AM", k: "drive", n: "Drive to Noble Joe", d: "Head toward East Riverside." },
    { t: "10:45 AM", k: "coffee", n: "Noble Joe Coffee Co.", d: "Coffee by the lake.", map: "Noble Joe Coffee Co, East Riverside, Austin, TX", sky: ["check", "Check pet access"] },
    { t: "11:15 AM", k: "drive", n: "Drive to Loro", d: "South Lamar location." },
    { t: "11:35 AM", k: "meal", n: "Loro Asian Smokehouse", d: "Walk-in patio brunch with Sky.", sky: ["patio", "Dog-friendly patio"], at: "2115 S Lamar Blvd", map: "Loro, 2115 S Lamar Blvd, Austin, TX", more: [["Seating", "Walk-in. No reservation needed."], ["Hours", "Sunday to Thursday, 11 AM–10 PM. Check for holiday changes."], ["Phone", "512-916-4858"]], links: [["Loro South Lamar", "https://www.loroeats.com/locations/austin/south-lamar/"]] },
    { t: "12:50 PM", k: "drive", n: "Back to the Carpenter", d: "Change for the pool." },
    { choice: "pool" },
    { t: "3:15 PM", k: "hotel", n: "Shower and change", d: "Get ready for South Congress." },
    { t: "4:00 PM", k: "drive", n: "Head to South Congress", d: "Allow time for holiday traffic.", more: [["Closures", "West Riverside Drive is closed from Lee Barton Drive to South First Street, 9 AM–1 AM. Go around it."]] },
    { route: { no: 2, name: "South Congress", t: "4:15–5:20 PM", mi: 0.6, min: "about 15 min moving", counted: true, est: true, basis: "Estimate for up and back. One way is a measured 0.3 mi.",
        stops: [["STAG Provisions", "STAG Provisions, 1423 S Congress Ave, Austin, TX"], ["Hotel San José", "Hotel San Jose, 1316 S Congress Ave, Austin, TX"], ["1500 block", "1500 S Congress Ave, Austin, TX"], ["Back to the start", "STAG Provisions, 1423 S Congress Ave, Austin, TX"]],
        note: "Shopping and photographs. Leave at 5:20 PM.",
        more: [["Worth noting", "You pass Hotel San José, where the party is tonight."], ["Protects", "Feeding Sky and the 6 PM reservation."]] } },
    { t: "4:15 PM", k: "shop", n: "STAG Provisions", d: "Menswear at 1423 S Congress Ave.", at: "1423 S Congress Ave", map: "STAG Provisions, 1423 S Congress Ave, Austin, TX", more: [["Hours", "Thursday, 10 AM–7 PM. Check for holiday changes."], ["Phone", "(512) 373-7824"]], links: [["STAG Austin", "https://stagprovisions.com/pages/austin-texas-location-page"]] },
    { t: "4:45 PM", k: "shop", n: "Walk South Congress", d: "Shopping and photographs." },
    { t: "5:20 PM", k: "drive", n: "Return to the Carpenter", d: "Feed Sky and freshen up." },
    { t: "5:45 PM", k: "drive", n: "Leave for dinner", d: "Bring Sky to the patio.", sky: ["along", "To dinner"] },
    { t: "6:00 PM", k: "meal", n: "Elizabeth Street Café", d: "Confirmed for three outdoors with Anna.", state: "confirmed", sky: ["patio", "With you on the patio"], at: "1501 S 1st St", map: "Elizabeth Street Cafe, 1501 S 1st St, Austin, TX", more: [["Address", "1501 South First Street, Austin, TX 78704"], ["Phone", "(512) 291-2881"]], links: [["Elizabeth Street Café", "https://elizabethstreetcafe.com/austin"]] },
    { t: "7:45 PM", k: "hotel", n: "Back to the Carpenter", d: "Drop Sky off at the hotel." },
    { t: "8:30 PM", k: "music", n: "Hotel San José with Anna", d: "Pump the Jam. Free with RSVP.", state: "rsvp", at: "1316 S Congress Ave", map: "Hotel San Jose, 1316 S Congress Ave, Austin, TX", more: [["RSVP", "Free, for three. Check entry before going."], ["Party", "8 PM–1 AM, with DJs Tad Aggin and Planet Dev."]], links: [["RSVP on Eventbrite", "https://www.eventbrite.com/e/pump-the-jam-tickets-2005993242789"]] },
    { route: { no: 3, name: "To the fireworks and home", t: "10:45 PM–12:20 AM +", mi: 1.7, min: "about 20 min there, 15 min back, plus crowds", counted: true, basis: "Measured on the map before event detours. Expect it to run longer.",
        stops: [["Hotel San José", "Hotel San Jose, 1316 S Congress Ave, Austin, TX"], ["Auditorium Shores", "Auditorium Shores, 900 W Riverside Dr, Austin, TX", "1.0 mi"], ["The Carpenter", "Carpenter Hotel, 400 Josephine St, Austin, TX", "0.7 mi"]],
        note: "The trail through the event is closed. Use the designated gates.",
        more: [["Trail", "The south-shore trail closes at 4:30 PM, from just east of South Lamar to the South First Street Bridge."], ["Streets", "West Riverside Drive is closed 9 AM–1 AM and South First Street 8 PM–1 AM, both near the event."], ["Gates", "There is an East and a West entrance."]],
        links: [["Event map & rules", "https://austinnewyear.com/"]] } },
    { t: "10:45 PM", k: "walk", n: "Walk to Auditorium Shores", d: "Allow for crowds and entry checks.", at: "900 W Riverside Dr", map: "Auditorium Shores, 900 W Riverside Dr, Austin, TX",
      alert: [["Cameras", "No removable-lens cameras. Leave the Fuji if that applies."], ["Bags", "Clear bag up to 14 × 14 × 6 in. Small clutch up to 5 × 9 × 1.5 in."]],
      more: [["Admission", "Free and open to all. Every bag is searched; arriving without one is quickest."], ["Leave behind", "Glass, outside alcohol, sparklers and backpacks with frames."], ["On stage", "Shakey Graves, 10:35–11:45 PM and 12:15–12:30 AM."]], links: [["Event map & rules", "https://austinnewyear.com/"]] },
    { t: "11:30 PM", k: "see", n: "Find a viewing spot", d: "Look toward the downtown skyline." },
    { t: "Midnight", k: "see", n: "Happy New Year, 2027!", d: "Countdown and fireworks.", burst: true },
    { t: "12:20 AM", tz: "Fri 1 Jan", k: "walk", n: "Walk back to the hotel", d: "Follow posted pedestrian detours." }
  ],
  late: { drop: ["Noble Joe. Go straight to Loro.", "The second hour at the pool.", "The South Congress stroll. Keep STAG only.", "The party. Go straight to Auditorium Shores."], protect: "Elizabeth Street Café at 6:00 PM, Sky’s 7:45 drop-off and enough time to clear the gates before midnight." },
  notes: [["Entry rules", "No removable-lens cameras. Leave the Fuji if that applies."], ["Bags", "Clear bag up to 14 × 14 × 6 in. Small clutch up to 5 × 9 × 1.5 in."], ["Walking", "The trail through the event is closed. Use the designated gates."]] },

/* ------------------------------------------------------------------ FRIDAY */
{ id: "fri", num: 5, wk: "Fri", day: "Friday", dd: "01", date: "January 1, 2027",
  title: "San Antonio & Gruene", place: "Austin → San Antonio → Gruene → Austin",
  glance: "The Alamo, River Walk, live country music and a night swim.", key: "Leave Austin 10:00 AM",
  intro: "New Year’s Day on the River Walk, live music in Gruene and a swim back in Austin.",
  around: "Rental car all day", fixed: "Pool closes at 9 PM",
  entries: [
    { t: "9:00 AM", k: "wake", n: "Wake up", d: "Shower and get ready." },
    { t: "9:30 AM", k: "coffee", n: "Carpenter Coffee Bar", d: "Breakfast tacos and coffee.", map: "Carpenter Hotel, 400 Josephine St, Austin, TX" },
    { t: "9:45 AM", k: "sky", n: "Walk Sky", d: "Short walk before the drive.", sky: ["along", "With you all day"], walk: 0.3, est: true },
    { t: "10:00 AM", k: "drive", n: "Depart Austin", d: "Allow 1 hour 45 minutes." },
    { t: "11:45 AM", k: "drive", n: "Arrive in San Antonio", d: "Park downtown." },
    { choice: "alamo" },
    { route: { no: 1, name: "The River Walk", t: "12:45–1:45 PM", mi: 1.0, min: "up to an hour", counted: true, est: true, basis: "Estimate for an unhurried loop. The direct walk to Casa Rio is a measured 0.3 mi.",
        stops: [["The Alamo", "The Alamo, 300 Alamo Plaza, San Antonio, TX"], ["San Antonio River Walk", "River Walk, San Antonio, TX"], ["Casa Rio", "Casa Rio, 430 E Commerce St, San Antonio, TX"]],
        note: "Sky on leash. Finish at Casa Rio at 1:45 PM.", more: [["Short version", "Walk straight to Casa Rio from the Alamo. It takes about six minutes."]] } },
    { t: "12:45 PM", k: "walk", n: "San Antonio River Walk", d: "Walk with Sky on leash.", sky: ["leash", "Along the river"], map: "River Walk, San Antonio, TX" },
    { t: "1:45 PM", k: "meal", n: "Casa Rio", d: "Riverside Tex-Mex lunch with Sky.", sky: ["along", "Lunch by the river"], at: "430 E Commerce St", map: "Casa Rio, 430 E Commerce St, San Antonio, TX", more: [["Address", "430 E Commerce Street, San Antonio, TX 78205"], ["Sky", "The plan has her with you riverside. Confirm patio access when you arrive."]], links: [["Casa Rio", "https://www.casario.com/"]] },
    { choice: "market" },
    { t: "2:45 PM", k: "shop", n: "Historic Market Square", d: "Shops, photos and Mi Tierra bakery.", sky: ["check", "Ask before going into shops or the bakery"], map: "Historic Market Square, San Antonio, TX", more: [["Mi Tierra", "218 Produce Row, San Antonio, TX 78207"], ["Phone", "(210) 225-1262"]], links: [["Mi Tierra", "https://lafamiliacortez.com/mi-tierra/"]] },
    { t: "3:30 PM", k: "drive", n: "Depart San Antonio", d: "Head to New Braunfels." },
    { route: { no: 2, name: "Gruene Historic District", t: "4:30–5:45 PM", mi: 0.4, min: "a few minutes at a time", counted: true, est: true, basis: "Estimate. The district is only a few blocks across.",
        stops: [["Gruene Historic District", "Gruene Historic District, New Braunfels, TX"], ["Gruene Hall", "Gruene Hall, 1281 Gruene Rd, New Braunfels, TX"], ["Back to the car", "Gruene Historic District, New Braunfels, TX"]],
        note: "Photographs first, while the light is low. Then the music.", more: [["With Sky", "Go in through the outdoor beer garden entrance."]] } },
    { t: "4:30 PM", k: "see", n: "Gruene Historic District", d: "Golden-hour photography.", map: "Gruene Historic District, New Braunfels, TX" },
    { t: "5:00 PM", k: "music", n: "Gruene Hall", d: "Hair of the Dog Day. Free live music.", key: true, sky: ["leash", "Beer garden entrance only. No pets inside"], at: "1281 Gruene Rd, New Braunfels", map: "Gruene Hall, 1281 Gruene Rd, New Braunfels, TX", more: [["Music", "Live from 11 AM to 11 PM on New Year’s Day. Free."], ["Sky", "Leashed, beer garden only, and never on a chair, bench or table. Dogs aren’t allowed during ticketed events."], ["Phone", "830-629-5077"]], links: [["Hair of the Dog Day", "https://gruenehall.com/event/hair-of-the-dog-day-5/"]] },
    { t: "5:45 PM", k: "drive", n: "Depart Gruene", d: "Drive north to Austin." },
    { t: "7:00 PM", k: "drive", n: "Return to the Carpenter", d: "Allow extra time for traffic." },
    { t: "7:15 PM", k: "sky", n: "Feed and walk Sky", d: "Get ready for the pool.", sky: ["along", "Evening walk"], walk: 0.3, est: true },
    { choice: "swim" },
    { t: "8:45 PM", k: "hotel", n: "Shower and change", d: "Stay at the hotel tonight." },
    { t: "9:15 PM", k: "drinks", n: "Carpenters Hall", d: "Cocktails and light bites downstairs.", state: "verify", stateText: "Check holiday hours", map: "Carpenters Hall, 400 Josephine St, Austin, TX", more: [["Hours", "Friday bar service normally runs until midnight. Check holiday hours."]], links: [["Carpenters Hall late hours", "https://www.bunkhousehotels.com/carpenter-hotel/events/late-night-at-carpenters-hall"]] },
    { t: "10:30 PM", k: "hotel", n: "Pack for tomorrow", d: "Have bags ready for checkout." },
    { t: "11:30 PM", k: "hotel", n: "Bed", d: "Last night in Austin." }
  ],
  late: { drop: ["Historic Market Square.", "The long version of the River Walk.", "The Alamo interior, unless you hold timed tickets."], protect: "Gruene before dark, Sky’s dinner, and the pool before it closes at 9 PM." },
  notes: [["The Alamo", "Take turns inside the church. Sky can stay on leash in Plaza de Valero."], ["Gruene Hall", "Use the outdoor beer garden entrance with Sky. No pets inside."], ["Carpenters Hall", "Friday bar service normally runs until midnight. Check holiday hours."]] },

/* ---------------------------------------------------------------- SATURDAY */
{ id: "sat", num: 6, wk: "Sat", day: "Saturday", dd: "02", date: "January 2, 2027",
  title: "Barbecue & home", place: "Austin → Seattle",
  glance: "One last waterfront walk with Sky and Terry Black’s Barbecue.", key: "Leave for AUS by 11:45 AM",
  intro: "AS 352, Austin to Seattle. Leave Terry Black’s by 11:45 AM.",
  around: "Rental car to AUS, then the flight", fixed: "Leave for AUS at 11:45 AM · AS 352 at 3:33 PM",
  entries: [
    { t: "9:00 AM", k: "wake", n: "Wake up", d: "Shower and get dressed." },
    { route: { no: 1, name: "Butler Shores", t: "9:30–10:00 AM", mi: 0.5, min: "about 12 min moving", counted: true, basis: "Measured on the map, there and back.",
        stops: [["The Carpenter", "Carpenter Hotel, 400 Josephine St, Austin, TX"], ["Butler Shores", "Butler Shores, Austin, TX", "0.3 mi"], ["The Carpenter", "Carpenter Hotel, 400 Josephine St, Austin, TX", "0.3 mi"]],
        note: "Short enough to linger by the water. Back at 10:00 AM.", more: [["Protects", "Checkout at 10:15 AM and a place near the front of the line at Terry Black’s."]] } },
    { t: "9:30 AM", k: "walk", n: "Butler Shores", d: "One last waterfront walk with Sky.", sky: ["leash", "Last Austin walk"], map: "Butler Shores, Austin, TX" },
    { t: "10:00 AM", k: "hotel", n: "Return to the Carpenter", d: "Final room sweep and collect bags." },
    { t: "10:15 AM", k: "hotel", n: "Check out", d: "Load the rental car. Checkout is noon at the latest." },
    { t: "10:25 AM", k: "drive", n: "Arrive at Terry Black’s", d: "1003 Barton Springs Rd", at: "1003 Barton Springs Rd", map: "Terry Black's Barbecue, 1003 Barton Springs Rd, Austin, TX", more: [["Parking", "Free on-site guest parking while you dine."]] },
    { t: "10:30 AM", k: "meal", n: "Terry Black’s Barbecue", d: "Patio opens for lunch. Sky on leash.", sky: ["patio", "Leashed on the patio"],
      order: [["To share", "½ lb moist brisket, one beef rib and a jalapeño cheese sausage"], ["On the side", "Creamed corn, mac and cheese, pickles, onions and white bread"]],
      more: [["How it works", "Market-style line, first come, first served. Sides come first, then meat."], ["Hours", "Opens at 10:30 AM on Saturday."]], links: [["Terry Black’s Austin", "https://terryblacksbbq.com/austin"]] },
    { t: "11:30 AM", k: "meal", n: "Finish eating", d: "Get ready for the airport." },
    { t: "11:45 AM", k: "drive", n: "Depart for AUS", d: "Leave by this time, even if service is slow.", hold: "Hard departure", why: "Everything after this is counted back from the 3:33 PM flight." },
    { t: "12:10 PM", k: "car", n: "Refuel the rental", d: "Allow 15 minutes." },
    { t: "12:25 PM", k: "car", n: "National rental return", d: "Unload bags and return keys.", at: "3819 Presidential Blvd", map: "National Car Rental, 3819 Presidential Blvd, Austin, TX", links: [["National at AUS", "https://www.nationalcar.com/en/car-rental-locations/us/tx/austin-bergstrom-international-airport-65x2.html"]] },
    { t: "12:40 PM", k: "walk", n: "Walk to the terminal", d: "Allow 15 minutes.", walk: 0.2, est: true },
    { t: "12:55 PM", k: "airport", n: "Alaska Airlines counter", d: "Check bags and check in with Sky.", sky: ["along", "Check her in at the counter"], more: [["Buffer", "The plan leaves 2 hours 38 minutes from the counter to departure."]], links: [["Alaska at AUS", "https://www.alaskaair.com/content/airports/texas/austin/austin-bergstrom-international"]] },
    { t: "1:25 PM", k: "airport", n: "TSA security", d: "Allow 30 minutes." },
    { t: "1:55 PM", k: "airport", n: "Airside", d: "Pet relief and gate check.", sky: ["along", "Pet relief first"] },
    { t: "2:10 PM", k: "airport", n: "Downtime", d: "Stay near the departure gate." },
    { t: "2:45 PM", k: "airport", n: "At the gate", d: "Ready for boarding." },
    { t: "3:33 PM", k: "flight", n: "AS 352 departs Austin", d: "Austin–Bergstrom to Seattle–Tacoma.", flight: 1 },
    { t: "6:19 PM", tz: "PT", k: "airport", n: "Arrive in Seattle", d: "Local Pacific time." }
  ],
  late: { drop: ["The Butler Shores walk. Take Sky around the block.", "Sitting down at Terry Black’s. Order to go."], protect: "The 11:45 AM departure, 15 minutes to refuel, and the airport buffers." },
  notes: [["Airport buffer", "The plan leaves 2 hours 38 minutes from the counter to departure."]] }
];

/* ==========================================================================
   PLAN CHOICES. The first option is the default. Each option supplies the
   timeline entries shown while it is selected. addWalk is in miles.
   ========================================================================== */
AUS.choices = {
  monbar: { day: "mon", label: "Choose one", title: "Monday nightcap", intro: "Carpenters Hall if check-in goes to plan. Half Step if it runs late.",
    options: [
      { id: "a", tag: "Option A", name: "Carpenters Hall", sub: "Stay downstairs", facts: [["Getting there", "Downstairs at the hotel"], ["Bar open until", "11 PM on Monday"], ["Kitchen", "Dinner ends at 9 PM"]],
        entries: [{ t: "10:25 PM", k: "drinks", n: "Carpenters Hall", d: "Stay downstairs for drinks.", at: "400 Josephine St", map: "Carpenters Hall, 400 Josephine St, Austin, TX", more: [["Hours", "Monday bar service runs until 11 PM. Dinner ends at 9 PM."]], links: [["Carpenters Hall late hours", "https://www.bunkhousehotels.com/carpenter-hotel/events/late-night-at-carpenters-hall"]] }] },
      { id: "b", tag: "Option B", name: "Half Step", sub: "Late arrival", facts: [["Getting there", "Rideshare to Rainey Street"], ["Bar open until", "2 AM"], ["Choose this if", "Check-in runs late"]],
        entries: [{ t: "10:25 PM", k: "drinks", n: "Half Step", d: "Rideshare to 75½ Rainey St.", at: "75½ Rainey St", map: "Half Step, 75 1/2 Rainey St, Austin, TX", more: [["Hours", "Open until 2 AM. Choose this if check-in runs late."], ["Getting back", "Take a rideshare back to the Carpenter by 11:45 PM."]], links: [["Half Step", "https://www.halfstepbar.com/"]] }] }
    ] },
  capitol: { day: "tue", label: "The plan leaves this open", title: "Rainey Street to the Capitol", intro: "There’s half an hour between coffee and the Capitol. Walking uses nearly all of it.",
    options: [
      { id: "ride", tag: "Keeps time", name: "Take a ride", sub: "No walking added", facts: [["Getting there", "Rideshare from Rainey Street. Confirm Sky can ride."]], entries: [] },
      { id: "walk", tag: "+1.3 mi", name: "Walk it", sub: "About 28 minutes", addWalk: 1.3, facts: [["Getting there", "1.3 mi on foot, measured, through downtown"], ["Leave by", "Noon. Take the coffee with you."]], entries: [] }
    ] },
  takeaway: { day: "wed", label: "Optional stop", title: "Lunch before the Silos", intro: "Magnolia Take Away closes at 3:30 PM.",
    options: [
      { id: "stop", tag: "As planned", name: "Stop for lunch", sub: "Magnolia Take Away", facts: [],
        entries: [{ t: "Noon", k: "meal", n: "Magnolia Take Away", d: "Optional lunch. Closes at 3:30 PM.", state: "optional", sky: ["turns", "Not inside the restaurant"], at: "2132 S Valley Mills Dr", map: "Magnolia Table, 2132 S Valley Mills Dr, Waco, TX", more: [["Where", "At Magnolia Table, a drive from the Silos."], ["Sky", "Take turns going inside."]] }] },
      { id: "skip", tag: "Skip", name: "Drive straight in", sub: "More time at the Silos", facts: [],
        entries: [{ t: "Noon", k: "drive", n: "Straight to the Silos", d: "Lunch skipped. The spare half hour goes to the shops." }] }
    ] },
  h1928: { day: "wed", label: "The plan leaves this open", title: "The Silos to Hotel 1928", intro: "The two are 0.6 miles apart.",
    options: [
      { id: "drive", tag: "Keeps time", name: "Take the car", sub: "Leave Waco from there", facts: [["Getting there", "Drive over from the Silos lot, then head straight for I-35"]], entries: [] },
      { id: "walk", tag: "+1.2 mi", name: "Walk both ways", sub: "12 minutes each way", addWalk: 1.2, facts: [["Getting there", "0.6 mi each way, measured"], ["Leave by", "3:45 PM, with coffee to go. Allow time to walk back before 4:30."]], entries: [] }
    ] },
  pool: { day: "thu", label: "Weather permitting", title: "Afternoon at the pool", intro: "Decide after brunch, when you can see the sky.",
    options: [
      { id: "swim", tag: "As planned", name: "Poolside", sub: "Cocktails and a swim", facts: [],
        entries: [{ t: "1:15–3:15 PM", k: "swim", n: "Poolside cocktails and swim", d: "Weather permitting.", state: "optional", stateText: "Weather permitting", more: [["Pool", "Open 7 AM–9 PM for guests."], ["Drinks", "Outside food and drinks aren’t allowed. Carpenters Hall brings orders to your chair."]], links: [["Hotel FAQ", "https://www.bunkhousehotels.com/carpenter-hotel/faq"]] }] },
      { id: "rest", tag: "If it’s cold or wet", name: "Stay in", sub: "Rest before tonight", facts: [],
        entries: [{ t: "1:15–3:15 PM", k: "hotel", n: "Downtime at the hotel", d: "Pool skipped. Rest up for a late night." }] }
    ] },
  alamo: { day: "fri", label: "Optional visit", title: "Inside the Alamo church", intro: "Going in is free but needs a timed ticket reserved ahead.",
    options: [
      { id: "out", tag: "No ticket", name: "Outside only", sub: "Architecture and photos", facts: [],
        entries: [{ t: "Noon", k: "see", n: "The Alamo", d: "Architecture and photographs.", sky: ["leash", "In Plaza de Valero"], at: "300 Alamo Plaza", map: "The Alamo, 300 Alamo Plaza, San Antonio, TX", more: [["Hours", "Open daily 9 AM–5:30 PM."], ["Sky", "She can stay on leash in Plaza de Valero."]] }] },
      { id: "in", tag: "Ticket needed", name: "Go inside", sub: "Take turns with Sky", facts: [["Before you go", "Reserve free timed-entry tickets. Choosing this doesn’t book them."]],
        entries: [{ t: "Noon", k: "see", n: "The Alamo & church", d: "Architecture, photographs and a turn each inside.", state: "rsvp", stateText: "Reserve timed entry", sky: ["turns", "One waits with her in Plaza de Valero"], at: "300 Alamo Plaza", map: "The Alamo, 300 Alamo Plaza, San Antonio, TX", more: [["Church entry", "Free timed tickets, 9 AM–5 PM daily."], ["Turns", "One of you goes in while the other stays with Sky, on leash, in Plaza de Valero."]], links: [["Alamo tickets", "https://www.thealamo.org/visit/calendar/alamo-free-timed-entry"]] }] }
    ] },
  market: { day: "fri", label: "The plan leaves this open", title: "Casa Rio to Market Square", intro: "You leave San Antonio at 3:30 PM either way.",
    options: [
      { id: "drive", tag: "Keeps time", name: "Take the car", sub: "Leave from there", facts: [["Getting there", "Drive over and park near Market Square"]], entries: [] },
      { id: "walk", tag: "+1.8 mi", name: "Walk it", sub: "18 minutes there", addWalk: 1.8, facts: [["Getting there", "0.8 mi there and about 1.0 mi back to the Alamo area, measured"], ["Trade-off", "The walking takes most of the 45 minutes. Expect a very short visit."]], entries: [] }
    ] },
  swim: { day: "fri", label: "Choose by energy", title: "Friday evening", intro: "The pool closes at 9 PM.",
    options: [
      { id: "swim", tag: "As planned", name: "Night swim", sub: "Before the pool closes", facts: [],
        entries: [{ t: "7:45 PM", k: "swim", n: "Night swim", d: "Pool closes at 9 PM.", more: [["Pool", "Open 7 AM–9 PM for guests."]], links: [["Hotel pool", "https://www.bunkhousehotels.com/carpenter-hotel/faq"]] }] },
      { id: "rest", tag: "Skip the swim", name: "More downtime", sub: "An hour with Sky", facts: [],
        entries: [{ t: "7:45 PM", k: "hotel", n: "Extra downtime", d: "Swim skipped. An easy hour before drinks downstairs." }] }
    ] }
};
