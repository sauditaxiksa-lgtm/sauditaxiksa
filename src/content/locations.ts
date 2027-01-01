import type { Faq } from "./corridors";

export type Location = {
  slug: string; placeId: string; name: string; title: string; description: string; intro: string;
  sections: { h: string; p: string[] }[];
  /** Destinations listed on the page. Distances come from the road graph. */
  to: string[];
  faqs: Faq[];
};

export const locations: Location[] = [
  {
    slug: "riyadh", placeId: "riyadh", name: "Riyadh", title: "Private taxi from Riyadh to other cities and countries",
    description: "Private car with driver from Riyadh to Dammam, Al Ahsa, Qassim, Makkah, Madinah, Bahrain, Doha, Kuwait and the UAE. Intercity and cross-border only.",
    intro: "Every main road in the Kingdom meets here, so Riyadh is where most of our long trips begin. Pickup from your home, hotel, office or the airport.",
    sections: [
      { h: "Leaving the city", p: ["Where you are in Riyadh changes your departure time more than your destination does. From Al Malqa or Hittin you are on the Qassim road in minutes. From Al Malaz it is the Dammam road that is close. Send the district and we plan the exit."] },
      { h: "Gulf capitals by road", p: ["Bahrain, Doha and Kuwait are each a day trip in distance and an overnight trip in comfort. Abu Dhabi is a long single day. The vehicle's permit for your border is checked before you get a price."] },
    ],
    to: ["dammam", "alahsa", "qassim", "alkharj", "makkah", "madinah", "jeddah", "alula", "manama", "doha", "kuwait", "abudhabi", "dubai", "amman"],
    faqs: [{ q: "Can I book a car for a trip inside Riyadh?", a: "No. We only arrange trips to another city or country. For a ride across town, an app or a city taxi will serve you better." }],
  },
  {
    slug: "jeddah", placeId: "jeddah", name: "Jeddah", title: "Private taxi from Jeddah to other cities",
    description: "Private car with driver from Jeddah and its airport to Makkah, Madinah, Taif, Yanbu, Abha, Jazan and Riyadh. One private vehicle, door to door.",
    intro: "Gateway for pilgrims and the main port of the west coast. From here the roads lead to both holy cities, up to Taif, and along the Red Sea in both directions.",
    sections: [
      { h: "Hotel or airport", p: ["Pickups from the city and pickups from the airport are priced separately, because the airport involves waiting time. Choose the right one in the form and add your flight number if you are landing."] },
      { h: "North, south or up", p: ["North is Yanbu and Madinah. South is the long coast road to Jazan, with the climb to Abha. East is Makkah, and beyond it Taif in the mountains."] },
    ],
    to: ["makkah", "taif", "kaec", "madinah", "yanbu", "abha", "jazan", "riyadh", "alula", "tabuk", "dubai", "amman"],
    faqs: [{ q: "Do you take passengers from the cruise port?", a: "Yes, to another city. Give the ship's name and arrival time in the notes, and allow time to disembark." }],
  },
  {
    slug: "makkah", placeId: "makkah", name: "Makkah", title: "Private taxi from Makkah to Madinah, Jeddah and Taif",
    description: "Private car from your Makkah hotel to Madinah, Jeddah Airport, Taif or Riyadh. Pickup around prayer-time road closures, for families and groups.",
    intro: "Getting out of Makkah is mostly a question of where the car can reach you. Streets around the Haram open and close with the prayers, so we agree the pickup point in advance.",
    sections: [
      { h: "Your pickup point", p: ["Send the hotel's exact name. If it stands inside a closed zone, the driver suggests the nearest place where a car may stop and tells you how to walk there."] },
      { h: "Best times to leave", p: ["One hour after a prayer is usually calm. Friday from late morning to mid-afternoon is not. In the last ten nights of Ramadan, plan every departure with several hours in hand."] },
      { h: "Who may enter", p: ["Only Muslims may enter Makkah. If someone in your party is not Muslim, start or finish the trip in Jeddah or Taif instead."] },
    ],
    to: ["jed", "madinah", "med", "taif", "yanbu", "riyadh", "kuwait", "manama", "doha", "amman"],
    faqs: [{ q: "Do you drive to Mina, Arafat or Muzdalifah?", a: "No. Those are local trips inside a zone that is open only to authorised vehicles during Hajj." }],
  },
  {
    slug: "madinah", placeId: "madinah", name: "Madinah", title: "Private taxi from Madinah to Makkah, AlUla and Jordan",
    description: "Private car from Madinah to Makkah with a miqat stop, to Jeddah Airport, AlUla, Yanbu, Tabuk, Riyadh or Amman. Hotel pickup for families.",
    intro: "The calmest place to begin or end an Umrah, and the junction for the north: AlUla, Tabuk and the road to Jordan all start here.",
    sections: [
      { h: "To Makkah with the miqat", p: ["Dhul Hulaifah is on the edge of the city. The stop to enter ihram is part of the trip, not an extra, as long as you tell us it is for Umrah."] },
      { h: "Hotels in the central area", p: ["The streets nearest the Prophet's Mosque close around the prayers. We set the pickup for a gap between them, or at a side street your hotel can point out."] },
    ],
    to: ["makkah", "jed", "alula", "yanbu", "hail", "qassim", "tabuk", "riyadh", "amman", "kuwait"],
    faqs: [{ q: "Do you offer ziyarat tours inside Madinah?", a: "Not as a tour that stays in the city. If you go on to Makkah with us the same day, the car can take you to Uhud, Qiblatain and Quba first. See our Madinah ziyarat day under Tour plans." }],
  },
  {
    slug: "dammam", placeId: "dammam", name: "Dammam", title: "Private taxi from Dammam to Riyadh, Bahrain and the Gulf",
    description: "Private car with driver from Dammam to Riyadh, Bahrain, Doha, Kuwait, Dubai and Al Ahsa. Pickups from the city or King Fahd International Airport.",
    intro: "No other Saudi city has so many countries within a morning's drive. Bahrain, Kuwait and Qatar can all be reached before lunch, border willing.",
    sections: [
      { h: "City or airport", p: ["The airport is well north-west of the centre, on the road to Riyadh and Jubail. Choose Dammam Airport in the form if you are landing, so nobody drives into town first."] },
      { h: "Three borders close by", p: ["The King Fahd Causeway for Bahrain, Al Khafji for Kuwait and Salwa for Qatar. Each needs its own vehicle permission, so book each country as its own trip."] },
    ],
    to: ["manama", "riyadh", "alahsa", "jubail", "doha", "kuwait", "abudhabi", "dubai", "qassim"],
    faqs: [{ q: "Can you take me from Dammam to Al Khobar?", a: "No. That is a short local ride, and we only arrange trips between separate cities." }],
  },
  {
    slug: "khobar", placeId: "khobar", name: "Al Khobar", title: "Private taxi from Al Khobar to Bahrain, Riyadh and Doha",
    description: "Private car from Al Khobar and Dhahran across the causeway to Bahrain, or to Riyadh, Doha, Kuwait and Dubai. For business, families and flights.",
    intro: "The last Saudi city before the causeway. Manama is about 60 km away, and on a quiet morning you can have breakfast on one side and a meeting on the other.",
    sections: [
      { h: "Dhahran and the compounds", p: ["Drivers need clearance to enter residential compounds and company sites. Arrange a gate pass, or meet the car at the gate. Tell us which it will be."] },
      { h: "Flights from Bahrain", p: ["For a flight from Bahrain Airport, leave Al Khobar five hours before departure on a weekday and earlier at the weekend."] },
    ],
    to: ["manama", "bah", "riyadh", "alahsa", "jubail", "doha", "kuwait", "dubai"],
    faqs: [{ q: "Is Al Khobar to Bahrain too short for you?", a: "No. It crosses a border into another country, so we arrange it even though the distance is small." }],
  },
  {
    slug: "jubail", placeId: "jubail", name: "Jubail", title: "Private taxi from Jubail to Riyadh and Bahrain",
    description: "Private car for Jubail staff, contractors and families: Dammam Airport, Riyadh, Bahrain and Kuwait. Gate pickups and crew vehicles.",
    intro: "An industrial city that runs on shifts, so pickups at 3 a.m. are ordinary here. Tell us the gate and the time, and we plan the rest.",
    sections: [
      { h: "Industrial city or old town", p: ["Jubail Industrial City and Jubail Al Balad have separate access roads. The gate number or building name is more useful to the driver than a map pin."] },
      { h: "Crews and rotations", p: ["We arrange minibuses and small coaches for project teams, booked privately for one company. Send the rotation dates and you get one quote for the series."] },
    ],
    to: ["dmm", "manama", "riyadh", "alahsa", "kuwait", "doha"],
    faqs: [{ q: "Is there an airport in Jubail?", a: "Not for regular passenger flights. Most people use Dammam Airport, about an hour away." }],
  },
  {
    slug: "al-ahsa", placeId: "alahsa", name: "Al Ahsa", title: "Private taxi from Al Ahsa (Hofuf) to Riyadh, Doha and Dammam",
    description: "Private car from Hofuf and Al Mubarraz to Riyadh, Doha, Dammam Airport, Bahrain and the UAE. The nearest large Saudi city to Qatar.",
    intro: "Halfway between Riyadh and the coast, and the closest large Saudi city to Qatar. For Doha you are already most of the way there.",
    sections: [
      { h: "Say which town", p: ["Hofuf, Al Mubarraz and the eastern villages are spread over a wide oasis. An address saves twenty minutes at the start of the trip."] },
      { h: "South to Salwa", p: ["The Qatar crossing is about an hour and a half away, and the UAE border is on the same road further on. There is little along it, so the driver fuels up before leaving."] },
    ],
    to: ["doha", "riyadh", "dammam", "dmm", "khobar", "manama", "abudhabi", "dubai"],
    faqs: [{ q: "Which airport is best for Al Ahsa?", a: "Al Ahsa has a small airport with few flights. Dammam and Riyadh have far more, and we drive to both." }],
  },
  {
    slug: "taif", placeId: "taif", name: "Taif", title: "Private taxi from Taif to Makkah, Jeddah and Riyadh",
    description: "Private car from Taif down to Makkah and Jeddah, or across to Riyadh and Abha. Mountain road advice and a miqat stop for Umrah.",
    intro: "At around 1,800 metres, Taif is where the west coast goes to breathe. Every trip to Makkah or Jeddah starts with the descent.",
    sections: [
      { h: "Al Hada or As Sayl", p: ["Al Hada is shorter and steep. As Sayl is longer and gentle. The driver checks which is open on the day. If anyone gets car sick, ask for As Sayl."] },
      { h: "For Umrah", p: ["You pass a miqat on either road. Tell us it is an Umrah trip, and time for ihram and prayer is included."] },
    ],
    to: ["makkah", "jeddah", "jed", "abha", "riyadh", "madinah"],
    faqs: [{ q: "Do you do sightseeing in Taif?", a: "Yes, when the day ends in another city. We collect you at Taif Airport, stay with you for the sights and take you to Makkah in the evening. See our Taif day trip under Tour plans." }],
  },
  {
    slug: "abha", placeId: "abha", name: "Abha", title: "Private taxi from Abha and Khamis Mushait",
    description: "Private car from Abha or Khamis Mushait to Jazan, Najran, Jeddah, Taif and Riyadh. Drivers for mountain roads, fog and summer traffic.",
    intro: "The cool capital of Asir. Roads out of Abha are among the most beautiful in the country and among the most demanding.",
    sections: [
      { h: "Mountain roads", p: ["Fog settles on the high roads in the afternoon and after rain. We prefer morning departures and ask for drivers who know the descents."] },
      { h: "Abha or Khamis Mushait", p: ["The two cities are about half an hour apart. Choose Abha in the form and write Khamis in the address line if that is where you are."] },
    ],
    to: ["jazan", "najran", "taif", "jeddah", "makkah", "riyadh"],
    faqs: [{ q: "How long is Abha to Jazan?", a: "About 200 km, but allow three hours. The first part drops more than two thousand metres." }],
  },
  {
    slug: "tabuk", placeId: "tabuk", name: "Tabuk", title: "Private taxi from Tabuk to Amman, AlUla and Madinah",
    description: "Private car from Tabuk to Jordan, Madinah, AlUla and Hail. For NEOM staff, families and pilgrims, with border permits checked first.",
    intro: "The north-western corner of the Kingdom and the way into Jordan. The border at Halat Ammar is about 100 km from the city.",
    sections: [
      { h: "NEOM staff", p: ["We collect from Tabuk or from an agreed gate. Travel inside the project area is handled by the project, not by us."] },
      { h: "To Jordan", p: ["Amman, Petra and Wadi Rum are all within a day. A Jordan trip needs vehicle approval, so a week's notice is wise."] },
    ],
    to: ["amman", "alula", "madinah", "hail", "yanbu", "jeddah"],
    faqs: [{ q: "Can you take me to Haql or Duba?", a: "Yes, on request, as trips out of Tabuk. Choose Tabuk and describe the destination in the notes." }],
  },
  {
    slug: "hail", placeId: "hail", name: "Hail", title: "Private taxi from Hail to Qassim, Madinah and Riyadh",
    description: "Private car from Hail to Buraydah, Madinah, Riyadh, Tabuk and Jordan. Practical for families and for travellers with few flight options.",
    intro: "Between the Aja mountains and the edge of the Nafud, Hail sits at the middle of the northern roads. Qassim is under three hours away and Madinah under five.",
    sections: [
      { h: "A halfway stop", p: ["Many families driving between Riyadh and Jordan sleep in Hail. If you want to end one day here and continue the next, book it as one trip with a night."] },
      { h: "Winter weather", p: ["Hail is cold from December to February, and fog is common at dawn. We may suggest leaving an hour later than you planned."] },
    ],
    to: ["qassim", "madinah", "alula", "riyadh", "tabuk", "amman"],
    faqs: [{ q: "Can you take us to the Jubbah rock art?", a: "Only as a stop on a longer trip to another city. A return visit from Hail is a local excursion, which we do not offer." }],
  },
  {
    slug: "al-kharj", placeId: "alkharj", name: "Al Kharj", title: "Private taxi from Al Kharj to Riyadh and other cities",
    description: "Private car with driver from Al Kharj to Riyadh and its airport, Al Ahsa, Dammam, Qassim, Makkah and Bahrain. Door to door, whole car for you.",
    intro: "Farms and dairies, a university and a growing industrial city, an hour or so from the capital. Nearly every long trip from here begins on the road to Riyadh.",
    sections: [
      { h: "Reaching the airport", p: ["Riyadh Airport is on the other side of the capital. For an international flight, leave Al Kharj at least five hours before departure, and a little earlier on a working morning."] },
      { h: "Going further", p: ["For Qassim, Makkah and Madinah the usual way is around Riyadh, and the east is reached from there too. We choose the ring road by the hour of the day."] },
    ],
    to: ["riyadh", "ruh", "alahsa", "dammam", "qassim", "makkah", "madinah", "manama"],
    faqs: [{ q: "Can you collect from a farm or a site outside the city?", a: "Yes. Send a map pin and a phone number of someone there. The address has to be reachable on a normal road." }],
  },
  {
    slug: "kaec", placeId: "kaec", name: "KAEC", title: "Private taxi from KAEC (King Abdullah Economic City)",
    description: "Private car with driver from King Abdullah Economic City near Rabigh to Jeddah and its airport, Makkah, Madinah, Yanbu and Taif. Door to door.",
    intro: "King Abdullah Economic City is a city of homes, offices, factories and beaches on the Red Sea, between Jeddah and Yanbu. We take you from your door there to the next city.",
    sections: [
      { h: "Name the exact place", p: ["Bay La Sun, the port and the industrial valley are far apart. Send the building or gate and a phone number, and tell us if the driver needs a permit to enter."] },
      { h: "To the airport", p: ["Jeddah Airport is on the near side of Jeddah, so the drive is shorter than to the city centre. Add your flight number to the request."] },
    ],
    to: ["jeddah", "jed", "makkah", "madinah", "yanbu", "taif"],
    faqs: [{ q: "Do you drive between places inside KAEC?", a: "No. We only take you to another city or country." }],
  },
  {
    slug: "yanbu", placeId: "yanbu", name: "Yanbu", title: "Private taxi from Yanbu to Jeddah and Madinah",
    description: "Private car from Yanbu Al Bahr or the industrial city to Jeddah Airport, Madinah, AlUla and Makkah. For project staff, divers and families.",
    intro: "Refineries on one side, coral reefs on the other, and two larger cities within half a day: Madinah inland, and Jeddah down the coast.",
    sections: [
      { h: "Choose your airport", p: ["Yanbu has its own airport with domestic flights. For long-haul flights most people go to Jeddah, about four hours away, or Madinah, about three."] },
      { h: "After diving", p: ["If you have been diving, check the no-fly time with your instructor before you fix the departure. A drive to Jeddah stays near sea level, while the road to Madinah climbs."] },
    ],
    to: ["madinah", "med", "jeddah", "jed", "alula", "makkah"],
    faqs: [{ q: "Can you collect from a company gate?", a: "Yes. Send the gate number. The driver waits outside unless your company arranges a pass." }],
  },
  {
    slug: "alula", placeId: "alula", name: "AlUla", title: "Private taxi to and from AlUla",
    description: "Private car between AlUla and Madinah, Tabuk, Hail, Yanbu or Jeddah. Arrive in time for your Hegra slot and leave with your own driver.",
    intro: "Flights to AlUla are few and fill up quickly. By road you can come in from Madinah and go out by Tabuk or Hail without driving the same way twice.",
    sections: [
      { h: "What we do here", p: ["We bring you to your hotel or to the visitor meeting point, and collect you when you leave. Transport between the sites is run by the tour operators in AlUla."] },
      { h: "Arrive before dark", p: ["The roads in are long, unlit and crossed by camels. A daytime arrival is safer, and the last hour between the cliffs is worth seeing."] },
    ],
    to: ["madinah", "med", "yanbu", "hail", "tabuk", "jeddah"],
    faqs: [{ q: "Can the driver stay with us in AlUla?", a: "For an overnight return trip, yes: the driver rests there and takes you back. The car is not for driving around during the stay." }],
  },
  {
    slug: "qassim", placeId: "qassim", name: "Qassim", title: "Private taxi from Qassim (Buraydah, Unaizah)",
    description: "Private car from Buraydah, Unaizah and Ar Rass to Riyadh, Madinah, Hail, Makkah and Kuwait. Door to door for families and business.",
    intro: "Almost exactly in the middle of the country. From Buraydah it is four hours to Riyadh, about five to Madinah and three to Hail.",
    sections: [
      { h: "Name the town", p: ["Buraydah, Unaizah, Ar Rass and Al Bukayriyah are all part of Qassim. Choose Qassim and add the town and street in the address."] },
      { h: "Pilgrims from Qassim", p: ["Most families visit Madinah first and go on to Makkah from there. Tell us the order you want and the nights in each city, and we price the whole loop."] },
    ],
    to: ["riyadh", "ruh", "hail", "madinah", "makkah", "kuwait", "dammam"],
    faqs: [{ q: "Do you collect from Qassim Airport?", a: "Yes, for a trip to another city. Write the airport and your flight number in the notes." }],
  },
  {
    slug: "najran", placeId: "najran", name: "Najran", title: "Private taxi from Najran to Abha, Jazan and Riyadh",
    description: "Private car from Najran to Abha, Khamis Mushait, Jazan, Jeddah and Riyadh. Daylight departures and experienced drivers for the south.",
    intro: "Mud-brick towers, palm gardens and long roads. Najran is far from everything, so a private car is often the only direct way to the next city.",
    sections: [
      { h: "West to Abha", p: ["The most requested trip, a little over three hours. The road rises from the desert edge to the highlands, and the temperature falls with every kilometre."] },
      { h: "North to Riyadh", p: ["About 950 km through the edge of the Empty Quarter, with long gaps between services. We plan it with a stop in Wadi Ad Dawasir, and ask how the driving is shared."] },
    ],
    to: ["abha", "jazan", "taif", "jeddah", "riyadh"],
    faqs: [{ q: "Do you cross into Yemen?", a: "No. We cover Saudi Arabia, Bahrain, the UAE, Qatar, Kuwait and Jordan only." }],
  },
  {
    slug: "jazan", placeId: "jazan", name: "Jazan", title: "Private taxi from Jazan to Abha and Jeddah",
    description: "Private car from Jazan to Abha, Khamis Mushait, Najran and Jeddah. Timed around the Farasan ferry and the midday heat.",
    intro: "Tropical coast, mango farms, and mountains an hour inland. Abha is close on the map and almost another season when you arrive.",
    sections: [
      { h: "After the ferry", p: ["Coming back from Farasan, give us the sailing time. Boats are sometimes late or cancelled in wind, so we agree in advance how long the driver waits."] },
      { h: "Up to Abha", p: ["The climb is steep and best in the morning. In the rainy season valleys can flood quickly, and the driver may choose a longer but safer road."] },
    ],
    to: ["abha", "najran", "jeddah", "makkah", "taif"],
    faqs: [{ q: "Can you take us to Fayfa?", a: "Only as a stop on the way to another city. A day visit from Jazan is a local trip." }],
  },
  {
    slug: "bahrain", placeId: "manama", name: "Bahrain", title: "Private taxi from Bahrain to Saudi Arabia and the Gulf",
    description: "Private car from Manama or Bahrain Airport to Al Khobar, Dammam, Riyadh, Makkah, Doha and Kuwait over the King Fahd Causeway.",
    intro: "Every road out of Bahrain begins on the causeway. Because of that, the time you leave matters as much as where you are going.",
    sections: [
      { h: "Starting on the Bahraini side", p: ["A trip that begins in Bahrain usually needs a Bahrain-licensed car, or a Saudi one that is on a return booking. We sort that out before we quote, so you only see cars that can really take you."] },
      { h: "From the airport", p: ["Allow an hour for immigration and bags. The airport is in Muharraq, about 40 minutes from the causeway entrance in normal traffic."] },
    ],
    to: ["khobar", "dammam", "alahsa", "riyadh", "doha", "kuwait", "dubai", "makkah"],
    faqs: [{ q: "Do you do trips inside Bahrain?", a: "No. We only arrange trips from Bahrain to another country." }],
  },
  {
    slug: "dubai", placeId: "dubai", name: "Dubai", title: "Private taxi from Dubai to Saudi Arabia and Qatar",
    description: "Private car from Dubai or DXB to Riyadh, Dammam, Jeddah, Makkah and Doha through Al Ghuwaifat. For families, relocations and Umrah.",
    intro: "Riyadh is one long day away, and Jeddah or Makkah two. We are open about when a flight is better, and about when it is not.",
    sections: [
      { h: "Leaving Dubai", p: ["A 5 a.m. departure clears Abu Dhabi before the morning traffic and reaches the border around ten. Leaving at nine means arriving in Riyadh near midnight."] },
      { h: "Moving to the Kingdom", p: ["People relocating like to travel with their valuables, instruments and pets rather than ship them. Pets need their own import papers. Ask about them early."] },
    ],
    to: ["riyadh", "dammam", "alahsa", "doha", "manama", "jeddah", "makkah"],
    faqs: [{ q: "Can you take me from Dubai to Oman?", a: "No. Oman is outside our coverage." }],
  },
  {
    slug: "abu-dhabi", placeId: "abudhabi", name: "Abu Dhabi", title: "Private taxi from Abu Dhabi to Saudi Arabia and Qatar",
    description: "Private car from Abu Dhabi, Al Ain or Ruwais to Riyadh, Dammam, Al Ahsa and Doha through the Al Ghuwaifat border.",
    intro: "The UAE capital is the better starting point for a drive to Saudi Arabia: it is about 90 minutes closer to the border than Dubai.",
    sections: [
      { h: "Ruwais and Al Dhafra", p: ["If you work in the western region, you are already on the border road. We can collect you there rather than in the city, and the price reflects the shorter trip."] },
      { h: "Airport pickups", p: ["We meet arrivals at Abu Dhabi Airport for trips to Saudi Arabia or Qatar. Give the flight number, and keep your visa for the next country at hand."] },
    ],
    to: ["riyadh", "alahsa", "dammam", "doha", "manama", "makkah"],
    faqs: [{ q: "Is Abu Dhabi to Riyadh possible in one day?", a: "Yes: nine to ten hours plus the border. We plan the driver's rest or a second driver." }],
  },
  {
    slug: "doha", placeId: "doha", name: "Doha", title: "Private taxi from Doha to Saudi Arabia, Bahrain and the UAE",
    description: "Private car from Doha or Hamad Airport to Al Ahsa, Dammam, Riyadh, Bahrain, Dubai and Makkah through Abu Samra and Salwa.",
    intro: "Qatar has one land border, so the first ninety minutes are always the same: south-west to Abu Samra. After Salwa the whole Gulf is open to you.",
    sections: [
      { h: "Nearest Saudi cities", p: ["Al Ahsa is about 270 km from Doha and Dammam about 340. Riyadh takes a day. All three are popular for long weekends and for cheaper flights."] },
      { h: "Leaving and returning", p: ["Check your own re-entry rules for Qatar before you go. If you are coming back within a few days, a return booking usually makes the car easier to arrange."] },
    ],
    to: ["alahsa", "dammam", "riyadh", "manama", "abudhabi", "dubai", "makkah"],
    faqs: [{ q: "Can the car collect me at Hamad International Airport?", a: "Yes, for a trip out of Qatar, when the vehicle's permission covers it. Include your flight number." }],
  },
  {
    slug: "kuwait", placeId: "kuwait", name: "Kuwait", title: "Private taxi from Kuwait to Saudi Arabia and Bahrain",
    description: "Private car from Kuwait City, Salmiya, Fahaheel or the airport to Dammam, Riyadh, Bahrain, Madinah and Makkah. Family vehicles for Umrah.",
    intro: "Two crossings, two very different journeys: down the coast to Dammam and Bahrain, or west towards Qassim and the holy cities.",
    sections: [
      { h: "Which side of Kuwait", p: ["From Fahaheel and Ahmadi the coastal crossing at Nuwaiseeb is close. From Jahra, Al Salmi in the west is the natural one. Your address decides, together with the queue on the day."] },
      { h: "Umrah season", p: ["Vans and minibuses are booked first in Ramadan and the school holidays. Three weeks' notice is realistic for those dates."] },
    ],
    to: ["dammam", "jubail", "riyadh", "manama", "madinah", "makkah", "qassim"],
    faqs: [{ q: "Do you go to Iraq?", a: "No. Our coverage is Saudi Arabia, Bahrain, the UAE, Qatar, Kuwait and Jordan." }],
  },
  {
    slug: "amman", placeId: "amman", name: "Amman", title: "Private taxi from Amman to Saudi Arabia",
    description: "Private car from Amman or Queen Alia Airport to Tabuk, Madinah, Makkah, Jeddah and Riyadh. For Umrah, family visits and moving home.",
    intro: "South on the Desert Highway for the holy cities, or east through Azraq for Riyadh and the Gulf. Which one you take depends on where in the Kingdom you are going.",
    sections: [
      { h: "For Umrah", p: ["Madinah is the first stop for most pilgrims, usually with a night in Tabuk. Ihram comes later, at Dhul Hulaifah, on the way to Makkah."] },
      { h: "Visa first", p: ["Have your Saudi visa or residency valid and printed before you leave. We cannot help with a refusal at the crossing, and the trip counts as carried out up to that point."] },
    ],
    to: ["tabuk", "alula", "madinah", "makkah", "jeddah", "hail", "riyadh"],
    faqs: [{ q: "Can you take us from Amman to Petra?", a: "No, not as a trip on its own. Petra can be a stop on the way to Saudi Arabia." }],
  },
];
