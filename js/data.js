/* ==========================================================================
   AUSTIN ITINERARY DATA. Everything you would want to edit lives here.

   ENTRY FIELDS
     t      time as shown (Central unless tz is set)      tz   "PT"
     k      kind: wake walk drive ride meal coffee see shop hotel sky drinks
                  music swim spa airport car flight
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
            part: "Afternoon" starts that part of the day at the selector

   Distances marked "measured" were routed on OpenStreetMap footpaths on
   28 and 30 Dec 2026. Everything else is an estimate and is labelled that way.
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
  title: "Waco & the Broken Spoke", place: "Austin → Waco → Temple → Austin",
  glance: "Magnolia with Sky, then live country at the Broken Spoke.", key: "Magnolia by day, music at 9 PM",
  intro: "A day at Magnolia with Sky, a slow evening back at the Carpenter, then live country music at the Broken Spoke.",
  around: "Rental car by day, then rideshare", fixed: "Leave Waco at 3:30 PM · Michael Monroe Goodman at 9:00 PM",
  entries: [
    { t: "10:00 AM", k: "wake", n: "Wake up", d: "Coffee, shower and a morning walk with Sky.", sky: ["along", "Before the drive"], walk: 0.3, est: true },
    { t: "11:00 AM", k: "drive", n: "Depart the Carpenter", d: "Allow about two hours for the drive to Waco.", sky: ["along", "With you all day"] },
    { choice: "takeaway", part: "Afternoon" },
    { t: "1:30 PM", k: "drive", n: "Arrive at the Silos", d: "Free lot at 9th and Webster.", map: "S 9th St and Webster Ave, Waco, TX", sky: ["leash", "Off the artificial lawn"], more: [["Parking", "Free lot at the corner of 9th Street and Webster Avenue. Street parking runs along 6th, 8th and Webster."], ["Dogs", "Welcome on the property, leashed and off the green artificial turf. Not permitted at ticketed events."], ["Hours", "Monday to Saturday, 9 AM–6 PM. Holiday hours may vary."]], links: [["Magnolia shops", "https://magnolia.com/pages/shops"], ["Dog policy at the Silos", "https://help.magnolia.com/hc/en-us/articles/31170271426452-Dog-Policy-at-the-Silos"]] },
    { route: { no: 1, name: "Around the Silos", t: "1:30–3:30 PM", mi: 0.9, min: "spread over two hours", counted: true, est: true, basis: "Estimate. The lot to the Silos is a measured 0.3 mi each way; the rest is moving between shops.",
        stops: [["9th & Webster lot", "S 9th St and Webster Ave, Waco, TX"], ["The Old Church", "Old Church, Magnolia Market at the Silos, Waco, TX", "0.3 mi"], ["Magnolia Market", "Magnolia Market, 601 Webster Ave, Waco, TX"], ["Magnolia Home", "Magnolia Home, Waco, TX"], ["No. 16", "Magnolia Market, 601 Webster Ave, Waco, TX"], ["Shops at the Silos", "Magnolia Market, 601 Webster Ave, Waco, TX"], ["Silos Baking Co.", "Silos Baking Co, Waco, TX"], ["Magnolia Press", "Magnolia Press, Waco, TX"], ["9th & Webster lot", "S 9th St and Webster Ave, Waco, TX", "0.3 mi"]],
        note: "Keep Sky leashed and off the artificial lawn.",
        more: [["Food stops", "Take turns going inside the bakery and the coffee shop. Staff can help if you ask."], ["Time check", "Be back at the car for 3:30 PM. Skip the bakery and coffee if the lines are long."]] } },
    { t: "1:40 PM", k: "see", n: "The Old Church", d: "Photograph the restored historic church.", map: "Old Church, Magnolia Market at the Silos, Waco, TX" },
    { t: "1:50 PM", k: "shop", n: "Magnolia Market", d: "Browse the main market and the Sale Shop downstairs.", at: "601 Webster Ave", map: "Magnolia Market, 601 Webster Ave, Waco, TX" },
    { t: "2:20 PM", k: "shop", n: "Magnolia Home", d: "Furniture, interiors and home accessories.", map: "Magnolia Home, Waco, TX" },
    { t: "2:45 PM", k: "shop", n: "No. 16 & Shops at the Silos", d: "Browse Chip’s shop and the surrounding boutiques.", map: "Magnolia Market, 601 Webster Ave, Waco, TX" },
    { t: "3:05 PM", k: "coffee", n: "Silos Baking Co. & Magnolia Press", d: "Something sweet, and coffee for the drive. Skip long lines.", sky: ["turns", "Not inside the bakery or coffee shop"], links: [["Silos Baking Co. in Apple Maps", "map:Silos Baking Co, Waco, TX"], ["Magnolia Press in Apple Maps", "map:Magnolia Press, Waco, TX"]] },
    { t: "3:30 PM", k: "drive", n: "Depart Waco", d: "Head south on I-35.", hold: "Firm departure", why: "Leaving on time protects the evening." },
    { t: "4:15 PM", k: "car", n: "Buc-ee’s, Temple", d: "Gas, road-trip snacks and a bathroom break for Sky.", sky: ["along", "Break outside"], at: "4155 N General Bruce Dr, Temple", map: "Buc-ee's, 4155 N General Bruce Dr, Temple, TX" },
    { t: "4:35 PM", k: "drive", n: "Depart Buc-ee’s", d: "Continue south toward Austin." },
    { t: "6–6:30 PM", k: "drive", n: "Return to the Carpenter", d: "Arrival depends on I-35 traffic." },
    { t: "6:30–7:00 PM", k: "walk", n: "Evening walk with Sky", d: "A relaxed neighborhood walk after the drive.", sky: ["leash", "Around the neighborhood"], walk: 0.7, est: true },
    { t: "7:00–7:30 PM", k: "hotel", n: "Hotel downtime", d: "Feed Sky, shower, decompress and change into western wear." },
    { t: "7:30–8:10 PM", k: "meal", n: "Carpenters Hall", d: "Cocktails and a light dinner at the hotel.", at: "400 Josephine St", map: "Carpenters Hall, 400 Josephine St, Austin, TX" },
    { t: "8:15 PM", k: "ride", n: "Uber to Broken Spoke", d: "Leave the rental car at the hotel." },
    { t: "8:30 PM", k: "drinks", n: "Arrive at Broken Spoke", d: "Grab a drink, settle in and catch the end of the two-step lessons.", at: "3201 S Lamar Blvd", map: "Broken Spoke, 3201 S Lamar Blvd, Austin, TX", more: [["Lessons", "8–9 PM, Wednesday to Saturday."], ["Doors", "The dance hall opens at 7:15 PM."]], links: [["Broken Spoke calendar", "https://www.brokenspokeaustintx.net/events-calendar"]] },
    { t: "9:00 PM", k: "music", n: "Michael Monroe Goodman", d: "Live in the Broken Spoke dance hall. Traditional honky-tonk, classic country and ’90s country influences.", hold: "Fixed event", why: "The rest of the evening is planned around this." },
    { t: "11:00 PM", k: "ride", n: "Return to the Carpenter", d: "Take an Uber. Leave whenever you’re ready." }
  ],
  late: { drop: ["The lines at Silos Baking Co. and Magnolia Press.", "Time at Buc-ee’s. Keep it to gas and Sky’s break.", "A full dinner at the hotel. Order something quick at Carpenters Hall."], protect: "The 3:30 PM departure from Waco, and Michael Monroe Goodman at 9 PM." },
  notes: [["At the Silos", "Keep Sky leashed and off the artificial lawn."], ["Food stops", "Take turns going inside Magnolia Take Away, the bakery and the coffee shop."], ["Broken Spoke", "The music starts at 9 PM. Leave the rental car at the hotel."]] },

/* ---------------------------------------------------------------- THURSDAY */
{ id: "thu", num: 4, wk: "Thu", day: "Thursday", dd: "31", date: "December 31, 2026",
  title: "New Year’s Eve", place: "South Congress · Zilker · The Carpenter", burst: true,
  glance: "Lunch at Loro, South Congress, a swim, Zilker Park and an easy night at the Carpenter.", key: "Fireworks at midnight",
  intro: "Lunch at Loro, South Congress, an afternoon swim and Zilker Park, then an easy New Year’s Eve at the Carpenter.",
  around: "Uber Pet with Sky by day, at the hotel all evening", fixed: "Dinner at the Carpenter at 5:45 PM",
  entries: [
    { t: "11:15 AM", k: "ride", n: "Leave the Carpenter", d: "Uber Pet to Loro.", sky: ["along", "To lunch"] },
    { t: "11:30 AM–12:20 PM", k: "meal", n: "Loro Asian Smokehouse", d: "Light lunch on the patio with Sky. Save room for dinner tonight.", sky: ["patio", "Dog-friendly patio"], at: "2115 S Lamar Blvd", map: "Loro, 2115 S Lamar Blvd, Austin, TX", more: [["Seating", "Walk-in. No reservation needed."], ["Hours", "Sunday to Thursday, 11 AM–10 PM. Check for holiday changes."], ["Phone", "512-916-4858"]], links: [["Loro South Lamar", "https://www.loroeats.com/locations/austin/south-lamar/"]] },
    { t: "12:20 PM", k: "ride", n: "Uber Pet to South Congress Hotel", d: "Drop off at Mañana.", sky: ["along", "To South Congress"] },
    { route: { no: 1, name: "South Congress", t: "12:35–1:45 PM", mi: 0.3, min: "about 7 min moving", counted: true, est: true, basis: "Estimate, one way along South Congress. Time inside the shops isn’t counted.",
        stops: [["Mañana", "Mañana, 1603 S Congress Ave, Austin, TX"], ["STAG Provisions", "STAG Provisions, 1423 S Congress Ave, Austin, TX", "0.1 mi"], ["I Love You So Much mural", "Jo's Coffee, 1300 S Congress Ave, Austin, TX", "0.1 mi"], ["Austin Motel", "Austin Motel, 1220 S Congress Ave, Austin, TX", "0.1 mi"]],
        note: "North on South Congress with Sky, for shopping and photographs.",
        more: [["Pickup", "Uber Pet from Austin Motel at 1:45 PM."]] } },
    { t: "12:35–12:55 PM", k: "coffee", n: "Mañana", d: "Matcha, a shared pastry and photographs around the hotel courtyard.", sky: ["check", "Stay in the courtyard, or ask before going in"], at: "1603 S Congress Ave", map: "Mañana, 1603 S Congress Ave, Austin, TX", more: [["To drink", "Mango Sticky Rice Matcha or Black Sesame Matcha."]] },
    { t: "12:55 PM", k: "walk", n: "Walk north on South Congress", d: "About five minutes to STAG.", sky: ["leash", "All the way up"] },
    { t: "1:00–1:20 PM", k: "shop", n: "STAG Provisions", d: "Menswear, accessories and Americana-inspired goods.", sky: ["check", "Ask at the door before going in"], at: "1423 S Congress Ave", map: "STAG Provisions, 1423 S Congress Ave, Austin, TX", more: [["Hours", "Thursday, 10 AM–7 PM. Check for holiday changes."], ["Phone", "(512) 373-7824"]], links: [["STAG Austin", "https://stagprovisions.com/pages/austin-texas-location-page"]] },
    { t: "1:20–1:30 PM", k: "see", n: "I Love You So Much mural", d: "Quick photo stop at the green wall with red lettering, at Jo’s Coffee.", at: "1300 S Congress Ave", map: "Jo's Coffee, 1300 S Congress Ave, Austin, TX" },
    { t: "1:30–1:45 PM", k: "see", n: "Austin Motel", d: "Photograph the vintage marquee, and Sky beneath the sign.", at: "1220 S Congress Ave", map: "Austin Motel, 1220 S Congress Ave, Austin, TX", more: [["If there’s time", "Browse the lobby shop. Ask before bringing Sky in."]] },
    { t: "1:45 PM", k: "ride", n: "Uber Pet to the Carpenter", d: "Change for the pool.", sky: ["along", "Back to the hotel"], more: [["Closures", "West Riverside Drive is closed from Lee Barton Drive to South First Street, 9 AM–1 AM. Allow extra time for rides today."]] },
    { choice: "pool" },
    { t: "3:05–3:35 PM", k: "hotel", n: "Shower and change", d: "Comfortable clothes for an afternoon walk." },
    { t: "3:35 PM", k: "ride", n: "Uber Pet to Zilker Park", d: "Allow 15 minutes.", sky: ["along", "To the park"] },
    { route: { no: 2, name: "Zilker Park", t: "3:50–4:35 PM", mi: 1.0, min: "about 45 min at Sky’s pace", counted: true, est: true, basis: "Estimate for an easy loop. The plan sets no fixed path.",
        stops: [["Uber drop-off", "Zilker Metropolitan Park, Austin, TX"], ["Zilker Park", "Zilker Metropolitan Park, Austin, TX"], ["Uber pickup", "Zilker Metropolitan Park, Austin, TX"]],
        note: "A loose loop with Sky. Be at the pickup point by 4:35 PM.", more: [["Shape", "Walk out for about 20 minutes, then turn around."], ["Pickup", "Request the Uber Pet a few minutes before you finish."]] } },
    { t: "3:50–4:35 PM", k: "walk", n: "Zilker Park", d: "A leisurely walk with Sky.", sky: ["leash", "Afternoon walk"], map: "Zilker Metropolitan Park, Austin, TX" },
    { t: "4:35 PM", k: "ride", n: "Uber Pet to the Carpenter", d: "Allow 15 minutes.", sky: ["along", "Back to the hotel"] },
    { t: "4:50–5:45 PM", k: "hotel", n: "Get ready for New Year’s Eve", d: "Feed Sky, freshen up and dress for dinner." },
    { t: "5:45 PM", k: "meal", n: "Dinner at the Carpenter", d: "New Year’s Eve dinner at the hotel.", state: "confirmed", at: "400 Josephine St", map: "Carpenters Hall, 400 Josephine St, Austin, TX" },
    { t: "8:00 PM", k: "see", n: "Drone show", d: "Watched from the hotel rooftop." },
    { t: "Midnight", k: "see", n: "Happy New Year, 2027!", d: "Fireworks over Austin.", burst: true }
  ],
  late: { drop: ["Browsing at STAG, and the Austin Motel lobby shop.", "An on-time swim. Start up to 15 minutes later.", "Part of the Zilker walk. Keep the 4:35 PM pickup."], protect: "Dinner at the Carpenter at 5:45 PM." },
  notes: [["Dinner", "5:45 PM at the Carpenter."], ["Shows", "Drones at 8 PM, fireworks at midnight."]] },

