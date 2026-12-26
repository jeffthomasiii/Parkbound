const routes=[
  {
    "month": "January",
    "name": "South Florida",
    "min": 6,
    "max": 8,
    "gateway": "Miami round trip",
    "tip": "Dry season favors wildlife viewing. Book the Key West sailing first and keep a spare day before the flight home.",
    "outline": "Fly to Miami and sleep in Homestead / Explore the two mainland parks on separate days / Drive the Keys and sleep in Key West / Take the full-day ferry excursion / Return toward Miami, adding a weather day if possible / Fly home",
    "stops": [
      {
        "name": "Biscayne",
        "code": "bisc",
        "coords": [
          25.46,
          -80.34
        ],
        "to": "Dante Fascell Visitor Center",
        "time": "45–75 min from Miami airport",
        "tip": "Book a boat tour to get beyond the shoreline."
      },
      {
        "name": "Everglades",
        "code": "ever",
        "coords": [
          25.38,
          -80.61
        ],
        "to": "Royal Palm Visitor Center Everglades",
        "time": "35–50 min",
        "tip": "Walk Anhinga Trail early. Add Flamingo if you have a full day."
      },
      {
        "name": "Dry Tortugas",
        "code": "drto",
        "coords": [
          24.63,
          -82.87
        ],
        "to": "Yankee Freedom Ferry Key West",
        "time": "3½–4½ h to Key West, then boat next morning",
        "tip": "Allow about 2¼ hours each way on the ferry for Fort Jefferson."
      }
    ],
    "img": "scene0.webp"
  },
  {
    "month": "February",
    "name": "Southern California",
    "min": 6,
    "max": 8,
    "gateway": "Drive from the Inland Empire",
    "tip": "Cooler desert days make hiking easier. Reserve a Ventura departure first. Reverse the loop if the sailing date works better.",
    "outline": "Drive out and explore Joshua Tree / Transfer north via paved highways / Give Death Valley a full day / Cross to Ventura / Sail to Santa Cruz Island / Return home in about 2½–4 h, with an optional day for weather",
    "stops": [
      {
        "name": "Joshua Tree",
        "code": "jotr",
        "coords": [
          33.99,
          -116.17
        ],
        "to": "Hidden Valley Nature Trail Joshua Tree",
        "time": "1½–2 h from home",
        "tip": "Pair Hidden Valley with Keys View."
      },
      {
        "name": "Death Valley",
        "code": "deva",
        "coords": [
          36.46,
          -116.87
        ],
        "to": "Furnace Creek Visitor Center",
        "time": "5–6½ h",
        "tip": "Stay near Furnace Creek for Badwater Basin and Zabriskie Point."
      },
      {
        "name": "Channel Islands",
        "code": "chis",
        "coords": [
          34.05,
          -119.56
        ],
        "to": "Island Packers Ventura Harbor",
        "time": "5½–7 h to Ventura, then boat next morning",
        "tip": "Request Scorpion Anchorage on Santa Cruz Island. Allow roughly 1–1½ h each way by boat."
      }
    ],
    "img": "park1.webp"
  },
  {
    "month": "March",
    "name": "Arizona",
    "min": 8,
    "max": 10,
    "gateway": "Drive from the Inland Empire",
    "tip": "Visit the lower desert before summer. Finish at the South Rim and keep a flexible day for late snow.",
    "outline": "Drive to Tucson / Explore the cactus forests / Head east to Willcox and the rock spires / Take a transfer day to Holbrook / Explore the Painted Desert / Continue to the South Rim / Walk the rim / Drive home in about 7–9 h",
    "stops": [
      {
        "name": "Saguaro",
        "code": "sagu",
        "coords": [
          32.25,
          -110.74
        ],
        "to": "Rincon Mountain Visitor Center",
        "time": "6–7 h from home",
        "tip": "Use the east district for Cactus Forest Drive and an easier departure east."
      },
      {
        "name": "Chiricahua",
        "code": "chir",
        "coords": [
          32.01,
          -109.36
        ],
        "to": "Chiricahua National Park Visitor Center",
        "time": "2–2½ h",
        "tip": "Take Bonita Canyon Drive to Massai Point if open."
      },
      {
        "name": "Petrified Forest",
        "code": "pefo",
        "coords": [
          34.82,
          -109.87
        ],
        "to": "Rainbow Forest Museum Arizona",
        "time": "5–6½ h",
        "tip": "Enter at the south end and drive north to Painted Desert overlooks."
      },
      {
        "name": "Grand Canyon",
        "code": "grca",
        "coords": [
          36.06,
          -112.11
        ],
        "to": "Grand Canyon Visitor Center South Rim",
        "time": "3–4 h from north exit",
        "tip": "Stay in Tusayan or the village. Check for ice on the Rim Trail."
      }
    ],
    "img": "scene1.webp"
  },
  {
    "month": "April",
    "name": "Utah’s Mighty Five",
    "min": 9,
    "max": 12,
    "gateway": "Drive from the Inland Empire",
    "tip": "Travel west to east along UT-12. Bryce can still have snow. Check Zion shuttle dates and Arches entry rules.",
    "outline": "Drive to Springdale / Spend a day in Zion / Give Bryce a day / Set aside most of a day for scenic UT-12 / Explore Fruita / Move to Moab for three nights and two park days / Drive home in about 10–12 h or split the return in St. George",
    "stops": [
      {
        "name": "Zion",
        "code": "zion",
        "coords": [
          37.2,
          -112.99
        ],
        "to": "Zion Canyon Visitor Center",
        "time": "6–7½ h from home",
        "tip": "Start with Riverside Walk and the canyon shuttle."
      },
      {
        "name": "Bryce Canyon",
        "code": "brca",
        "coords": [
          37.63,
          -112.17
        ],
        "to": "Bryce Canyon Visitor Center",
        "time": "2–2½ h",
        "tip": "Walk between Sunrise and Sunset Points if clear."
      },
      {
        "name": "Capitol Reef",
        "code": "care",
        "coords": [
          38.29,
          -111.26
        ],
        "to": "Capitol Reef Visitor Center",
        "time": "2½–3½ h via UT-12",
        "tip": "Stay in Torrey for the Fruita district."
      },
      {
        "name": "Arches",
        "code": "arch",
        "coords": [
          38.62,
          -109.62
        ],
        "to": "Arches National Park Visitor Center",
        "time": "2½–3 h",
        "tip": "Visit the Windows and Double Arch from a Moab base."
      },
      {
        "name": "Canyonlands",
        "code": "cany",
        "coords": [
          38.46,
          -109.82
        ],
        "to": "Island in the Sky Visitor Center",
        "time": "35–50 min from Arches entrance",
        "tip": "Choose Island in the Sky for Mesa Arch and Grand View Point."
      }
    ],
    "img": "park0.webp"
  },
  {
    "month": "Late May",
    "name": "California Sierra",
    "min": 6,
    "max": 8,
    "gateway": "Drive from the Inland Empire",
    "tip": "Aim for waterfall season before Memorial Day weekend. This route avoids Tioga Pass. Check Generals Highway before crossing between groves.",
    "outline": "Drive to Three Rivers / Explore Giant Forest / Continue to Grant Grove / Transfer via Fresno and Oakhurst / Spend two nights near Yosemite Valley / Drive home in about 6½–8½ h",
    "stops": [
      {
        "name": "Sequoia",
        "code": "seki",
        "coords": [
          36.56,
          -118.77
        ],
        "to": "Giant Forest Museum",
        "time": "5–6½ h from home",
        "tip": "Visit General Sherman and the Congress Trail."
      },
      {
        "name": "Kings Canyon",
        "code": "seki",
        "coords": [
          36.74,
          -118.96
        ],
        "to": "Kings Canyon Visitor Center Grant Grove",
        "time": "1–1½ h if the direct road is open",
        "tip": "Use Grant Grove. Add a day for Cedar Grove only if open."
      },
      {
        "name": "Yosemite",
        "code": "yose",
        "coords": [
          37.75,
          -119.59
        ],
        "to": "Yosemite Valley Welcome Center",
        "time": "3½–5 h",
        "tip": "Focus on Lower Yosemite Fall and the valley meadows."
      }
    ],
    "img": "park3.webp"
  },
  {
    "month": "Early June",
    "name": "Colorado",
    "min": 9,
    "max": 12,
    "gateway": "Fly Denver to Montrose via four parks",
    "tip": "Start in Estes Park without depending on Trail Ridge Road. Medano Creek varies with snowmelt. Compare one-way rental costs.",
    "outline": "Fly to Denver and head to Estes Park / Explore the east side / Transfer to the dunes / Enjoy the creek and dunes / Drive west to Cortez / Tour cliff dwellings / Continue to Montrose / Visit the South Rim / Fly home",
    "stops": [
      {
        "name": "Rocky Mountain",
        "code": "romo",
        "coords": [
          40.36,
          -105.58
        ],
        "to": "Beaver Meadows Visitor Center",
        "time": "1½–2½ h from Denver airport",
        "tip": "Check Bear Lake access and entry reservations."
      },
      {
        "name": "Great Sand Dunes",
        "code": "grsa",
        "coords": [
          37.73,
          -105.51
        ],
        "to": "Great Sand Dunes Visitor Center",
        "time": "5½–7 h",
        "tip": "Stay in Alamosa. Check the creek report before planning a beach day."
      },
      {
        "name": "Mesa Verde",
        "code": "meve",
        "coords": [
          37.34,
          -108.41
        ],
        "to": "Mesa Verde Visitor and Research Center",
        "time": "4–5 h",
        "tip": "Reserve a cliff dwelling tour. Allow another hour inside the park to reach it."
      },
      {
        "name": "Black Canyon of the Gunnison",
        "code": "blca",
        "coords": [
          38.56,
          -107.69
        ],
        "to": "South Rim Visitor Center Black Canyon of the Gunnison",
        "time": "3½–5 h from park entrance",
        "tip": "Base in Montrose for South Rim overlooks and the airport."
      }
    ],
    "img": "scene2.webp"
  },
  {
    "month": "Late June",
    "name": "The Dakotas",
    "min": 6,
    "max": 8,
    "gateway": "Fly Rapid City to Dickinson via the Black Hills",
    "tip": "Green prairie and wildlife are the draw. Book the cave tour and check Dickinson flights before paying for a one-way rental.",
    "outline": "Fly to Rapid City / Drive the Badlands loop / Tour Wind Cave and overnight in the Black Hills / Travel north to Medora / Spend a day in the South Unit / Fly out of Dickinson or add a day to return to Rapid City",
    "stops": [
      {
        "name": "Badlands",
        "code": "badl",
        "coords": [
          43.75,
          -101.94
        ],
        "to": "Ben Reifel Visitor Center",
        "time": "1¼–1¾ h from Rapid City",
        "tip": "Drive the loop from the east toward Wall."
      },
      {
        "name": "Wind Cave",
        "code": "wica",
        "coords": [
          43.56,
          -103.48
        ],
        "to": "Wind Cave National Park Visitor Center",
        "time": "2–2½ h from Wall",
        "tip": "Combine a cave tour with prairie overlooks."
      },
      {
        "name": "Theodore Roosevelt",
        "code": "thro",
        "coords": [
          46.92,
          -103.53
        ],
        "to": "Theodore Roosevelt National Park South Unit Visitor Center",
        "time": "5–6½ h",
        "tip": "Stay in Medora. The North Unit needs a separate excursion."
      }
    ],
    "img": "scene3.webp"
  },
  {
    "month": "Late July",
    "name": "Washington",
    "min": 9,
    "max": 12,
    "gateway": "Fly Seattle round trip",
    "tip": "High meadows may be blooming. The water and mountains make this a longer drive than the map suggests.",
    "outline": "Fly in and reach Port Angeles / Give Olympic two days plus time for the coast / Transfer south through Tacoma or Aberdeen / Explore Paradise / Move north to Marblemount / Leave a full day for the Cascades / Return to Seattle and fly home",
    "stops": [
      {
        "name": "Olympic",
        "code": "olym",
        "coords": [
          48.1,
          -123.43
        ],
        "to": "Olympic National Park Visitor Center Port Angeles",
        "time": "2½–3½ h from SeaTac via Tacoma",
        "tip": "Split nights between Port Angeles and Forks for Hurricane Ridge, rain forest and coast."
      },
      {
        "name": "Mount Rainier",
        "code": "mora",
        "coords": [
          46.79,
          -121.74
        ],
        "to": "Paradise Henry M Jackson Visitor Center",
        "time": "5–6½ h from Forks",
        "tip": "Use Ashford for Paradise. Check snow and parking."
      },
      {
        "name": "North Cascades",
        "code": "noca",
        "coords": [
          48.48,
          -121.07
        ],
        "to": "Cascade Pass Trailhead Washington",
        "time": "5–6½ h to Marblemount plus 1–1½ h to trailhead",
        "tip": "Verify Cascade River Road. Highway 20 overlooks alone are largely in the recreation area."
      }
    ],
    "img": "scene4.webp"
  },
  {
    "month": "August",
    "name": "Northern California & Oregon",
    "min": 10,
    "max": 13,
    "gateway": "Drive from the Inland Empire",
    "tip": "Make a triangle through the mountains, then down the coast. Check smoke and road conditions. Plan Crater Lake from the rim because the lake access trail is closed for construction.",
    "outline": "Break the northbound drive near Sacramento / Explore Lassen from the southwest to Manzanita Lake / Move to southern Oregon for two nights / Cross to Crescent City / Spend two days among the redwoods / Split the 12–15 h return near the Bay Area",
    "stops": [
      {
        "name": "Lassen Volcanic",
        "code": "lavo",
        "coords": [
          40.44,
          -121.53
        ],
        "to": "Kohm Yah-mah-nee Visitor Center",
        "time": "9–11 h from home",
        "tip": "Follow the park highway if open. Check Bumpass Hell trail status."
      },
      {
        "name": "Crater Lake",
        "code": "crla",
        "coords": [
          42.91,
          -122.14
        ],
        "to": "Rim Village Crater Lake",
        "time": "4½–6 h from Manzanita Lake",
        "tip": "Visit Rim Village and open portions of Rim Drive."
      },
      {
        "name": "Redwood",
        "code": "redw",
        "coords": [
          41.37,
          -124.03
        ],
        "to": "Prairie Creek Redwoods State Park Visitor Center",
        "time": "4½–6 h via US-199",
        "tip": "Use the joint national and state park system. Add Lady Bird Johnson Grove near Orick."
      }
    ],
    "img": "scene5.webp"
  },
  {
    "month": "Early September",
    "name": "Northern Rockies",
    "min": 11,
    "max": 14,
    "gateway": "Fly Kalispell to Jackson via Yellowstone",
    "tip": "Start at the northern end while high roads are more likely to be open. Later dates may improve elk viewing but increase weather uncertainty.",
    "outline": "Fly to Kalispell / Give Glacier three days / Split the long drive near Helena or Bozeman / Allow three days in Yellowstone / Spend two days in Jackson Hole / Fly out of Jackson",
    "stops": [
      {
        "name": "Glacier",
        "code": "glac",
        "coords": [
          48.53,
          -113.99
        ],
        "to": "Apgar Visitor Center",
        "time": "40–60 min from Kalispell airport",
        "tip": "Check Going-to-the-Sun Road and Logan Pass access. Return to the west side for departure."
      },
      {
        "name": "Yellowstone",
        "code": "yell",
        "coords": [
          44.66,
          -111.1
        ],
        "to": "West Yellowstone Montana",
        "time": "7–9 h from Apgar to west gate",
        "tip": "Divide time between geysers, the canyon and wildlife valleys. Finish near Grant Village."
      },
      {
        "name": "Grand Teton",
        "code": "grte",
        "coords": [
          43.75,
          -110.72
        ],
        "to": "Jenny Lake Visitor Center",
        "time": "1½–2½ h from Grant Village",
        "tip": "Follow the south entrance road toward Jackson for Jenny Lake and Snake River overlooks."
      }
    ],
    "img": "scene6.webp"
  },
  {
    "month": "Mid-October",
    "name": "Appalachians",
    "min": 8,
    "max": 11,
    "gateway": "Fly Washington Dulles to Knoxville via the Blue Ridge",
    "tip": "Work north to south for a chance at fall color. Elevation changes the timing. Avoid treating Skyline Drive as a fast transfer.",
    "outline": "Fly in and reach Front Royal / Follow Skyline Drive south / Transfer from Waynesboro to Fayetteville / Explore the gorge / Head for the Smokies / Spend two full days in the mountains / Fly home from Knoxville",
    "stops": [
      {
        "name": "Shenandoah",
        "code": "shen",
        "coords": [
          38.91,
          -78.2
        ],
        "to": "Front Royal Entrance Station Shenandoah",
        "time": "1–1½ h from Dulles",
        "tip": "Allow most of the day for Skyline Drive and short walks."
      },
      {
        "name": "New River Gorge",
        "code": "neri",
        "coords": [
          38.07,
          -81.08
        ],
        "to": "Canyon Rim Visitor Center",
        "time": "3–4 h from Waynesboro VA",
        "tip": "Stay in Fayetteville. Check Bridge Day traffic restrictions."
      },
      {
        "name": "Great Smoky Mountains",
        "code": "grsm",
        "coords": [
          35.69,
          -83.54
        ],
        "to": "Sugarlands Visitor Center",
        "time": "5–6½ h",
        "tip": "Choose Gatlinburg or Townsend for a scenic drive and a morning in Cades Cove."
      }
    ],
    "img": "scene7.webp"
  },
  {
    "month": "Early November",
    "name": "New Mexico & West Texas",
    "min": 5,
    "max": 7,
    "gateway": "Fly El Paso round trip",
    "tip": "Look for fall color in McKittrick Canyon. Pair the two nearby parks on separate days to protect your cave entry time.",
    "outline": "Fly to El Paso and drive to Alamogordo / Visit the dunes and cross US-82 to Carlsbad / Spend a day at the caverns / Hike in Texas and return to El Paso / Fly home",
    "stops": [
      {
        "name": "White Sands",
        "code": "whsa",
        "coords": [
          32.78,
          -106.17
        ],
        "to": "White Sands National Park Visitor Center",
        "time": "1½–2 h from El Paso",
        "tip": "Check missile test closures. Stay overnight if you want sunset."
      },
      {
        "name": "Carlsbad Caverns",
        "code": "cave",
        "coords": [
          32.18,
          -104.44
        ],
        "to": "Carlsbad Caverns Visitor Center",
        "time": "3½–4½ h",
        "tip": "Reserve timed entry and explore the Big Room."
      },
      {
        "name": "Guadalupe Mountains",
        "code": "gumo",
        "coords": [
          31.98,
          -104.75
        ],
        "to": "McKittrick Canyon Visitor Center",
        "time": "35–50 min from caverns",
        "tip": "Check canyon gate hours. Allow about 2 h back to El Paso."
      }
    ],
    "img": "scene8.webp"
  }
]