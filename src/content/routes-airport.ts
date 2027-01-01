import type { Locale } from "./places";
import type { RoutePage } from "./routes";

/** Fifth part of the route list, joined in routes.ts: trips that begin at one airport and end at another. */
export const airportRoutes: RoutePage[] = [
  {
    slug: "riyadh-airport-to-taif-airport", from: "ruh", to: "tif", short: "Riyadh Airport ⇄ Taif Airport",
    title: "Riyadh Airport to Taif Airport taxi (RUH to TIF)", h1: "Riyadh Airport to Taif Airport by private car",
    description: "Private car from Riyadh Airport (RUH) to Taif Airport (TIF) or back. About 780 km and 8 to 9 hours: how much time to leave between flights, stops and luggage.",
    intro: "For when the flight to Taif is full, cancelled or hours away. The car goes from one terminal to the other, without entering Riyadh or Taif.",
    hours: "8 to 9 h",
    sections: [
      { h: "How much time between the two flights", p: ["Leave at least 15 hours between landing in Riyadh and taking off from Taif. That covers bags, nine hours of driving, three short stops and three hours at the airport. With less, look for a later flight or a flight from Jeddah."] },
      { h: "Where you arrive", p: ["Taif Airport lies east of the city, on the side you come from. You save the mountain roads and the city traffic. If somebody is collecting you, agree to meet at the arrivals door."] },
      { h: "Driving through the night", p: ["Many of these trips begin after an evening landing. Tell us, so that we plan the driver's rest. The road has long gaps between good rest stops, so eat and buy water before you leave Riyadh."] },
      { h: "From Taif Airport to Riyadh Airport", p: ["The same rule works the other way. For an international flight from Riyadh, be at the terminal three hours before, and check on your boarding pass which terminal it is."] },
    ],
    vehicle: { id: "suv", why: "Nine hours with flight luggage is much easier in a large SUV. Two people with light bags can take a sedan." },
    faqs: [
      { q: "Is it better to wait for the next flight to Taif?", a: "If a seat is free within about ten hours, usually yes. The car makes sense when flights are full, when you are a family, or when you have a lot of luggage." },
      { q: "Can you take us on to Makkah instead of Taif Airport?", a: "Yes. Choose Makkah as the destination. You pass the miqat near Taif on the way, and we plan the stop if you are going for Umrah." },
    ],
    related: ["riyadh-to-taif", "jeddah-airport-to-taif-airport", "riyadh-airport-to-jeddah-airport"],
  },
  {
    slug: "jeddah-airport-to-madinah-airport", from: "jed", to: "med", short: "Jeddah Airport ⇄ Madinah Airport",
    title: "Jeddah Airport to Madinah Airport taxi (JED to MED)", h1: "Jeddah Airport to Madinah Airport by private car",
    description: "Private car between Jeddah Airport (JED) and Madinah Airport (MED). About 410 km and 4 to 4½ hours, with the right terminal, the train option and time between flights.",
    intro: "Useful when you land at one airport and your next flight, your group or your rental car is at the other. We drive from terminal to terminal.",
    hours: "4 to 4½ h",
    sections: [
      { h: "How much time between the two flights", p: ["Leave at least 10 hours between landing and the next take-off. Passport control in Jeddah can take more than an hour when several large flights land together."] },
      { h: "The right terminal in Jeddah", p: ["Terminal 1, the North Terminal and the Hajj Terminal are a drive apart. Send both flight numbers, and the driver goes to the right building. Madinah Airport is small, and everything is close together."] },
      { h: "Why not the train", p: ["The Haramain train runs from Jeddah Airport to Madinah station, and it is fast. But the station is not at Madinah Airport, so you still need a taxi with all your bags. For one person that is fine. For a family, one car is simpler."] },
      { h: "From Madinah Airport to Jeddah Airport", p: ["Pilgrims who finish in Madinah and fly home from Jeddah use this direction most. Plan the pickup from the flight time: four and a half hours of road, a short stop, and three hours at the terminal."] },
    ],
    vehicle: { id: "van", why: "Most people on this road are pilgrims with many bags and Zamzam. A van takes seven people and their luggage." },
    faqs: [
      { q: "Do we need ihram on this road?", a: "Not if you are going to Madinah and not for Umrah yet. You enter ihram later, when you leave Madinah for Makkah. Ask a scholar if your plan is different." },
      { q: "Can we go to our hotel in Madinah instead?", a: "Yes, and most people do. Choose Madinah as the destination and give the name of the hotel." },
    ],
    related: ["jeddah-airport-to-madinah", "madinah-airport-to-alula-airport", "jeddah-airport-to-taif-airport"],
  },
  {
    slug: "riyadh-airport-to-jeddah-airport", from: "ruh", to: "jed", short: "Riyadh Airport ⇄ Jeddah Airport",
    title: "Riyadh Airport to Jeddah Airport taxi (RUH to JED)", h1: "Riyadh Airport to Jeddah Airport by private car",
    description: "Private car between Riyadh Airport (RUH) and Jeddah Airport (JED). About 960 km and 10 to 11 hours. When it makes sense, when to fly, and how to plan the connection.",
    intro: "There are many flights a day between these two airports, and one of them is usually the better choice. The car is for the days when it is not: no seats, a cancelled flight, or more luggage than an airline will take.",
    hours: "10 to 11 h",
    sections: [
      { h: "How much time between the two flights", p: ["Leave at least 17 hours between landing and the next take-off. If your long-haul flight leaves the same day, a flight or a night in between is safer than the road."] },
      { h: "When the car wins", p: ["Six people with two bags each, medical equipment, or goods for a fair: one vehicle carries it all for one price. Flights are also full before holidays, while the road is open."] },
      { h: "The road and Makkah", p: ["The motorway passes Taif and then the area of Makkah. Only Muslims may enter Makkah, and there is a marked road around it for everybody else. Tell us if it applies to you, so the driver takes that road from the start."] },
      { h: "Arriving in Jeddah", p: ["Terminal 1, the North Terminal and the Hajj Terminal are far apart. We need the flight number of your departure, because the wrong terminal can cost you half an hour."] },
    ],
    vehicle: { id: "suv", why: "For eleven hours you want space to stretch. Larger groups with cargo should look at the van or minibus." },
    faqs: [
      { q: "Can we split the drive?", a: "Yes. Taif is a good place for a night, about eight to nine hours from Riyadh. Choose your own hotel, and we include the overnight stop in the price." },
      { q: "My flight was cancelled. Can I get a car today?", a: "Send the request at once with your number. We answer whether a car is free; on very short notice we cannot promise one." },
    ],
    related: ["riyadh-to-jeddah", "riyadh-airport-to-taif-airport", "riyadh-airport-to-madinah-airport"],
  },
  {
    slug: "riyadh-airport-to-dammam-airport", from: "ruh", to: "dmm", short: "Riyadh Airport ⇄ Dammam Airport",
    title: "Riyadh Airport to Dammam Airport taxi (RUH to DMM)", h1: "Riyadh Airport to Dammam Airport by private car",
    description: "Private car between Riyadh Airport (RUH) and Dammam King Fahd Airport (DMM). About 400 km and 4 to 4½ hours on the motorway, for missed connections and work crews.",
    intro: "Both airports lie outside their cities, close to the motorway, which makes this one of the simplest airport-to-airport drives in the country.",
    hours: "4 to 4½ h",
    sections: [
      { h: "How much time between the two flights", p: ["Leave at least 10 hours between landing and the next take-off. With hand luggage only and a domestic flight, eight can work, but there is little left if the first flight is late."] },
      { h: "Missed the last flight to Dammam", p: ["If you land in Riyadh late in the evening and are expected in the Eastern Province in the morning, a car brings you there in the night. Say so in the request, and we plan a rested driver."] },
      { h: "Crews and teams", p: ["People landing in Riyadh on different flights can travel on together from one meeting point. Send the list of flights. If the work is in Jubail or Al Khobar, choose that city as the destination and skip the airport."] },
      { h: "What about the train", p: ["The train between Riyadh and Dammam is good, but it leaves from stations in the cities. With a taxi at both ends and luggage, it seldom saves time for an airport connection."] },
    ],
    vehicle: { id: "sedan", why: "A good motorway and four hours: a sedan is enough for up to three people with a bag each." },
    faqs: [
      { q: "Do we drive through Riyadh?", a: "No. The airport is north-east of the city and has its own links to the main roads." },
      { q: "Can we go on to Bahrain?", a: "Yes. Choose Bahrain or Bahrain Airport as the destination. Everybody needs entry permission for Bahrain, and the causeway needs extra time." },
    ],
    related: ["riyadh-to-dammam", "riyadh-airport-to-bahrain-airport", "dammam-airport-to-bahrain-airport"],
  },
  {
    slug: "jeddah-airport-to-taif-airport", from: "jed", to: "tif", short: "Jeddah Airport ⇄ Taif Airport",
    title: "Jeddah Airport to Taif Airport taxi (JED to TIF)", h1: "Jeddah Airport to Taif Airport by private car",
    description: "Private car between Jeddah Airport (JED) and Taif Airport (TIF). About 180 km and 2 to 2½ hours. Mountain road or valley road, Umrah, and time between flights.",
    intro: "The closest pair of large airports in the west. Travellers use it when the cheaper or only free seat leaves from the other one.",
    hours: "2 to 2½ h",
    sections: [
      { h: "How much time between the two flights", p: ["Leave at least 7 hours between landing and the next take-off. The drive is short, but passport control in Jeddah, Friday traffic near Makkah and check-in take their share."] },
      { h: "Two ways up the mountain", p: ["Al Hada is the short road with tight bends and a great view. As Sayl al-Kabir is longer and gentler, and better for children and anyone who gets car sick. Write in the notes which one you want."] },
      { h: "If you are not Muslim", p: ["The direct road passes the area of Makkah, which only Muslims may enter. There is a marked road around it. Tell us in advance, so that the driver takes it without a detour."] },
      { h: "From Taif Airport to Jeddah Airport", p: ["Going down, leave more time on Thursday evenings and at the end of holidays, when the road back to the coast fills. Send the flight number so that we know the terminal in Jeddah."] },
    ],
    vehicle: { id: "sedan", why: "Short enough for a sedan with up to three people. Take a van if you are a family with large bags." },
    faqs: [
      { q: "We want Umrah between the two flights. Is there time?", a: "Plan a full day at least, and better a night in Makkah. Then book two trips: airport to Makkah, and Makkah to the other airport." },
      { q: "Which airport is closer to Makkah?", a: "They are similar, at roughly 90 to 110 km. Compare the flights first." },
    ],
    related: ["jeddah-to-taif", "riyadh-airport-to-taif-airport", "jeddah-airport-to-madinah-airport"],
  },
  {
    slug: "riyadh-airport-to-madinah-airport", from: "ruh", to: "med", short: "Riyadh Airport ⇄ Madinah Airport",
    title: "Riyadh Airport to Madinah Airport taxi (RUH to MED)", h1: "Riyadh Airport to Madinah Airport by private car",
    description: "Private car between Riyadh Airport (RUH) and Madinah Airport (MED). About 850 km and 8 to 9 hours through Qassim. Time between flights, rest stops and families.",
    intro: "For groups whose flight to Madinah is full, and for people who must be at Madinah Airport to meet others. The road runs through Qassim, and both airports lie on the right side of their city for it.",
    hours: "8 to 9 h",
    sections: [
      { h: "How much time between the two flights", p: ["Leave at least 15 hours between landing and the next take-off. If you only need to reach Madinah and not a flight, you can leave as soon as you have your bags."] },
      { h: "A good place to stop", p: ["Qassim is a little under halfway, with proper restaurants, clean rest rooms and mosques by the road. On a night drive we plan the longer break there."] },
      { h: "Meeting a group in Madinah", p: ["If your family lands in Madinah on another flight, send us both flight numbers. We aim to have you there before they come out, and can take everybody on to Makkah or AlUla the next day."] },
      { h: "From Madinah Airport to Riyadh Airport", p: ["Start in the morning and you drive in daylight all the way. For an international flight, check the terminal in Riyadh on the day, because airlines move."] },
    ],
    vehicle: { id: "suv", why: "Eight to nine hours on the road. Choose the large SUV for comfort, or the van from six people." },
    faqs: [
      { q: "Can non-Muslims go to Madinah Airport?", a: "Yes. The airport is open to everybody, and the road there does not pass through the sacred centre of the city." },
      { q: "Can we stop in Qassim for the night?", a: "Yes. Write it in the notes. It makes two easy drives of about four and five hours." },
    ],
    related: ["riyadh-to-madinah", "riyadh-airport-to-qassim-airport", "madinah-airport-to-alula-airport"],
  },
  {
    slug: "madinah-airport-to-alula-airport", from: "med", to: "ulh", short: "Madinah Airport ⇄ AlUla Airport",
    title: "Madinah Airport to AlUla Airport taxi (MED to ULH)", h1: "Madinah Airport to AlUla Airport by private car",
    description: "Private car between Madinah Airport (MED) and AlUla Airport (ULH). About 330 km and 3½ to 4½ hours. For visitors who fly into one and out of the other.",
    intro: "AlUla has few flights, and Madinah has many. Flying into one airport and out of the other often gives the best plan for Hegra.",
    hours: "3½ to 4½ h",
    sections: [
      { h: "How much time between the two flights", p: ["Leave at least 10 hours between landing and the next take-off. AlUla may have only a few departures a day, so a missed flight can cost you a night."] },
      { h: "Going to a hotel, not the airport", p: ["Most guests want their hotel or resort in AlUla. Choose AlUla as the destination and give its name and gate. The airport is about 30 km from the old town."] },
      { h: "Your rental car is at the other airport", p: ["Some visitors land in Madinah and have a car booked in AlUla. Tell us the closing time of the rental desk, and we work back from it."] },
      { h: "Daylight", p: ["The road is good but quiet, with few services and sometimes camels near it. We prefer to drive it by day. In winter, land before noon to arrive in the light."] },
    ],
    vehicle: { id: "suv", why: "Comfortable on a quiet desert road, with room for walking boots, cameras and winter jackets." },
    faqs: [
      { q: "Can we see Khaybar on the way?", a: "Khaybar lies on this road. Ask for a stop in the notes, and check that the sites are open on your day." },
      { q: "Do you drive us to Hegra from the airport?", a: "We take you to AlUla from another city. Hegra is visited on official tours, which start in AlUla and are booked separately." },
    ],
    related: ["madinah-to-alula", "jeddah-airport-to-madinah-airport", "riyadh-airport-to-madinah-airport"],
  },
  {
    slug: "riyadh-airport-to-qassim-airport", from: "ruh", to: "elq", short: "Riyadh Airport ⇄ Qassim Airport",
    title: "Riyadh Airport to Qassim Airport taxi (RUH to ELQ)", h1: "Riyadh Airport to Qassim Airport by private car",
    description: "Private car between Riyadh Airport (RUH) and Qassim Airport (ELQ) near Buraydah. About 350 km and 3½ to 4 hours, for full flights, business trips and families.",
    intro: "Riyadh Airport is on the northern side of the city, and the road to Qassim leaves from there. You are on the motorway minutes after the terminal.",
    hours: "3½ to 4 h",
    sections: [
      { h: "How much time between the two flights", p: ["Leave at least 9 hours between landing and the next take-off. Qassim is a smaller airport and check-in is quick, but international flights from there still close early."] },
      { h: "Often faster than waiting", p: ["If the next flight to Qassim is four or more hours away, a car that is already booked brings you there in about the same time, and straight to your family or office if you prefer."] },
      { h: "Meeting somebody at Qassim Airport", p: ["The airport lies west of Buraydah. Give us the landing time of the person you are meeting. The building is small, so you find each other quickly at arrivals."] },
      { h: "From Qassim Airport to Riyadh Airport", p: ["Common for long-haul flights that only leave from Riyadh. We plan to reach the terminal three hours before. On Saturday evenings the road towards Riyadh is busy, so we leave earlier."] },
    ],
    vehicle: { id: "sedan", why: "Under four hours on a good motorway. A sedan does it well for one to three people." },
    faqs: [
      { q: "Can you take us to Unaizah or Buraydah?", a: "Yes, when you come from Riyadh or its airport. Choose Qassim as the destination and give the address." },
      { q: "Is there a train?", a: "Yes, the northern line stops in Qassim. It leaves from a station in Riyadh and not from the terminals, so count the ride between them and the timetable." },
    ],
    related: ["riyadh-to-qassim", "riyadh-airport-to-madinah-airport", "riyadh-airport-to-dammam-airport"],
  },
  {
    slug: "dammam-airport-to-bahrain-airport", from: "dmm", to: "bah", short: "Dammam Airport ⇄ Bahrain Airport",
    title: "Dammam Airport to Bahrain Airport taxi (DMM to BAH)", h1: "Dammam Airport to Bahrain Airport by private car",
    description: "Private car between Dammam Airport (DMM) and Bahrain Airport (BAH) over the King Fahd Causeway. Visas, time at the border and hours to leave between two flights.",
    intro: "Two airports in two countries, a short drive apart. People change between them when one has the better fare, or when flights on one side are suspended.",
    hours: "1 to 1½ h + border", crossing: "King Fahd Causeway", corridor: "saudi-bahrain",
    sections: [
      { h: "How much time between the two flights", p: ["Leave at least 8 hours between landing and the next take-off, and more on Thursday and Saturday evenings. The driving is the small part. The causeway can take half an hour or three hours."] },
      { h: "You need to enter both countries", p: ["This is not a transfer inside an airport. You pass immigration where you land, then at the causeway, and again at the second airport. Everybody needs permission to enter Saudi Arabia and Bahrain. Check this before you buy the tickets."] },
      { h: "Your bags", p: ["Two separate tickets mean that your bags are not sent on. Collect them, take them through customs at the border, and check them in again. Keep medicines in their boxes with the prescription."] },
      { h: "From Bahrain Airport to Dammam Airport", p: ["Bahrain Airport is in Muharraq, on the far side of Manama from the causeway. Allow for city traffic in the late afternoon before you even reach the bridge."] },
    ],
    vehicle: { id: "sedan", why: "Short enough for a sedan with two or three people. With more than three large bags, take the SUV or van." },
    faqs: [
      { q: "Will the airline wait if the causeway is slow?", a: "No, not when the flights are on separate tickets. Choose a flight you can change, and leave generous time." },
      { q: "Who takes care of the car's papers at the border?", a: "The driver. You show your own passport or GCC ID, and your visa if you need one." },
    ],
    related: ["dammam-to-bahrain", "riyadh-airport-to-bahrain-airport", "riyadh-airport-to-dammam-airport"],
  },
  {
    slug: "riyadh-airport-to-bahrain-airport", from: "ruh", to: "bah", short: "Riyadh Airport ⇄ Bahrain Airport",
    title: "Riyadh Airport to Bahrain Airport taxi (RUH to BAH)", h1: "Riyadh Airport to Bahrain Airport by private car",
    description: "Private car between Riyadh Airport (RUH) and Bahrain Airport (BAH). About 490 km, 4½ to 5½ hours and the causeway. Visas, border time and planning two flights.",
    intro: "People book this road when a flight to or from Bahrain is cancelled, or when the long-haul fare from the other airport is much lower. It works well, if you respect the border.",
    hours: "4½ to 5½ h + border", crossing: "King Fahd Causeway", corridor: "saudi-bahrain",
    sections: [
      { h: "How much time between the two flights", p: ["Leave at least 13 hours between landing and the next take-off. Add three more if you cross on a Thursday afternoon or evening towards Bahrain, or on a Saturday evening towards Saudi Arabia."] },
      { h: "Visas first", p: ["A transit area does not help you here, because you leave the airport and drive across a border. Check that everybody may enter Saudi Arabia and Bahrain, and that a single-entry visa is not used up by the crossing."] },
      { h: "If your flight was cancelled", p: ["Ask the airline first whether it moves you to a flight from the other airport, and get it in writing. Then send us the new flight number. We plan back from that departure."] },
      { h: "From Bahrain Airport to Riyadh Airport", p: ["The border comes in the first hour, and after it there are about four hours of motorway. Once you are across, the rest of the timing is easy to predict."] },
    ],
    vehicle: { id: "suv", why: "Half a day on the road with flight luggage. The large SUV keeps the bags out of the seats." },
    faqs: [
      { q: "Can the driver meet us inside the terminal?", a: "Ask for it in the notes. Some airports limit where drivers may wait, and we send you the exact meeting point." },
      { q: "Is a stop in Al Khobar possible?", a: "Yes. It is the last city before the causeway, and a good place for a meal before the border." },
    ],
    related: ["riyadh-to-bahrain", "dammam-airport-to-bahrain-airport", "riyadh-airport-to-dammam-airport"],
  },
];