/* ------------------------------------------------------------------ FRIDAY */
{ id: "fri", num: 5, wk: "Fri", day: "Friday", dd: "01", date: "January 1, 2027",
  title: "Polar plunge & barbecue", place: "Barton Springs · Bouldin Creek · Clarksville",
  glance: "A massage, a plunge at Barton Springs, Terry Black’s, Bouldin Creek, Clarksville and a last night of tacos.", key: "Massage at 10 AM, plunge at noon",
  intro: "A massage and a New Year’s plunge, barbecue with Sky, then Bouldin Creek, Clarksville and tacos on the final night.",
  around: "On foot near the hotel, Lyft Pet with Sky, Uber without her", fixed: "Massage at 10:00 AM · De Nada at 7:30 PM",
  entries: [
    { t: "9:15 AM", k: "ride", n: "Uber to 1 Hotel Austin", d: "Allow 20 minutes, with time to check in and change." },
    { t: "10:00–11:00 AM", k: "spa", n: "De Stress Massage", d: "50 minutes at Bamford Wellness Spa, 1 Hotel Austin.", state: "confirmed", at: "96 Red River St, 15th floor", map: "1 Hotel Austin, 96 Red River St, Austin, TX",
      why: "Complete the guest consultation form before you arrive.", more: [["Friday hours", "The spa’s site lists 10 AM–6 PM. Holiday hours aren’t confirmed."], ["Phone", "737-415-9818"]], links: [["Bamford Wellness Spa", "https://www.1hotels.com/austin/do/bamford-wellness-spa"]] },
    { t: "11:00 AM", k: "ride", n: "Uber to the Carpenter", d: "Allow 15 minutes." },
    { t: "11:15–11:40 AM", k: "hotel", n: "Back at the Carpenter", d: "Meet Bernardo, change into swimwear and grab towels." },
    { route: { no: 1, name: "Barton Springs and back", t: "11:40 AM–1:00 PM", mi: 1.9, min: "about 21 min each way", counted: true, basis: "Measured on the map, just under 1 mi each way.",
        stops: [["The Carpenter", "Carpenter Hotel, 400 Josephine St, Austin, TX"], ["Barton Springs Pool", "Barton Springs Pool, 2201 William Barton Dr, Austin, TX", "1.0 mi"], ["The Carpenter", "Carpenter Hotel, 400 Josephine St, Austin, TX", "1.0 mi"]],
        note: "Leave at 11:40 to be in the water around noon. Head back at 12:40." } },
    { t: "12:00–12:40 PM", k: "swim", n: "Barton Springs polar plunge", d: "Your own New Year’s Day plunge, the festivities and photos together.", at: "2201 William Barton Dr", map: "Barton Springs Pool, 2201 William Barton Dr, Austin, TX", more: [["Hours", "Listed as 7 AM–6 PM on New Year’s Day, with lifeguards from 10 AM."], ["Water", "Typically 68–70°F."], ["Festivities", "Free soup is listed for noon at the south gate."], ["Bring", "Towels and something warm for the walk back."]] },
    { t: "1:00–1:25 PM", k: "hotel", n: "Hotel reset", d: "Shower, change and pick up Sky." },
    { t: "1:25 PM", k: "walk", n: "Walk to Terry Black’s", d: "About nine minutes from the Carpenter.", sky: ["leash", "To lunch"], walk: 0.4 },
    { t: "1:35–2:35 PM", k: "meal", n: "Terry Black’s Barbecue", d: "Lunch on the patio with Sky. Allow time for the holiday line.", sky: ["patio", "Leashed on the patio"], at: "1003 Barton Springs Rd", map: "Terry Black's Barbecue, 1003 Barton Springs Rd, Austin, TX",
      order: [["To share", "½ lb moist brisket, one beef rib and a jalapeño cheese sausage"], ["On the side", "Creamed corn, mac and cheese, pickles, onions and white bread"]],
      more: [["How it works", "Market-style line, first come, first served. Sides come first, then meat."], ["Friday hours", "10:30 AM–10 PM. New Year’s Day hours aren’t confirmed."], ["Phone", "512-394-5899"]], links: [["Terry Black’s Austin", "https://terryblacksbbq.com/austin"]] },
    { t: "2:35 PM", k: "ride", n: "Lyft Pet to Roadhouse Relics", d: "About 5 minutes, plus the wait.", sky: ["along", "To South First"] },
    { t: "2:45–3:00 PM", k: "see", n: "Greetings from Austin mural", d: "The vintage postcard mural, on the side of Roadhouse Relics.", sky: ["leash", "In the photo"], at: "1720 S 1st St", map: "Roadhouse Relics, 1720 S 1st St, Austin, TX" },
    { route: { no: 2, name: "Bouldin Creek", t: "3:00–4:30 PM", mi: 0.5, min: "about 10 min moving", counted: true, basis: "Measured on the map, shop to shop. Side streets add a little.",
        stops: [["Roadhouse Relics", "Roadhouse Relics, 1720 S 1st St, Austin, TX"], ["American Drifter", "American Drifter, 1906 S 1st St, Austin, TX", "0.1 mi"], ["Maaribu", "Maaribu, 1413 S 1st St, Austin, TX", "0.4 mi"]],
        note: "South First Street with Sky. Turn off for the houses and murals whenever you like.", more: [["Look for", "Vintage neon signs, murals and the old bungalows on the side streets."], ["Pickup", "Lyft Pet from South First at 4:45 PM."]] } },
    { t: "3:00–4:30 PM", k: "shop", n: "South First Street shops", d: "Independent boutiques, neon and neighborhood architecture. Go by what’s open.", state: "optional", sky: ["turns", "Ask at each door first"],
      more: [["New Year’s Day", "Hours aren’t confirmed for any of these."], ["Roadhouse Relics", "1720 S 1st St. Vintage neon signs and art."], ["American Drifter", "1906 S 1st St. Vintage. Regular Friday hours are 10 AM–7 PM."], ["Maaribu", "1413 S 1st St. Gifts and a café. Regular hours run to at least 5 PM."]],
      links: [["Roadhouse Relics", "map:Roadhouse Relics, 1720 S 1st St, Austin, TX"], ["American Drifter", "map:American Drifter, 1906 S 1st St, Austin, TX"], ["Maaribu", "map:Maaribu, 1413 S 1st St, Austin, TX"]] },
    { t: "4:45 PM", k: "ride", n: "Lyft Pet to Clarksville", d: "Straight from Bouldin Creek. About 10 minutes, plus the wait.", sky: ["along", "To Clarksville"] },
    { route: { no: 3, name: "Historic Clarksville", t: "5:00–5:30 PM", mi: 0.6, min: "about 30 min at Sky’s pace", counted: true, est: true, basis: "Estimate for an easy loop. The plan sets no fixed path.",
        stops: [["West Lynn Street", "1200 W Lynn St, Austin, TX"], ["Josephine House", "Josephine House, 1601 Waterston Ave, Austin, TX"]],
        note: "West Lynn and the residential streets around it, ending at Josephine House.", more: [["Look for", "Historic cottages, small storefronts and golden-hour light."]] } },
    { t: "5:00–5:30 PM", k: "walk", n: "Explore Clarksville", d: "Cottages and storefronts at golden hour.", sky: ["leash", "Around the neighborhood"], map: "1200 W Lynn St, Austin, TX" },
    { t: "5:30–6:30 PM", k: "drinks", n: "Josephine House", d: "Pre-dinner cocktails on the patio of a blue cottage.", sky: ["patio", "Listed as dog friendly"], at: "1601 Waterston Ave", map: "Josephine House, 1601 Waterston Ave, Austin, TX", more: [["Regular hours", "9 AM–10 PM daily. New Year’s Day hours aren’t confirmed."], ["Patio", "Call to ask about a patio table with Sky."], ["Phone", "512-477-5584"]], links: [["Josephine House", "https://josephineofaustin.com/"]] },
    { t: "6:30 PM", k: "ride", n: "Lyft Pet to the Carpenter", d: "About 5 minutes, plus the wait.", sky: ["along", "Back to the hotel"] },
    { t: "6:45 PM", k: "hotel", n: "Settle in and freshen up", d: "Settle Sky at the hotel and get ready for dinner." },
    { t: "7:15 PM", k: "ride", n: "Uber to De Nada", d: "A short ride to South First. Allow 15 minutes." },
    { t: "7:30 PM", k: "meal", n: "De Nada Cantina", d: "Table for two, indoors. Blue-corn tacos, chips, queso and margaritas.", state: "confirmed", at: "1302 S 1st St", map: "De Nada Cantina, 1302 S 1st St, Austin, TX",
      more: [["Location", "The South First restaurant, not East Cesar Chavez."], ["Hours", "Listed until midnight on Friday."], ["Finish", "Flexible. This is the last stop of the night."], ["Phone", "512-447-7445"]], links: [["De Nada South First", "https://denadacantina.com/south-austin"]] },
    { t: "9:30 PM", k: "ride", n: "Return to the Carpenter", d: "Uber back whenever you’re ready, for the final night with Sky." }
  ],
  late: { drop: ["The South First shops. Keep the mural.", "The Clarksville walk. Go straight to Josephine House.", "The second round at Josephine House."], protect: "The 10:00 AM massage, the plunge, Terry Black’s and dinner at De Nada." },
  notes: [["Massage", "Complete the guest consultation form before you arrive."], ["Dinner", "De Nada at 7:30 PM, on South First. Table for two, indoors."], ["Holiday hours", "Call ahead for Terry Black’s and Josephine House. The South First shops may be closed."]] },

