import type { Locale } from "./places";
import type { RoutePage } from "./routes";

/** Sixth part of the route list, joined in routes.ts: people who take a flight inside the Kingdom and go on to another city by car. */
export const arrivalRoutes: RoutePage[] = [
  {
    slug: "taif-airport-to-makkah", from: "tif", to: "makkah", short: "Taif Airport ⇄ Makkah",
    title: "Taif Airport to Makkah taxi and private car (TIF)", h1: "Taif Airport to Makkah by private car",
    description: "Fly from Riyadh or Dammam to Taif and go on to Makkah by private car. Driver at arrivals, a stop at the miqat for Umrah, and the two roads down the mountain.",
    intro: "A short flight from Riyadh instead of a whole day on the road. Your driver waits at Taif Airport, stops at the miqat and takes you to your hotel in Makkah.",
    hours: "1¼ to 2 h",
    sections: [
      { h: "Why pilgrims from Riyadh land here", p: ["Riyadh to Makkah is about 870 km by road. With a flight to Taif, only the last part is by car. When flights to Jeddah are full or expensive, Taif is often the second choice that works just as well."] },
      { h: "You can enter ihram on the ground", p: ["On a flight to Jeddah the miqat is passed in the air. From Taif Airport you pass it by car: Qarn al-Manazil at As Sayl al-Kabir, or Wadi Mahram on the Al Hada road. Both have washrooms and a mosque. Tell us you are going for Umrah, and the stop is part of the plan."] },
      { h: "Al Hada or As Sayl", p: ["Al Hada has tight bends and a wide view. As Sayl is gentler, and better for children, elderly parents and anyone who gets car sick. Write your choice in the notes."] },
      { h: "Going back to Taif Airport", p: ["Leave the hotel about five hours before take-off. That covers the streets around the Haram, the climb and the time at the airport. Leave earlier on Fridays and in Ramadan."] },
    ],
    vehicle: { id: "van", why: "Umrah families travel with bags and Zamzam. A van takes up to seven, and is easy to get out of at the miqat." },
    faqs: [
      { q: "Is Taif Airport a good choice for Umrah?", a: "Yes, above all from Riyadh and Dammam. Compare the price and time of the flight with Jeddah. The drive to Makkah is similar from both." },
      { q: "Can non-Muslims take this road?", a: "Not into Makkah. Only Muslims may enter the city. We can take other travellers from Taif Airport to Jeddah by the road that goes around it." },
    ],
    related: ["makkah-to-taif", "madinah-airport-to-makkah", "riyadh-to-makkah"],
  },
  {
    slug: "madinah-airport-to-makkah", from: "med", to: "makkah", short: "Madinah Airport ⇄ Makkah",
    title: "Madinah Airport to Makkah taxi and private car (MED)", h1: "Madinah Airport to Makkah by private car",
    description: "Private car from Madinah Airport straight to your hotel in Makkah, with a stop at Dhul Hulaifah for ihram. For people who fly in from Riyadh, Dammam or abroad.",
    intro: "For pilgrims whose flight lands in Madinah, but whose first hotel is in Makkah. We meet you at arrivals, stop at the miqat and drive on.",
    hours: "4½ to 5 h",
    sections: [
      { h: "The miqat is at the start", p: ["Dhul Hulaifah, also called Abyar Ali, is on the southern edge of Madinah. You wash, change and make the intention there. Allow 30 to 60 minutes, and keep your ihram clothes in a bag that is easy to reach."] },
      { h: "Landing in the evening", p: ["After the flight and the miqat there are still more than four hours of road. If you land after about nine in the evening, a night in Madinah and a morning start are easier on everybody."] },
      { h: "When this is better than Jeddah", p: ["Choose Madinah when the flight is cheaper or the only one with seats, or when you visit Madinah first and want one booking for the road. If you go to Makkah only and both flights cost the same, Jeddah is closer."] },
      { h: "Stops on the way", p: ["There are rest areas with food, fuel and prayer rooms. One stop is normal. Quba Mosque can be added as you leave Madinah."] },
    ],
    vehicle: { id: "van", why: "Five hours with a family and luggage. In the van everybody has a proper seat and can sleep." },
    faqs: [
      { q: "Can we visit the Prophet's Mosque before we drive to Makkah?", a: "Yes, in two ways: stay a night in Madinah and book the car from your hotel, or write in the notes that you want a stop, and we tell you if it fits." },
      { q: "Is there a train from Madinah Airport to Makkah?", a: "The Haramain train leaves from Madinah station, not from the airport. You need a taxi to the station, and another from the station in Makkah." },
    ],
    related: ["makkah-to-madinah", "taif-airport-to-makkah", "jeddah-airport-to-makkah"],
  },
  {
    slug: "yanbu-airport-to-madinah", from: "ynb", to: "madinah", short: "Yanbu Airport ⇄ Madinah",
    title: "Yanbu Airport to Madinah taxi and private car (YNB)", h1: "Yanbu Airport to Madinah by private car",
    description: "Private car from Yanbu Airport to your hotel in Madinah, or back. About 230 km and 2 to 2½ hours. A second way to Madinah when its own flights are full.",
    intro: "Madinah flights fill up in Ramadan and in school holidays. Yanbu is a little over two hours away by road, and its small airport is quick to leave.",
    hours: "2 to 2½ h",
    sections: [
      { h: "A way in when Madinah is full", p: ["Look for a flight to Yanbu from Riyadh, Jeddah or Dammam, and check the landing time. Together with the road you are often in Madinah the same evening."] },
      { h: "Meeting the driver", p: ["Yanbu Airport is small, with one arrivals door. Add the flight number to the booking and the driver follows the landing, so a delay does not leave you standing alone."] },
      { h: "Madinah to Yanbu Airport", p: ["Leave your hotel at least five hours before take-off. There are few flights a day, and the next one may be tomorrow."] },
    ],
    vehicle: { id: "sedan", why: "A short trip on a good road. A sedan suits up to three people; choose the van for a family." },
    faqs: [
      { q: "Do we need ihram on the way to Madinah?", a: "No. If you go on from Madinah to Makkah for Umrah, you enter ihram at Dhul Hulaifah." },
      { q: "Can we see Badr on the way?", a: "It can be added as a stop. It makes the road longer, so ask in the notes and the time is counted in your price." },
    ],
    related: ["madinah-to-yanbu", "jeddah-airport-to-madinah", "madinah-airport-to-makkah"],
  },
  {
    slug: "dammam-airport-to-jubail", from: "dmm", to: "jubail", short: "Dammam Airport ⇄ Jubail",
    title: "Dammam Airport to Jubail taxi and private car (DMM)", h1: "Dammam Airport to Jubail by private car",
    description: "Private car from King Fahd Airport in Dammam to Jubail and Jubail Industrial City. For engineers, crews and families flying in from Jeddah, Riyadh or abroad.",
    intro: "Jubail has no passenger flights of its own, so nearly everybody lands in Dammam. The airport lies on the Jubail side, and you do not pass through Dammam city.",
    hours: "1 to 1½ h",
    sections: [
      { h: "Hotel, camp or plant gate", p: ["Jubail Industrial City and the old town are different places with different roads. Send the name of the hotel, or the gate number and the person who is expecting you. Drivers cannot enter plants without a pass."] },
      { h: "Crews on several flights", p: ["Send the list of names and landing times in one request. We suggest who waits for whom, and how many vehicles you need, with one price for the job."] },
      { h: "Early shifts and late landings", p: ["Many flights from Jeddah arrive late in the evening. A car that is booked in advance waits for you, even when the flight is an hour late."] },
      { h: "Jubail to Dammam Airport", p: ["Leave four hours before a domestic flight and five before an international one. Traffic at the industrial gates is heavy when shifts change."] },
    ],
    vehicle: { id: "sedan", why: "One to three people with a bag each. Crews with tool cases should take the van or the minibus." },
    faqs: [
      { q: "Can my company book and pay for the trip?", a: "Yes. Write the company name and the passenger's phone number in the notes. We also have a page for companies with regular trips." },
      { q: "How long will the driver wait?", a: "60 minutes after the landing are free. After that, each hour is 100 SAR for a sedan and 130 SAR for a large SUV. A late landing costs nothing extra." },
    ],
    related: ["riyadh-to-dammam", "dammam-airport-to-al-ahsa", "dammam-to-bahrain"],
  },
  {
    slug: "dammam-airport-to-al-ahsa", from: "dmm", to: "alahsa", short: "Dammam Airport ⇄ Al Ahsa",
    title: "Dammam Airport to Al Ahsa taxi, Hofuf and Mubarraz", h1: "Dammam Airport to Al Ahsa by private car",
    description: "Private car from Dammam Airport to Hofuf, Al Mubarraz and the villages of Al Ahsa. About 150 km, for families and visitors who fly in from Jeddah or abroad.",
    intro: "Al Ahsa has its own airport, but far more flights land in Dammam. From there it is under two hours to your door in Hofuf, Al Mubarraz or a village in the oasis.",
    hours: "1½ to 2 h",
    sections: [
      { h: "Coming home from Jeddah or Makkah", p: ["Many people from Al Ahsa fly back from Umrah through Dammam. Tell us how many boxes of dates and Zamzam you carry, so that the boot is large enough."] },
      { h: "Visiting the oasis", p: ["Land before noon and you can see Al Qarah Mountain or the souq on the same day. Inside Al Ahsa you need a local taxi or a rental car; we bring you there and collect you."] },
      { h: "The exact place matters", p: ["Al Ahsa is a wide area with many villages. Share the location pin of the house, not only the name of the town."] },
      { h: "Al Ahsa to Dammam Airport", p: ["Leave four and a half hours before a domestic flight, and more for an international one. Trucks slow the road in the morning."] },
    ],
    vehicle: { id: "suv", why: "Families returning from a journey have full suitcases. The large SUV takes five or six people with them." },
    faqs: [
      { q: "Should I fly to Al Ahsa Airport instead?", a: "If a flight there fits your day, yes, it is closer. Dammam has the wider choice, and lower fares on many days." },
      { q: "Can the driver continue to Qatar?", a: "Yes, that is a separate trip through the Salwa border. Choose Doha as the destination, and check that everybody may enter Qatar." },
    ],
    related: ["riyadh-to-al-ahsa", "dammam-airport-to-jubail", "dammam-to-doha"],
  },
  {
    slug: "tabuk-airport-to-neom", from: "tuu", to: "neom", short: "Tabuk Airport ⇄ NEOM",
    title: "Tabuk Airport to NEOM taxi and private car (TUU)", h1: "Tabuk Airport to NEOM by private car",
    description: "Private car from Tabuk Airport to the NEOM area and Sharma. For staff, contractors and visitors who fly in from Riyadh or Jeddah. Gates, permits and driving time.",
    intro: "Tabuk is the public airport with the wider choice of flights for the north-west. From arrivals we drive you to the NEOM area, to the gate or hotel you name.",
    hours: "2 to 3 h",
    sections: [
      { h: "NEOM is a region, not one address", p: ["It stretches along the coast and into the mountains. The distance above is to the nearer part, and some camps are an hour or more beyond it. Send the location pin with your request, so that the price is right from the start."] },
      { h: "Gates and permission", p: ["Much of the area is a building site with controlled entry. We drive to the gate that your host names. Bring your ID, your permit if you were given one, and a phone number of somebody on site."] },
      { h: "Arrive by day", p: ["The road crosses open desert and mountains, with few services and little light. Choose a morning flight if you can. After a late landing, a night in Tabuk is often wiser."] },
      { h: "NEOM to Tabuk Airport", p: ["Plan six hours from your camp to take-off. Work traffic, gates and road works make this drive hard to predict."] },
    ],
    vehicle: { id: "suv", why: "Long distances on open road, with work bags and boots. The large SUV is the comfortable choice." },
    faqs: [
      { q: "Is NEOM Bay Airport closer?", a: "Yes, but it has fewer flights, and some of them are for staff. We can also collect you there for a trip to Tabuk, AlUla or another city." },
      { q: "Can tourists visit NEOM?", a: "Only the places that are open to guests, by booking with the hotel or operator. We do not arrange entry." },
    ],
    related: ["madinah-to-tabuk", "hail-airport-to-alula", "tabuk-to-amman"],
  },
  {
    slug: "abha-airport-to-najran", from: "ahb", to: "najran", short: "Abha Airport ⇄ Najran",
    title: "Abha Airport to Najran taxi and private car (AHB)", h1: "Abha Airport to Najran by private car",
    description: "Private car from Abha Airport to Najran, or back. About 260 km and 3½ to 4 hours through the southern mountains, when flights to Najran are full or cancelled.",
    intro: "Abha has many more flights than Najran. If the small airport is full or closed, you land in the mountains and go on by road the same day.",
    hours: "3½ to 4 h",
    sections: [
      { h: "From the clouds to the desert", p: ["The road leaves the cool heights of Asir and comes down to the dry plain of Najran. The first part has bends and sometimes fog, and the second is open and fast."] },
      { h: "Land before the afternoon", p: ["Fog in Abha is most common late in the day and in the cooler months. A morning flight gives you clear air for the landing and daylight for the whole road."] },
      { h: "Before you travel", p: ["Najran is near the southern border. Carry your ID or passport, because there are check points, and read the travel advice of your government before you book."] },
      { h: "Najran to Abha Airport", p: ["Leave at least seven hours before take-off. If fog closes the airport, your airline decides what happens next, so keep its number at hand."] },
    ],
    vehicle: { id: "suv", why: "Mountain bends are more comfortable in a larger car, and there is room for family luggage." },
    faqs: [
      { q: "Can we stop on the way?", a: "Yes, for prayer, food and rest. A longer stop should be in your notes, so that it is counted in the price." },
      { q: "Do you take passengers to Khamis Mushait from Abha Airport?", a: "No. It is next to the airport and counts as a local ride. Use an airport taxi or an app." },
    ],
    related: ["abha-to-jazan", "taif-airport-to-al-baha", "jeddah-to-abha"],
  },
  {
    slug: "hail-airport-to-alula", from: "has", to: "alula", short: "Hail Airport ⇄ AlUla",
    title: "Hail Airport to AlUla taxi and private car (HAS)", h1: "Hail Airport to AlUla by private car",
    description: "Private car from Hail Airport to AlUla. About 430 km and 4½ to 5 hours through the northern desert. For travellers who join Hail and AlUla in one trip.",
    intro: "Flights and rooms in AlUla fill up in winter. Hail is another way in, and a place worth a day of its own: fly there, see its rock art or old forts, and drive on.",
    hours: "4½ to 5 h",
    sections: [
      { h: "Why come by Hail", p: ["You avoid the busiest flights to AlUla, and you see a part of the north that most visitors miss. Travellers from Riyadh can also come to Hail by train and start the road there."] },
      { h: "A quiet road", p: ["There are long stretches without services, and camels near the road. We fill up and buy water in Hail, and plan the stops in advance. We drive this road by day."] },
      { h: "Your time in AlUla", p: ["Hegra is visited by ticket with a fixed time. Do not book it for the day you arrive. Choose the next morning, and use the first evening for the Old Town."] },
      { h: "AlUla to Hail Airport", p: ["Plan nine hours from your hotel to take-off. With an evening flight you can leave after breakfast."] },
    ],
    vehicle: { id: "suv", why: "Five hours on an empty road. Space, good seats and room for camera bags make the difference." },
    faqs: [
      { q: "Can we see Jubbah on the way to AlUla?", a: "Jubbah lies north of Hail, in another direction. Plan it as an extra half day, or ask us for the price of the detour." },
      { q: "Is Madinah Airport better for AlUla?", a: "It is closer, at about 330 km, and has more flights. Hail is for those who want to see it, or who found no seat to Madinah." },
    ],
    related: ["madinah-to-alula", "riyadh-to-alula", "qassim-airport-to-hail"],
  },
  {
    slug: "taif-airport-to-al-baha", from: "tif", to: "albaha", short: "Taif Airport ⇄ Al Baha",
    title: "Taif Airport to Al Baha taxi and private car (TIF)", h1: "Taif Airport to Al Baha by private car",
    description: "Private car from Taif Airport to Al Baha and Baljurashi along the mountain road. About 220 km and 3 to 3½ hours, for families flying in from Riyadh or Dammam.",
    intro: "Al Baha has its own small airport, but seats are few in summer. From Taif the road follows the top of the mountains, with forests and old stone towers on the way.",
    hours: "3 to 3½ h",
    sections: [
      { h: "For families going home", p: ["In the summer and Eid holidays, thousands of families travel to their villages around Al Baha. Book the car as soon as you have your flight, and send the location of the house, because many villages share similar names."] },
      { h: "The mountain road", p: ["It runs high, with bends, mist and sometimes rain. Baboons sit beside it; please do not feed them. We drive it by day when we can."] },
      { h: "Worth a stop", p: ["Ask for a short stop at a viewpoint on the way. The marble village of Thee Ain lies below Al Baha on the road to the coast, so it is a trip for another day."] },
      { h: "Al Baha to Taif Airport", p: ["Leave seven hours before take-off. Mist can slow the whole road, and holiday traffic builds near Taif."] },
    ],
    vehicle: { id: "van", why: "Family visits mean children, gifts and many bags. The van has room for seven people." },
    faqs: [
      { q: "Can you take us to Baljurashi or Al Mandaq?", a: "Yes. Choose Al Baha as the destination and send the location. If it adds distance, it is counted in your price before you decide." },
      { q: "Is it cold in Al Baha?", a: "Winter nights are cold and summer evenings are mild. Keep a jacket in your hand bag for the stops." },
    ],
    related: ["abha-airport-to-najran", "makkah-to-taif", "riyadh-to-taif"],
  },
  {
    slug: "qassim-airport-to-hail", from: "elq", to: "hail", short: "Qassim Airport ⇄ Hail",
    title: "Qassim Airport to Hail taxi and private car (ELQ)", h1: "Qassim Airport to Hail by private car",
    description: "Private car from Qassim Airport to Hail, or back. About 290 km and 3 to 3½ hours on a good road, when the flight to Hail from Jeddah or Dammam is full.",
    intro: "Two cities that share their travellers. If there is no seat to Hail, land in Qassim and be at the family table three hours later.",
    hours: "3 to 3½ h",
    sections: [
      { h: "Two airports to choose from", p: ["When you look for flights from Jeddah or Dammam, search for both Hail and Qassim. The cheaper or earlier one plus the car may be better than a long wait."] },
      { h: "A simple road", p: ["The highway north is straight and quiet, with open desert on both sides. There are services on the way, and one stop is enough for most people."] },
      { h: "In the hunting and camping season", p: ["In winter many people drive to the desert around Hail. Cars with large boots are asked for most at weekends, so book early and tell us about tents and boxes."] },
      { h: "Hail to Qassim Airport", p: ["Plan six and a half hours from your door to take-off. It is useful for international flights that leave from Qassim."] },
    ],
    vehicle: { id: "sedan", why: "Three hours on a good highway are fine in a sedan with up to three people." },
    faqs: [
      { q: "Is there a train from Qassim to Hail?", a: "Yes, the northern line stops in both regions. Trains are few each day and the stations are outside the cities, so compare the times with your landing." },
      { q: "Can you take us to a village outside Hail?", a: "Yes, if the car can reach it on a paved road. Send the location with your request." },
    ],
    related: ["riyadh-to-hail", "hail-airport-to-alula", "riyadh-to-qassim"],
  },
];