/** Hours to leave between landing and the next take-off: 1 for bags and passport, the slow driving time, breaks, 2 at a border, 3 at the airport and some spare time. */
export const airportGap: Record<string, number> = {
  "riyadh-airport-to-taif-airport": 15, "jeddah-airport-to-madinah-airport": 10, "riyadh-airport-to-jeddah-airport": 17, "riyadh-airport-to-dammam-airport": 10, "jeddah-airport-to-taif-airport": 7,
  "riyadh-airport-to-madinah-airport": 15, "madinah-airport-to-alula-airport": 10, "riyadh-airport-to-qassim-airport": 9, "dammam-airport-to-bahrain-airport": 8, "riyadh-airport-to-bahrain-airport": 13,
};
export const airportLinkPath = "/airport-transfers/airport-to-airport/";
export const isAirportLink = (r: { slug: string }) => r.slug in airportGap;
export const airportLinkUi: Record<Locale, { boardH: string; gapH: string; gapText: string; gap: (n: number) => string; here: string; all: string; banner: string; otherH: string; otherText: string; other: string }> = {
  en: {
    boardH: "Airport to airport routes", gapH: "How much time to leave between two flights", gapText: "From landing at the first airport to take-off at the second. This counts bags and passport control, a slow drive with breaks, any border, and three hours at the second airport.",
    gap: (n) => `at least ${n} hours`, here: "From this airport to another airport", all: "All airport to airport transfers", banner: "Next flight from a different airport? We drive you from one airport to the other.",
    otherH: "Another pair of airports", otherText: "We drive between all Saudi passenger airports that lie in different cities, and to the airports of Bahrain, Doha, Kuwait, Dubai, Abu Dhabi and Amman.", other: "Choose your two airports",
  },
  ar: {
    boardH: "المسارات من مطار إلى مطار", gapH: "كم من الوقت تترك بين رحلتي الطيران", gapText: "من الهبوط في المطار الأول حتى الإقلاع من الثاني. يشمل ذلك الحقائب والجوازات وقيادة هادئة مع التوقف والحدود إن وجدت وثلاث ساعات في المطار الثاني.",
    gap: (n) => `${n} ${n > 10 ? "ساعة" : "ساعات"} على الأقل`, here: "من هذا المطار إلى مطار آخر", all: "كل رحلات المطار إلى المطار", banner: "رحلتك التالية من مطار آخر؟ نوصلك بالسيارة من مطار إلى مطار.",
    otherH: "مطاران آخران", otherText: "نوصل بين مطارات الركاب السعودية الواقعة في مدن مختلفة، وإلى مطارات البحرين والدوحة والكويت ودبي وأبوظبي وعمّان.", other: "اختر المطارين",
  },
};