/* ---------------------------------------------------------------- SATURDAY */
{ id: "sat", num: 6, wk: "Sat", day: "Saturday", dd: "02", date: "January 2, 2027",
  title: "Brunch & home", place: "Austin → Seattle",
  glance: "One last waterfront walk with Sky and brunch with Manolo at Tacodeli.", key: "Leave for AUS by 11:45 AM",
  intro: "AS 352, Austin to Seattle. Brunch with Manolo first. Leave Tacodeli by 11:45 AM.",
  around: "Rental car to AUS, then the flight", fixed: "Leave for AUS at 11:45 AM · AS 352 at 3:33 PM",
  entries: [
    { t: "9:00 AM", k: "wake", n: "Wake up", d: "Shower and get dressed." },
    { route: { no: 1, name: "Butler Shores", t: "9:30–10:00 AM", mi: 0.5, min: "about 12 min moving", counted: true, basis: "Measured on the map, there and back.",
        stops: [["The Carpenter", "Carpenter Hotel, 400 Josephine St, Austin, TX"], ["Butler Shores", "Butler Shores, Austin, TX", "0.3 mi"], ["The Carpenter", "Carpenter Hotel, 400 Josephine St, Austin, TX", "0.3 mi"]],
        note: "Short enough to linger by the water. Back at 10:00 AM.", more: [["Protects", "Checkout at 10:15 AM and brunch with Manolo at 10:30 AM."]] } },
    { t: "9:30 AM", k: "walk", n: "Butler Shores", d: "One last waterfront walk with Sky.", sky: ["leash", "Last Austin walk"], map: "Butler Shores, Austin, TX" },
    { t: "10:00 AM", k: "hotel", n: "Return to the Carpenter", d: "Final room sweep and collect bags." },
    { t: "10:15 AM", k: "hotel", n: "Check out", d: "Load the rental car. Checkout is noon at the latest." },
    { t: "10:25 AM", k: "drive", n: "Arrive at Tacodeli", d: "1817 S Lamar Blvd", at: "1817 S Lamar Blvd", map: "Tacodeli, 1817 S Lamar Blvd, Austin, TX", more: [["Drive", "Under a mile from the Carpenter."], ["Parking", "Listed as easy on Tacodeli’s site."]] },
    { t: "10:30 AM", k: "meal", n: "Brunch with Manolo", d: "Tacos at Tacodeli on South Lamar.", sky: ["patio", "Large, dog-friendly patio"], more: [["Hours", "6:30 AM–9 PM on Saturday."], ["Phone", "512-535-4520"]], links: [["Tacodeli South Lamar", "https://locations.tacodeli.com/locations/austin/1817-s-lamar-blvd"]] },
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
  late: { drop: ["The Butler Shores walk. Take Sky around the block.", "Sitting down at Tacodeli. Order to go."], protect: "The 11:45 AM departure, 15 minutes to refuel, and the airport buffers." },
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
        entries: [{ t: "1:00 PM", k: "meal", n: "Magnolia Take Away", d: "Quick takeaway lunch. Closes at 3:30 PM.", state: "optional", sky: ["turns", "Not inside the restaurant"], at: "2132 S Valley Mills Dr", map: "Magnolia Table, 2132 S Valley Mills Dr, Waco, TX", more: [["Where", "At Magnolia Table, a drive from the Silos."], ["Sky", "Take turns going inside."]] }] },
      { id: "skip", tag: "Skip", name: "Drive straight in", sub: "More time at the Silos", facts: [],
        entries: [{ t: "1:00 PM", k: "drive", n: "Straight to the Silos", d: "Lunch skipped. The spare half hour goes to the shops." }] }
    ] },
  pool: { day: "thu", label: "Weather permitting", title: "Afternoon at the pool", intro: "Decide after South Congress, when you can see the sky.",
    options: [
      { id: "swim", tag: "As planned", name: "Poolside", sub: "Cocktails and a swim", facts: [],
        entries: [{ t: "2:05–3:05 PM", k: "swim", n: "Poolside cocktails and swim", d: "Weather permitting. Allow 15 minutes either way.", state: "optional", stateText: "Weather permitting", more: [["Pool", "Open 7 AM–9 PM for guests."], ["Drinks", "Outside food and drinks aren’t allowed. Carpenters Hall brings orders to your chair."]], links: [["Hotel FAQ", "https://www.bunkhousehotels.com/carpenter-hotel/faq"]] }] },
      { id: "rest", tag: "If it’s cold or wet", name: "Stay in", sub: "Rest before tonight", facts: [],
        entries: [{ t: "2:05–3:05 PM", k: "hotel", n: "Downtime at the hotel", d: "Pool skipped. Rest up before Zilker and a late night." }] }
    ] }
};