/** Where most people on each page fly in from. */
export const flyFrom: Record<string, string> = {
  "taif-airport-to-makkah": "riyadh", "madinah-airport-to-makkah": "riyadh", "yanbu-airport-to-madinah": "riyadh", "dammam-airport-to-jubail": "jeddah", "dammam-airport-to-al-ahsa": "jeddah",
  "tabuk-airport-to-neom": "riyadh", "abha-airport-to-najran": "jeddah", "hail-airport-to-alula": "riyadh", "taif-airport-to-al-baha": "riyadh", "qassim-airport-to-hail": "jeddah",
};
export const arrivalPath = "/airport-transfers/flight-and-car/";
export const isArrival = (r: { slug: string }) => r.slug in flyFrom;
export const arrivalUi: Record<Locale, { boardH: string; saveH: string; saveText: string; trip: string; road: string; car: string; here: string; all: string; banner: string; otherH: string; otherText: string; other: string }> = {
  en: {
    boardH: "Land here, drive on with us", saveH: "The whole way by road, or a flight and a car", saveText: "How many kilometres you spend in a car in each case. Check with the airlines whether there is a direct flight on your day.",
    trip: "Trip", road: "All by road", car: "By car after the flight", here: "Driving on from this airport", all: "How flight and car works", banner: "Flying inside Saudi Arabia? A driver meets you at the airport and takes you on to the next city.",
    otherH: "Landing somewhere else?", otherText: "We collect you from any Saudi passenger airport for a trip to another city or country.", other: "Choose your airport",
  },
  ar: {
    boardH: "اهبط هنا وأكمل معنا بالسيارة", saveH: "كل الطريق بالسيارة أم طائرة ثم سيارة", saveText: "كم كيلومترًا تقضيها في السيارة في كل حالة. واسأل شركات الطيران هل توجد رحلة مباشرة في يومك.",
    trip: "الرحلة", road: "كلها برًا", car: "بالسيارة بعد الطائرة", here: "أكمل طريقك من هذا المطار", all: "كيف تجمع بين الطائرة والسيارة", banner: "تسافر جوًا داخل السعودية؟ يستقبلك السائق في المطار ويوصلك إلى المدينة التالية.",
    otherH: "ستهبط في مطار آخر؟", otherText: "نستقبلك في أي مطار سعودي للركاب في رحلة إلى مدينة أو دولة أخرى.", other: "اختر المطار",
  },
};
