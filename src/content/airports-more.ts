import type { Airport } from "./airports";

/** The regional airports. Several have only a few flights a day, so the texts send people to the airline for the timetable. */
export const moreAirports: Airport[] = [
  {
    slug: "taif", region: "west", code: "TIF", placeId: "tif", city: "Taif", name: "Taif International Airport",
    title: "Taif Airport (TIF) to Makkah and Jeddah by private car",
    description: "Private car from Taif Airport to Makkah with an ihram stop, or to Jeddah, Al Baha, Bisha and Madinah. One price per vehicle, planned around your flight.",
    intro: "The mountain airport for Makkah. It lies east of Taif, about 110 km by road from the Holy Mosque, and can be an easier arrival than Jeddah when the season is busy.",
    sections: [
      { h: "Landing here for Umrah", p: ["Coming from Taif you pass a miqat on either road: Qarn al-Manazil at As Sayl al-Kabir, or Wadi Mahram on the Al Hada side. Tell us you are going for Umrah and we plan the stop, so you can enter ihram there."] },
      { h: "Two ways down to Makkah", p: ["The Al Hada road drops through tight mountain bends, while the As Sayl road is longer and gentler. If anyone in the car gets travel sick, ask for As Sayl in your notes."] },
    ],
    to: ["makkah", "jeddah", "albaha", "bisha", "madinah", "riyadh"],
    faqs: [
      { q: "Is Taif Airport closer to Makkah than Jeddah Airport?", a: "They are not far apart in distance. Compare the flight times and fares first, then ask us to price the drive from both." },
      { q: "Can you take us to a hotel in Taif?", a: "Not for the ride to the hotel alone, which is a local trip. We can show you Taif for a day and take you on to Makkah or Jeddah in the evening, or collect you in Taif later for a trip onwards." },
    ],
  },
  {
    slug: "abha", region: "south", code: "AHB", placeId: "ahb", city: "Abha", name: "Abha International Airport",
    title: "Abha Airport (AHB) to Jazan, Najran and Al Baha by car",
    description: "Private car from Abha Airport to Jazan, Najran, Al Baha, Bisha and Taif. Mountain roads driven in daylight where possible, one price per vehicle.",
    intro: "The main airport of the Asir mountains, between Abha and Khamis Mushait. Many travellers land here and continue by road to Jazan, Najran or Al Baha.",
    sections: [
      { h: "Down to Jazan", p: ["The road falls from the cool highlands to the Red Sea plain in about 200 km. It is steep and winding in places, so a morning arrival gives you the views and an easier drive."] },
      { h: "Fog and summer crowds", p: ["Fog is common on the heights in the cooler months and can slow both flights and roads. In the summer holidays the region fills with Saudi families, so book the car as soon as you have your flight."] },
    ],
    to: ["jazan", "najran", "albaha", "bisha", "wadi", "taif", "jeddah"],
    faqs: [
      { q: "Do you drive from the airport to Khamis Mushait or Abha?", a: "No. Both are close to the airport and count as local rides. Taxis and apps cover them." },
      { q: "Can we land in Abha and fly home from Jazan?", a: "Yes. Book the road trip to Jazan and tell us the departing flight, so the drive ends in good time for it." },
    ],
  },
  {
    slug: "tabuk", region: "north", code: "TUU", placeId: "tuu", city: "Tabuk", name: "Prince Sultan bin Abdulaziz International Airport",
    title: "Tabuk Airport (TUU) to NEOM, AlUla and Jordan by car",
    description: "Private car from Tabuk Airport to NEOM, AlUla, Al Wajh, Al Jouf and Amman in Jordan. For visitors, site teams and families, one price per vehicle.",
    intro: "The gateway to the north-west. From here roads lead to the NEOM coast, to AlUla in the south and to the Jordanian border at Halat Ammar.",
    sections: [
      { h: "On to the NEOM coast", p: ["It is about 180 km to the NEOM area. Much of it is a work site with controlled gates, so send the name of the camp or gate and the person expecting you."] },
      { h: "Crossing into Jordan", p: ["The road to Amman crosses at Halat Ammar. Everyone in the car needs a passport and permission to enter Jordan, and time at the border comes on top of the drive."] },
    ],
    to: ["neom", "alula", "wajh", "aljouf", "qurayyat", "amman", "madinah"],
    faqs: [
      { q: "Is it better to fly to Tabuk or to NEOM Bay?", a: "It depends on who you are visiting and which flights suit you. Tabuk is a public city airport with a wider choice of flights. We can collect you from either." },
      { q: "Can we visit Wadi Disah from the airport?", a: "It can be a stop on a longer trip that ends in another city. Mention it in the notes, because the valley itself needs a local off-road car." },
    ],
  },
  {
    slug: "qassim", region: "centre", code: "ELQ", placeId: "elq", city: "Qassim", name: "Prince Naif bin Abdulaziz International Airport",
    title: "Qassim Airport (ELQ) to Hail, Riyadh and Madinah by car",
    description: "Private car from Qassim Airport to Hail, Dawadmi, Riyadh, Madinah and Kuwait. For families and businesses in Buraydah, Unaizah and beyond.",
    intro: "One airport for the whole Qassim region, west of Buraydah. It sits near the middle of the country, with good roads north to Hail and south to Riyadh.",
    sections: [
      { h: "A central place to land", p: ["Hail is about 290 km away and Riyadh about 350 km. If the flight you wanted to either city is full, landing in Qassim and driving is a realistic second plan."] },
      { h: "In the date season", p: ["Buraydah's date market draws buyers from across the Gulf in late summer. Cars with boot space go early in those weeks, so tell us how many boxes you expect to carry."] },
    ],
    to: ["hail", "dawadmi", "riyadh", "madinah", "rafha", "kuwait"],
    faqs: [
      { q: "Do you take passengers to Buraydah or Unaizah?", a: "No. Both are served by this airport and are local rides. Our trips start at the airport and end in another region or country." },
      { q: "Can a car bring us from Kuwait to Qassim Airport?", a: "Yes, through the Al Ruqi border. Leave generous time for the crossing if you have a flight to catch, and send us its number." },
    ],
  },
  {
    slug: "hail", region: "north", code: "HAS", placeId: "has", city: "Hail", name: "Hail International Airport",
    title: "Hail Airport (HAS) to AlUla, Qassim and Al Jouf by car",
    description: "Private car from Hail Airport to Qassim, AlUla, Madinah, Al Jouf, Rafha and Tabuk. Rock art stops on request, one price per vehicle.",
    intro: "Close to the city and simple to use. Hail is a natural crossroads in the north, with roads to AlUla, Al Jouf, Qassim and Madinah.",
    sections: [
      { h: "Rock art on the way north", p: ["Jubbah, part of a UNESCO World Heritage site, lies on the road towards Al Jouf. If that is your direction, ask us to add a stop there. Check the opening times before you travel."] },
      { h: "Long empty stretches", p: ["Fuel and food are far apart on the roads out of Hail. The driver plans the breaks, but bring water and tell us if you are travelling with small children."] },
    ],
    to: ["qassim", "aljouf", "madinah", "alula", "rafha", "riyadh", "tabuk"],
    faqs: [
      { q: "Can we go from Hail Airport to AlUla in one day?", a: "Yes, it is about 430 km. Land in the morning if you can, so that most of the drive is in daylight." },
      { q: "Do you offer a day tour inside Hail?", a: "No. We only run trips that end in another city. Sights near the road can be added as stops." },
    ],
  },
  {
    slug: "alula", region: "west", code: "ULH", placeId: "ulh", city: "AlUla", name: "AlUla International Airport",
    title: "AlUla Airport (ULH) to Madinah, Tabuk and Hail by car",
    description: "Private car from AlUla Airport to Madinah, Yanbu, Al Wajh, Tabuk and Hail. A simple way to continue your trip after Hegra and the old town.",
    intro: "A small airport about 30 km from the old town. Visitors often fly in, see Hegra, and then leave by road for Madinah, the coast or Tabuk.",
    sections: [
      { h: "Leaving AlUla by road", p: ["Seats out of AlUla sell quickly on winter weekends and during festivals. Madinah is about 330 km away and has far more flights, so a car there can rescue a tight plan."] },
      { h: "From the canyons to the sea", p: ["Al Wajh and the Red Sea resorts are roughly 240 to 260 km to the west. The road runs through mountains and has few services, so we prefer to drive it by day."] },
    ],
    to: ["madinah", "wajh", "redsea", "yanbu", "hail", "tabuk"],
    faqs: [
      { q: "Will you drive us around the sights in AlUla?", a: "No, those are local rides. Hegra is visited on official tours, which you book separately. We take you onwards to the next city." },
      { q: "Can you pick us up at a resort instead of the airport?", a: "Yes, for a trip to another city. Choose AlUla as the starting point and give the name of the resort and its gate." },
    ],
  },
  {
    slug: "yanbu", region: "west", code: "YNB", placeId: "ynb", city: "Yanbu", name: "Prince Abdulmohsen bin Abdulaziz International Airport",
    title: "Yanbu Airport (YNB) to Madinah, Jeddah and AlUla by car",
    description: "Private car from Yanbu Airport to Madinah, KAEC, Jeddah, the Red Sea resorts and AlUla. For divers, contractors and families, one price per car.",
    intro: "The airport for the port city, its industrial area and the dive sites. Madinah is the nearest large city, about 230 km inland.",
    sections: [
      { h: "For pilgrims", p: ["Yanbu can be a quiet way to reach Madinah. The road climbs from the coast through the hills and joins the main routes to the city before the last stretch."] },
      { h: "For divers and contractors", p: ["Tell us about dive bags, tool cases and anything that cannot be stacked. If you are being collected from the Royal Commission area, include the gate and a contact on site."] },
    ],
    to: ["madinah", "kaec", "redsea", "jeddah", "wajh", "alula", "makkah"],
    faqs: [
      { q: "Do you go to the industrial city from the airport?", a: "No, it is part of Yanbu and counts as a local ride. We can collect crews there when they leave for another city." },
      { q: "Can we enter ihram on the way from Yanbu to Makkah?", a: "The road south passes near Rabigh, close to the Juhfah miqat. Tell us in advance and we plan the stop." },
    ],
  },
  {
    slug: "al-ahsa", region: "centre", code: "HOF", placeId: "hof", city: "Al Ahsa", name: "Al-Ahsa International Airport",
    title: "Al Ahsa Airport (HOF) to Doha, Bahrain and Riyadh by car",
    description: "Private car from Al Ahsa Airport in Hofuf to Doha, Bahrain, Riyadh, Dammam and Jubail. Border-ready vehicles and one price for the whole car.",
    intro: "A modest airport on the edge of the great oasis. It is one of the best placed in the Kingdom for Qatar, and handy for Riyadh and the Gulf coast.",
    sections: [
      { h: "The road to Qatar", p: ["Doha is about 270 km away through the Salwa crossing. Check your entry permission for Qatar before you book, and allow for queues at weekends and school holidays."] },
      { h: "When Dammam suits you better", p: ["Dammam Airport has many more flights and is about 150 km away. We can meet you at one airport and bring you back to the other, as long as each trip ends in a different city."] },
    ],
    to: ["doha", "manama", "dammam", "jubail", "riyadh", "hafar"],
    faqs: [
      { q: "Can you drive us from the airport to Hofuf?", a: "No. Hofuf and Al Mubarraz are local rides. We serve the airport for trips to other cities and countries." },
      { q: "Is there a train from Al Ahsa?", a: "Yes, the Riyadh to Dammam line stops in Hofuf. For one or two people with light bags it may suit you better than a private car." },
    ],
  },
  {
    slug: "jazan", region: "south", code: "GIZ", placeId: "giz", city: "Jazan", name: "King Abdullah bin Abdulaziz Airport",
    title: "Jazan Airport (GIZ) to Abha, Najran and Jeddah by car",
    description: "Private car from Jazan Airport to Abha, Najran, Jeddah and Makkah. From the warm coast to the Asir highlands with one driver and one price.",
    intro: "The airport of the far south-west, on the warm coastal plain. Abha is about 200 km away and more than two thousand metres higher.",
    sections: [
      { h: "Up into the mountains", p: ["Bring a jacket even if you land in the heat. The road to Abha climbs steeply and the temperature drops along the way. Rain can close mountain roads at short notice, and we would then suggest another time or road."] },
      { h: "Coming back from the Farasan Islands", p: ["The ferry lands at Jazan port. If you want to leave for Abha or Jeddah on the same day, give us the sailing time and leave a margin, since sea conditions can delay it."] },
    ],
    to: ["abha", "najran", "sharurah", "jeddah", "makkah"],
    faqs: [
      { q: "Do you take people from the airport to the Farasan ferry?", a: "No, the port is in the same city. A local taxi is the right choice for that." },
      { q: "Do you drive to Yemen from Jazan?", a: "No. We do not cross into Yemen and do not take bookings to the border area." },
    ],
  },
  {
    slug: "najran", region: "south", code: "EAM", placeId: "eam", city: "Najran", name: "Najran Airport",
    title: "Najran Airport (EAM) to Abha, Sharurah and Jazan by car",
    description: "Private car from Najran Airport to Abha, Sharurah, Wadi Ad Dawasir, Bisha and Jazan. Long desert and mountain roads with one planned price.",
    intro: "An airport in the desert outside the city, serving the southern border region. The mountains of Asir begin to the west and the Empty Quarter to the east.",
    sections: [
      { h: "West to the mountains", p: ["Abha is about 260 km away. The land changes from dry valleys to high green slopes, and the second half has more bends than the first."] },
      { h: "East and north through the desert", p: ["The roads to Sharurah and Wadi Ad Dawasir are long and have few stations. We agree the breaks with you beforehand and avoid starting late at night."] },
    ],
    to: ["abha", "sharurah", "wadi", "bisha", "jazan", "riyadh"],
    faqs: [
      { q: "Can we see Al Ukhdud before we leave the region?", a: "One stop can be added when your trip ends in another city. Check that the site is open on your date first." },
      { q: "Do you accept pickups from villages around Najran?", a: "Yes, if the trip goes to another city. Send a map pin with your request, since addresses there can be hard to find." },
    ],
  },
  {
    slug: "al-jouf", region: "north", code: "AJF", placeId: "ajf", city: "Al Jouf", name: "Al Jouf Airport",
    title: "Al Jouf Airport (AJF), Sakaka to Arar and Hail by car",
    description: "Private car from Al Jouf Airport near Sakaka to Arar, Qurayyat, Hail, Turaif, Tabuk and Amman. One price per vehicle across the north.",
    intro: "The airport for Sakaka and Dumat Al Jandal, in olive country. It is the most central place to land for the towns of the far north.",
    sections: [
      { h: "Reaching the northern towns", p: ["Arar is about 170 km away, Qurayyat about 380 km and Turaif about 410 km. When their own airports have no flight on your day, this one is worth checking."] },
      { h: "Olive harvest and festival", p: ["Sakaka's olive season falls in the cooler months and brings visitors from other regions. If you are carrying tins of oil home by road, tell us, so the car has room for them."] },
    ],
    to: ["arar", "qurayyat", "hail", "turaif", "rafha", "tabuk", "amman"],
    faqs: [
      { q: "Is this the airport for Sakaka?", a: "Yes. Sakaka is the capital of the Al Jouf region, and airlines may show either name. A ride into Sakaka itself is local, so we do not offer it." },
      { q: "Can you take us to Jordan from here?", a: "Yes, by the Al Haditha crossing beyond Qurayyat. Amman is about 570 km away, plus the time at the border." },
    ],
  },
  {
    slug: "arar", region: "north", code: "RAE", placeId: "rae", city: "Arar", name: "Arar Airport",
    title: "Arar Airport (RAE) to Al Jouf, Turaif and Rafha by car",
    description: "Private car from Arar Airport to Sakaka in Al Jouf, Turaif, Rafha, Hail and Qurayyat. Useful when flights to the next town do not fit.",
    intro: "The airport of the Northern Borders capital. The long northern highway passes through Arar, linking Turaif on one side with Rafha on the other.",
    sections: [
      { h: "Along the northern highway", p: ["Turaif is about 250 km to the west and Rafha about 290 km to the east. Towns are few, and winter nights are cold with a chance of fog, so daytime travel is the better choice."] },
      { h: "Work visits and transfers", p: ["Teachers, health staff and government teams often move between the northern towns with a lot of luggage. Describe it in your request and we suggest a vehicle that takes it in one trip."] },
    ],
    to: ["aljouf", "turaif", "rafha", "qurayyat", "hail", "riyadh"],
    faqs: [
      { q: "Do you cross into Iraq at Arar?", a: "No. We do not drive to Iraq, and we do not run trips to the crossing. Our cross-border trips go to the Gulf states and Jordan." },
      { q: "What if there is no flight to Arar on my day?", a: "Look at Al Jouf Airport, about 170 km away. We can meet you there and drive you to Arar." },
    ],
  },
  {
    slug: "rafha", region: "north", code: "RAH", placeId: "rah", city: "Rafha", name: "Rafha Airport",
    title: "Rafha Airport (RAH) to Hafar Al Batin and Arar by car",
    description: "Private car from Rafha Airport to Hafar Al Batin, Arar, Hail, Qassim and Al Jouf. Long northern roads with planned breaks, one price per car.",
    intro: "A small airport roughly halfway between Arar and Hafar Al Batin. Each is about 290 km away, which makes Rafha a useful stepping stone.",
    sections: [
      { h: "On the old pilgrim road", p: ["Darb Zubaydah, the historic route from Kufa to Makkah, crosses the desert near Rafha. Its old pools are off the highway, so treat them as a separate visit with a local guide."] },
      { h: "South to Hail or Qassim", p: ["Hail is about 420 km away and Buraydah about 510 km. Both are a full half day on the road. We build in fuel and prayer stops and give you a realistic arrival time."] },
    ],
    to: ["hafar", "arar", "hail", "aljouf", "qassim", "riyadh"],
    faqs: [
      { q: "How often do flights go to Rafha?", a: "There are only a few, and the days change. Check with the airline before you book the car, then send us the flight number." },
      { q: "Can you pick up a passenger in Rafha for a hospital visit in another city?", a: "We can drive a passenger who is able to travel in a normal car. We are not an ambulance and carry no medical staff." },
    ],
  },
  {
    slug: "turaif", region: "north", code: "TUI", placeId: "tui", city: "Turaif", name: "Turaif Domestic Airport",
    title: "Turaif Airport (TUI) to Qurayyat, Arar and Al Jouf by car",
    description: "Private car from Turaif Airport to Qurayyat, Arar, Al Jouf, Tabuk and Amman. For mining and industry teams, families and winter travellers.",
    intro: "One of the most northerly airports in the Kingdom, in a town known for its cold winters. Qurayyat and Arar are the next towns along the highway.",
    sections: [
      { h: "Industry and mining teams", p: ["The Waad Al Shamal industrial city lies near Turaif. We collect teams there or at the airport when they travel to another city. Send the gate, a site contact and the number of people."] },
      { h: "Dress for the winter", p: ["Nights here can fall below freezing and fog can sit on the road until mid-morning. In winter we suggest starting later in the day, and we plan airport returns with extra time."] },
    ],
    to: ["qurayyat", "arar", "aljouf", "amman", "tabuk"],
    faqs: [
      { q: "Do you drive from the airport to Waad Al Shamal?", a: "No, that is a short local transfer that your company or a local taxi can cover. We take over for the journey to another city." },
      { q: "Which border do you use from Turaif to Jordan?", a: "Al Haditha, near Qurayyat. The drive to Amman is about 350 km, without the waiting time at the border." },
    ],
  },
  {
    slug: "qurayyat", region: "north", code: "URY", placeId: "ury", city: "Qurayyat", name: "Qurayyat Domestic Airport",
    title: "Qurayyat Airport (URY) to Amman, Turaif and Al Jouf by car",
    description: "Private car from Qurayyat Airport to Amman through Al Haditha, or to Turaif, Al Jouf, Tabuk and Hail. The closest Saudi airport to Amman by road.",
    intro: "The last Saudi city before Jordan on the northern road. Amman is only about 190 km away, closer than any other large city.",
    sections: [
      { h: "Flying in for Jordan", p: ["A domestic flight to Qurayyat and a car through Al Haditha can be an alternative to an international flight. Carry passports, check who needs a visa, and allow open-ended time for the border."] },
      { h: "Travelling south inside the Kingdom", p: ["Sakaka is about 380 km away and Tabuk about 520 km. Services are sparse once you leave town, so eat before you set off and keep water in the car."] },
    ],
    to: ["amman", "turaif", "aljouf", "tabuk", "hail"],
    faqs: [
      { q: "Can you wait for us on the Jordanian side?", a: "The same car normally takes you through, so nobody has to change vehicles. We confirm this in your quote before you accept it." },
      { q: "Can we be dropped at the Al Haditha border?", a: "No, it is close to Qurayyat and counts as a local ride. We drive the whole way to Amman." },
    ],
  },
  {
    slug: "hafar-al-batin", region: "centre", code: "AQI", placeId: "aqi", city: "Hafar Al Batin", name: "Al Qaisumah Airport",
    title: "Hafar Al Batin Airport (AQI) to Kuwait and Dammam by car",
    description: "Private car from Al Qaisumah Airport, Hafar Al Batin, to Kuwait, Rafha, Qassim, Jubail, Dammam and Riyadh. One price for the whole vehicle.",
    intro: "Airlines list it as Qaisumah, after the town beside it. It serves Hafar Al Batin, where the roads from Kuwait, Riyadh and the north meet.",
    sections: [
      { h: "The nearest Saudi airport to Al Ruqi", p: ["Kuwait City is about 250 km away through the Al Ruqi border. Thursday evenings and holidays bring heavy family traffic, so a midweek morning is usually calmer."] },
      { h: "Spring camping season", p: ["After good rain the desert around Hafar Al Batin fills with camps. We can collect you there for a trip to another city if the meeting point is on a paved road. Send a map pin."] },
    ],
    to: ["kuwait", "rafha", "qassim", "jubail", "dammam", "riyadh"],
    faqs: [
      { q: "Is Qaisumah the same as Hafar Al Batin Airport?", a: "Yes. The airport code is AQI. The city is about 23 km away, and rides there are local, so we do not offer them." },
      { q: "Can you collect us in Kuwait and bring us to this airport?", a: "Yes. Tell us the flight time and we plan the departure with a wide margin for the border." },
    ],
  },
  {
    slug: "al-wajh", region: "west", code: "EJH", placeId: "ejh", city: "Al Wajh", name: "Al Wajh Domestic Airport",
    title: "Al Wajh Airport (EJH) to AlUla, NEOM and Yanbu by car",
    description: "Private car from Al Wajh Airport to AlUla, the Red Sea resorts, NEOM, Yanbu and Tabuk. For the quiet north-west coast, one price per vehicle.",
    intro: "A small coastal airport between Yanbu and NEOM. The old port town has a historic quarter, and AlUla is a drive of about 240 km inland.",
    sections: [
      { h: "Combining the coast with AlUla", p: ["Two or three days by the sea and then the canyons of AlUla make a good loop. You can fly into one and out of the other, and we drive the part between them."] },
      { h: "The coast road", p: ["The highway follows the shore north towards NEOM and south towards Yanbu, with long gaps between towns. Roadworks for the new coastal projects can add time, and we allow for that."] },
    ],
    to: ["redsea", "alula", "neom", "yanbu", "tabuk", "madinah"],
    faqs: [
      { q: "Should I fly to Al Wajh or to Red Sea Airport?", a: "Ask your hotel which one it uses. The two are about 120 km apart by road, and we serve both for trips to other cities." },
      { q: "Are there daily flights to Al Wajh?", a: "The timetable is limited and changes with the season. Look it up with the airline first. Yanbu and Tabuk airports are the usual fallback." },
    ],
  },
  {
    slug: "red-sea", region: "west", code: "RSI", placeId: "rsi", city: "Red Sea", name: "Red Sea International Airport",
    title: "Red Sea Airport (RSI) to AlUla, Yanbu and Madinah by car",
    description: "Private car from Red Sea International Airport to Al Wajh, Yanbu, AlUla, Madinah and Jeddah. Continue your trip after a resort stay.",
    intro: "The airport built for the new Red Sea resorts. It opened to flights in 2023, and it puts AlUla, Yanbu and Madinah within a day's drive.",
    sections: [
      { h: "Your resort arranges the last part", p: ["Several hotels are on islands and collect guests by boat or in their own cars. We do not replace that transfer. We are for the day you leave the coast for another city."] },
      { h: "Beach and heritage in one trip", p: ["AlUla is about 260 km away and Madinah about 460 km. Many guests fly home from one of them instead of returning to the resort airport."] },
    ],
    to: ["wajh", "yanbu", "alula", "madinah", "jeddah"],
    faqs: [
      { q: "Can you collect us at the resort reception?", a: "Often only registered vehicles may enter. Ask the resort to allow our car, or agree a meeting point at the airport or main gate." },
      { q: "Is the Red Sea Airport the same as Al Wajh Airport?", a: "No. They are two airports on the same coast, about 120 km apart. Check the code on your ticket: RSI here, EJH for Al Wajh." },
    ],
  },
  {
    slug: "neom-bay", region: "north", code: "NUM", placeId: "num", city: "NEOM Bay", name: "NEOM Bay Airport",
    title: "NEOM Bay Airport (NUM) to Tabuk, Al Wajh and AlUla by car",
    description: "Private car from NEOM Bay Airport to Tabuk, Al Wajh, the Red Sea resorts, AlUla and Qurayyat. For project staff and visitors leaving by road.",
    intro: "The airport inside the NEOM project area on the far north-west coast. Most passengers work there or visit someone who does.",
    sections: [
      { h: "Access comes first", p: ["Entry to many parts of NEOM needs a permit. Your host has to approve the vehicle, or bring you to a gate where our driver can wait. Settle this before the travel day."] },
      { h: "Leaving through Tabuk", p: ["Tabuk is about 180 km away and has more flights. If your seat from NEOM Bay is cancelled or full, a car to Tabuk Airport is often the quickest way out."] },
    ],
    to: ["tabuk", "wajh", "redsea", "alula", "qurayyat", "jeddah"],
    faqs: [
      { q: "Can you drive me between NEOM camps?", a: "No, those are site journeys handled by the project's own transport. We drive from NEOM to other cities." },
      { q: "Can anyone fly to NEOM Bay?", a: "Flights and access rules there can change. Confirm with the airline and your host before you buy a ticket." },
    ],
  },
  {
    slug: "bisha", region: "south", code: "BHH", placeId: "bhh", city: "Bisha", name: "Bisha Airport",
    title: "Bisha Airport (BHH) to Al Baha, Abha and Taif by car",
    description: "Private car from Bisha Airport to Al Baha, Abha, Wadi Ad Dawasir, Taif and Najran. Links the Asir mountains and Najd at one price per vehicle.",
    intro: "Bisha lies in a broad valley of palms on the inland side of the Asir mountains. Al Baha is about 210 km away and Abha about 260 km.",
    sections: [
      { h: "Between the mountains and Najd", p: ["Go west and the road climbs to cool forests and terraces. Go east and it runs flat towards Wadi Ad Dawasir. Tell us your final address, because the better road is not always the shortest."] },
      { h: "Family visits in the holidays", p: ["Many people come home to Bisha for Eid and weddings, and flights fill early. Taif and Abha airports are alternatives, and we can drive you to Bisha from either."] },
    ],
    to: ["albaha", "abha", "wadi", "taif", "najran", "riyadh"],
    faqs: [
      { q: "Can we carry dates and boxes from Bisha?", a: "Yes, within the luggage space of the vehicle. Give us the number and size of the boxes and we suggest the right car." },
      { q: "Do you pick up from towns near Bisha?", a: "Yes, for trips to another city. Name the town and send a map pin, and the price covers the pickup there." },
    ],
  },
  {
    slug: "al-baha", region: "south", code: "ABT", placeId: "abt", city: "Al Baha", name: "King Saud bin Abdulaziz Airport",
    title: "Al Baha Airport (ABT) to Taif, Makkah and Abha by car",
    description: "Private car from Al Baha Airport in Al Aqiq to Taif, Makkah, Jeddah, Bisha and Abha. Mountain roads and miqat stops planned with you.",
    intro: "The airport is in Al Aqiq, on the plateau some 40 km from Al Baha city. It opens up the forests of the south and the mountain road between Taif and Abha.",
    sections: [
      { h: "Along the mountain road", p: ["Taif is about 220 km to the north and Abha about 330 km to the south. The scenery is the reason to go by car, though bends and fog make it slower than the map suggests."] },
      { h: "Going to Makkah for Umrah", p: ["Makkah is about 310 km away. By way of Taif, the miqat is on your road, so you can change into ihram there. Say so in the request and the stop is included in the plan."] },
    ],
    to: ["taif", "bisha", "makkah", "abha", "jeddah"],
    faqs: [
      { q: "Can we stop at Thee Ain village?", a: "It lies below the mountains on the coastal side, so it fits a trip to Jeddah better than one to Taif. Ask for it in the notes." },
      { q: "Do you go from the airport to Al Baha city or Baljurashi?", a: "No, those are short local rides. We take you to another city, or collect you from your hotel there for one." },
    ],
  },
  {
    slug: "dawadmi", region: "centre", code: "DWD", placeId: "dwd", city: "Dawadmi", name: "King Salman bin Abdulaziz Airport",
    title: "Dawadmi Airport (DWD) to Riyadh, Qassim and Taif by car",
    description: "Private car from Dawadmi Airport to Riyadh, Qassim, Hafar Al Batin, Taif and Madinah. For families and businesses west of the capital.",
    intro: "A small airport on the Najd plateau west of Riyadh. For many trips from Dawadmi the road is the main choice and the flight is the extra.",
    sections: [
      { h: "To Riyadh or Qassim", p: ["Riyadh is about 320 km away and Buraydah about 260 km. If you are connecting to an international flight in Riyadh, give us that flight number too, and we work out the departure from it."] },
      { h: "West towards the holy cities", p: ["Taif is about 570 km away and Madinah about 650 km. Both are long days. A night on the way can be priced if you prefer it."] },
    ],
    to: ["qassim", "riyadh", "hafar", "taif", "madinah"],
    faqs: [
      { q: "Are there many flights to Dawadmi?", a: "No, only a few. Check the airline's timetable for your date. Riyadh and Qassim airports are the alternatives, and we drive to Dawadmi from both." },
      { q: "Can you collect a family from a nearby village?", a: "Yes, when the trip goes on to another city. Add the village name and a map pin to the request." },
    ],
  },
  {
    slug: "wadi-ad-dawasir", region: "south", code: "WAE", placeId: "wae", city: "Wadi Ad Dawasir", name: "Wadi Al-Dawasir Domestic Airport",
    title: "Wadi Ad Dawasir Airport (WAE) to Bisha and Najran by car",
    description: "Private car from Wadi Ad Dawasir Airport to Bisha, Abha, Najran, Sharurah and Riyadh. Long desert roads with planned breaks and one price.",
    intro: "A farming valley on the western edge of the Empty Quarter. Its airport is the only one for hundreds of kilometres in several directions.",
    sections: [
      { h: "A junction in the south", p: ["Bisha is about 320 km away, Abha about 410 km and Najran about 420 km. Riyadh is about 620 km to the north-east. There is little between them, so we agree the stops before leaving."] },
      { h: "Qaryat al-Faw", p: ["This ancient caravan city became a UNESCO World Heritage site in 2024. It lies off the road towards Najran. If you hope to see it, first ask the Heritage Commission about access."] },
    ],
    to: ["bisha", "abha", "najran", "sharurah", "riyadh", "dawadmi"],
    faqs: [
      { q: "Do you drive these roads at night?", a: "We prefer not to. Camels and tired drivers are real risks on long desert roads, so we suggest a departure that keeps most of the trip in daylight." },
      { q: "Can farm or project teams book a minibus?", a: "Yes, for travel to another city. Give the number of people, their bags and any equipment, and we suggest a vehicle." },
    ],
  },
  {
    slug: "sharurah", region: "south", code: "SHW", placeId: "shw", city: "Sharurah", name: "Sharurah Domestic Airport",
    title: "Sharurah Airport (SHW) to Najran and Abha by private car",
    description: "Private car from Sharurah Airport to Najran, Wadi Ad Dawasir, Abha, Jazan and Riyadh. Desert roads planned with care, one price per vehicle.",
    intro: "A town within the sands of the Empty Quarter. Najran, about 340 km to the west, is the nearest city and the start of most onward trips.",
    sections: [
      { h: "The road to Najran", p: ["One long road crosses the desert, and wind can push sand onto it. We check conditions on the day and may ask you to move the start by a few hours."] },
      { h: "What to bring", p: ["Carry more water than you think you need, a charged phone and something to eat. Mobile coverage and shops are thin between towns, and the car stops only where it is safe."] },
    ],
    to: ["najran", "wadi", "abha", "jazan", "riyadh"],
    faqs: [
      { q: "Do you go to the Al Wadiah border?", a: "No. We do not drive to Yemen or to the crossing. Trips from Sharurah go to other Saudi cities." },
      { q: "Is it better to fly from Sharurah to Riyadh?", a: "Usually, yes. The road is over a thousand kilometres. A car makes sense for Najran, or when flights are full and several people travel together." },
    ],
  },
];
