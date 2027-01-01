import type { Locale } from "./places";
import type { RoutePage } from "./routes";

/** Seventh part of the route list, joined in routes.ts: people who leave their hotel or home in one city for a flight from an airport in another. */
export const departureRoutes: RoutePage[] = [
  {
    slug: "makkah-to-jeddah-airport", from: "makkah", to: "jed", short: "Makkah → Jeddah Airport",
    title: "Makkah to Jeddah Airport taxi and private car (JED)", h1: "Makkah to Jeddah Airport by private taxi or car",
    description: "Private car from your hotel in Makkah to Jeddah Airport after Umrah. When to leave, which terminal, room for Zamzam and bags, and what to do with a night flight.",
    intro: "The drive home after Umrah. The motorway is the easy part. Getting the family, the bags and the car together near the Haram is what takes time.",
    hours: "1 to 1½ h",
    sections: [
      { h: "Where the car can reach you", p: ["Streets beside the Haram close around prayer times. If your hotel stands inside a closed zone, we agree on the nearest corner the car can reach, and your hotel porter can bring the bags there. Avoid a pickup in the half hour after a prayer."] },
      { h: "Know your terminal", p: ["The terminals at King Abdulaziz Airport are a drive apart. Look at your ticket on the day before, because airlines do move. Send us the flight number and the driver checks it too."] },
      { h: "Zamzam", p: ["Airlines set their own rules for Zamzam water, and many accept it only in the sealed box sold for travellers. Ask your airline, and tell us how many boxes you carry so that we send a car with room."] },
      { h: "A flight late at night", p: ["Hotels want the room back around noon. You can leave then, see old Jeddah and the Corniche with the same car and driver, and reach the airport in the evening. That is our Jeddah day trip, under Tour plans."] },
    ],
    vehicle: { id: "van", why: "Bags grow during Umrah: gifts, dates and Zamzam. A van takes seven people and their luggage without anything on laps." },
    faqs: [
      { q: "Can we take the train from Makkah to Jeddah Airport?", a: "Yes, the Haramain train stops at the airport. You need a taxi to the station in Makkah first. It suits one or two people with light bags." },
      { q: "What if we miss the flight because of traffic?", a: "We plan the pickup with time to spare, and ask you to keep to it. Tell us early if somebody is not ready, because the lost minutes are hard to win back near the Haram." },
    ],
    related: ["jeddah-airport-to-makkah", "madinah-to-jeddah-airport", "makkah-to-taif-airport"],
  },
  {
    slug: "madinah-to-jeddah-airport", from: "madinah", to: "jed", short: "Madinah → Jeddah Airport",
    title: "Madinah to Jeddah Airport taxi and private car (JED)", h1: "Madinah to Jeddah Airport by private car",
    description: "From your hotel in Madinah to Jeddah Airport by private car. When to start for a morning, evening or night flight, stops on the road, and car or train.",
    intro: "Many pilgrims finish in Madinah but fly home from Jeddah. It is a real journey between two cities, so the plan starts from the time of your flight.",
    hours: "4 to 4½ h",
    sections: [
      { h: "A morning flight", p: ["For a departure before about ten in the morning you would drive through the night. It is easier to leave Madinah the evening before and sleep near the airport in Jeddah. We can price it either way."] },
      { h: "An evening or night flight", p: ["Pray Fajr or Dhuhr in the Prophet's Mosque and leave after it. You arrive without a rush, with a stop for food on the way."] },
      { h: "One stop is normal", p: ["There are service areas with fuel, food and prayer rooms. Count twenty minutes for each stop, and more with children. Ask us if you would like to see Badr, which is a detour."] },
      { h: "Do you have to go to Jeddah?", p: ["Madinah has its own international airport. If you have not bought the ticket yet, look at a flight from there. Your hotel is then only a short taxi ride away."] },
    ],
    vehicle: { id: "suv", why: "Over four hours with luggage. The large SUV gives four or five people space to sleep." },
    faqs: [
      { q: "Is the train from Madinah to Jeddah Airport faster?", a: "Yes, it is faster than the road and stops at the airport. Seats sell out on weekends and in Ramadan, and you need a taxi to the station. A family with bags often finds the car simpler." },
      { q: "Can we stop in Jeddah before the flight?", a: "Yes, if the time allows. Write Al-Balad or the Corniche in the notes, and we plan an earlier start." },
    ],
    related: ["jeddah-airport-to-madinah", "makkah-to-madinah-airport", "makkah-to-jeddah-airport"],
  },
  {
    slug: "makkah-to-madinah-airport", from: "makkah", to: "med", short: "Makkah → Madinah Airport",
    title: "Makkah to Madinah Airport taxi and private car (MED)", h1: "Makkah to Madinah Airport by private car",
    description: "From your hotel in Makkah to Madinah Airport by private car, directly or with a visit to the Prophet's Mosque on the way. Leaving times, stops and train.",
    intro: "For pilgrims who fly home from Madinah but have their last night in Makkah. With an early start you can still pray in the Prophet's Mosque before the flight.",
    hours: "4½ to 5 h",
    sections: [
      { h: "With time in Madinah", p: ["Leave Makkah after Fajr and you are in Madinah before noon. Pray in the Prophet's Mosque, stop at Quba, and go on to the airport for an evening flight. Write the stops in your request, because they change the price and the leaving time."] },
      { h: "Straight to the airport", p: ["The airport lies on the north-eastern side of Madinah. The ring road takes you there without driving through the centre."] },
      { h: "Your Rawdah slot", p: ["If you have a permit in the Nusuk app for the same day, give us that time as well as the flight time. Leave at least two hours between them and the airport."] },
      { h: "Driving at night", p: ["For a flight at dawn we would rather drive in the evening and let you sleep in Madinah. It is safer, and you have a prayer in the mosque as a gift."] },
    ],
    vehicle: { id: "van", why: "Five hours, a family and all the luggage of the trip. In the van everyone has a proper seat." },
    faqs: [
      { q: "How early should we leave Makkah for a flight from Madinah?", a: "About eight and a half hours before an international flight if you drive straight there. Add three hours or more if you want to visit the Prophet's Mosque." },
      { q: "Does the Haramain train go to Madinah Airport?", a: "No, it ends at Madinah station. You take a taxi from there to the airport." },
    ],
    related: ["madinah-airport-to-makkah", "makkah-to-madinah", "makkah-to-jeddah-airport"],
  },
  {
    slug: "makkah-to-taif-airport", from: "makkah", to: "tif", short: "Makkah → Taif Airport",
    title: "Makkah to Taif Airport taxi and private car (TIF)", h1: "Makkah to Taif Airport by private car",
    description: "Flying home to Riyadh or Dammam from Taif? Private car from your hotel in Makkah up the mountain to Taif Airport, with leaving times and a day in Taif.",
    intro: "Taif Airport is a good way home to Riyadh, Dammam and other Saudi cities when Jeddah is full. The road climbs the mountain, so give it a little more time than the distance suggests.",
    hours: "1¼ to 2 h",
    sections: [
      { h: "Which road up", p: ["Al Hada is the shorter road, with tight bends and a fine view. It closes at times for fog, rain or repairs. As Sayl is longer and gentler. The driver decides on the day, and we plan your time for the longer one."] },
      { h: "Make a day of it", p: ["With an evening flight, leave Makkah in the morning. See Al Hada, Al Shafa and the old souq with the same car, and be at the airport before dark. Write it in the notes."] },
      { h: "A small airport", p: ["Taif has one terminal and short walks, which is pleasant with children and elderly parents. There are few flights in a day, so a missed one can cost you a night. Do not cut the time short."] },
      { h: "Umrah again on another trip", p: ["Going up to Taif you need no ihram. When you come back towards Makkah for a new Umrah, you enter ihram at the miqat on the road down."] },
    ],
    vehicle: { id: "suv", why: "Strong enough for the climb with a full load, and stable in the bends." },
    faqs: [
      { q: "Is it cheaper to fly from Taif than from Jeddah?", a: "On some days it is. Compare both for your date and add the price of the car. The drives from Makkah are of similar length." },
      { q: "What if the Al Hada road is closed?", a: "The driver takes the As Sayl road. It is open when Al Hada is shut, and our leaving times already allow for it." },
    ],
    related: ["taif-airport-to-makkah", "makkah-to-taif", "makkah-to-jeddah-airport"],
  },
  {
    slug: "taif-to-jeddah-airport", from: "taif", to: "jed", short: "Taif → Jeddah Airport",
    title: "Taif to Jeddah Airport taxi and private car (JED)", h1: "Taif to Jeddah Airport by private car",
    description: "From your door in Taif to Jeddah Airport for an international flight. The road down the mountain, the bypass around Makkah and when to leave on weekends.",
    intro: "Taif has few flights abroad, so most people from the city start long journeys in Jeddah. We collect you at your door and take you to the right terminal.",
    hours: "2 to 2½ h",
    sections: [
      { h: "Down the mountain", p: ["On Friday and Saturday evenings visitors drive home from Taif, and the road down is slow. In fog or rain everybody uses As Sayl. Add an hour on those days."] },
      { h: "Around Makkah", p: ["Only Muslims may enter Makkah. If someone in the car is not Muslim, tell us, and the driver takes the signposted road around the city."] },
      { h: "Before you close the door", p: ["Two hours from home is far to go back for a passport. Check passports, visas and medicine before the car leaves. The driver has time to wait five minutes for that."] },
      { h: "When you come back", p: ["Book the return in the same request. The driver follows your landing in Jeddah, and you go up to Taif without looking for a taxi at night."] },
    ],
    vehicle: { id: "suv", why: "A family with suitcases for a long journey fills a sedan quickly. The large SUV is calmer on the mountain road too." },
    faqs: [
      { q: "Can you collect us in Al Hada or Al Shafa?", a: "Yes. Send the location pin of the house or hotel, and we add the extra road to the time and the price." },
      { q: "Can we leave at two or three in the morning?", a: "Yes, we arrange night pickups. Tell us early, so that the driver can rest before the trip." },
    ],
    related: ["jeddah-to-taif", "jeddah-airport-to-taif-airport", "makkah-to-jeddah-airport"],
  },
  {
    slug: "al-ahsa-to-dammam-airport", from: "alahsa", to: "dmm", short: "Al Ahsa → Dammam Airport",
    title: "Al Ahsa to Dammam Airport taxi, Hofuf to DMM", h1: "Al Ahsa and Hofuf to Dammam Airport by private car",
    description: "From Hofuf, Al Mubarraz or a village in Al Ahsa to Dammam Airport by private car. When to leave, morning trucks, families going for Umrah and student flights.",
    intro: "Dammam has far more flights than Al Ahsa Airport. We collect you at your door in Hofuf, Al Mubarraz or one of the villages, and drive you to the terminal.",
    hours: "1½ to 2 h",
    sections: [
      { h: "From the village to the road", p: ["Al Ahsa is wide. From the eastern villages you need up to half an hour just to reach the highway. Send the location pin, and we count it in the leaving time."] },
      { h: "Trucks and fog", p: ["This is the main road between the coast, the south and Qatar, with many trucks early in the day. On winter mornings there can be fog. Leave half an hour earlier then."] },
      { h: "Going for Umrah", p: ["Flying from Dammam to Jeddah, you pass the miqat in the air. Many people put on ihram at home or at the airport, and make the intention when the crew announces it."] },
      { h: "Two families, two cars", p: ["For a large group, we send a minibus or two cars together, with one price for the job. Give us the number of people and bags."] },
    ],
    vehicle: { id: "van", why: "Families from Al Ahsa usually travel together. Seven seats with room for bags in one car saves a second one." },
    faqs: [
      { q: "Can the driver wait and bring my parents back home?", a: "Yes. If the family only comes to say goodbye, book a return and write how long they will stay at the airport." },
      { q: "Do you drive to Bahrain Airport too?", a: "Yes, as a cross-border trip by the King Fahd Causeway. Choose Bahrain Airport as the destination and keep more time for the bridge." },
    ],
    related: ["dammam-airport-to-al-ahsa", "jubail-to-dammam-airport", "riyadh-to-al-ahsa"],
  },
  {
    slug: "jubail-to-dammam-airport", from: "jubail", to: "dmm", short: "Jubail → Dammam Airport",
    title: "Jubail to Dammam Airport taxi and private car (DMM)", h1: "Jubail to Dammam Airport by private car",
    description: "Private car from Jubail Industrial City, Jubail town or a camp to Dammam Airport. Shift changes, crews with different flights, company invoices and leaving times.",
    intro: "For engineers, crews and families who fly out of Dammam. One car from your door, hotel or camp gate to the terminal, at a fixed price.",
    hours: "1 to 1½ h",
    sections: [
      { h: "Shift changes", p: ["The roads at the industrial gates fill when shifts begin and end. If your flight forces you to leave then, we start half an hour earlier."] },
      { h: "The gate", p: ["A driver cannot enter a plant or a closed camp without a pass. Choose a meeting point outside the gate, and come out with your bags a few minutes before the time."] },
      { h: "Crews who fly home together", p: ["Send the names, flights and bags in one list. A minibus can take a whole team, and people with an earlier flight go in a first car."] },
      { h: "For companies", p: ["Regular crew changes can be planned for a month in one request. Our business page explains how the booking and the written prices work."] },
    ],
    vehicle: { id: "minibus", why: "Crews leave together at the end of a rotation. One minibus is easier to manage than four taxis, and nobody is forgotten." },
    faqs: [
      { q: "Can you collect two people at different addresses in Jubail?", a: "Yes. The booking form has a field for a second pickup address. Write any further ones in the notes." },
      { q: "I fly from Bahrain. Can you take me there from Jubail?", a: "Yes. Choose Bahrain Airport as the destination. You need your passport and the right visa, and much more time for the causeway." },
    ],
    related: ["dammam-airport-to-jubail", "al-ahsa-to-dammam-airport", "bahrain-to-dammam-airport"],
  },
  {
    slug: "al-kharj-to-riyadh-airport", from: "alkharj", to: "ruh", short: "Al Kharj → Riyadh Airport",
    title: "Al Kharj to Riyadh Airport taxi and private car (RUH)", h1: "Al Kharj to Riyadh Airport by private car",
    description: "From your door in Al Kharj to Riyadh Airport by private car. The airport is on the far side of Riyadh, so see how early to leave and which terminal you need.",
    intro: "The airport is on the northern side of Riyadh and Al Kharj is in the south, so you pass the whole capital on the way. The distance is short. The traffic is what you plan for.",
    hours: "1¼ to 1¾ h",
    sections: [
      { h: "Rush hour in Riyadh", p: ["From about six to nine in the morning, and again from the afternoon into the evening, the ring roads are full. With a flight at those times we add up to an hour. Late at night the same road is quick."] },
      { h: "Five terminals", p: ["Riyadh Airport has several terminals, and airlines have moved between them. Look at your ticket the day before and send the flight number. Going to the wrong one costs you time at the worst moment."] },
      { h: "Students and soldiers", p: ["Many of our travellers from Al Kharj go alone with one or two bags. For one person a sedan is enough, and the price is for the car, so friends on the same flight can come along."] },
      { h: "When you land again", p: ["Book the way home in the same request. The driver follows the flight and drives you to your door in Al Kharj."] },
    ],
    vehicle: { id: "sedan", why: "For one to three people with normal bags the sedan is the lowest price, and good for a drive of this length." },
    faqs: [
      { q: "Do you go to the airport from As Salamiyah or Ad Dilam?", a: "Yes. Choose Al Kharj as the start and send the location pin of your house." },
      { q: "Is there a fixed price at rush hour too?", a: "Yes. The price you accept does not change with the traffic." },
    ],
    related: ["riyadh-to-al-kharj", "al-ahsa-to-dammam-airport", "riyadh-airport-to-dammam-airport"],
  },
  {
    slug: "bahrain-to-dammam-airport", from: "manama", to: "dmm", short: "Bahrain → Dammam Airport",
    title: "Bahrain to Dammam Airport taxi over the causeway", h1: "Bahrain to Dammam Airport by private car",
    description: "From your address in Bahrain to Dammam Airport over the King Fahd Causeway by private car. Time for the border, documents, weekends and flights to Saudi cities.",
    intro: "Dammam Airport has direct flights to many Saudi cities and often lower fares. We collect you in Bahrain, cross the causeway and take you to the terminal.",
    hours: "1 to 1½ h + border", crossing: "King Fahd Causeway", corridor: "saudi-bahrain",
    sections: [
      { h: "The bridge decides", p: ["On a quiet weekday morning the crossing is quick. On Saturday evenings, when visitors go home to Saudi Arabia, and before holidays it can take hours. On such days start at least three hours earlier than the table says, or cross the day before."] },
      { h: "Papers for everyone in the car", p: ["Every traveller needs a passport or a GCC identity card, and a Saudi visa if the nationality requires one. A transit ticket is not a visa. Check the rules with the Saudi authorities before you buy the flight."] },
      { h: "For Umrah from Bahrain", p: ["Flying from Dammam to Jeddah or Madinah saves the long drive across the country. You need an Umrah permit in the Nusuk app and a visa that allows it."] },
      { h: "On the way back", p: ["Land in Dammam, and the driver takes you home over the bridge. Give us the landing time, because the crossing is slower on Thursday evenings towards Bahrain."] },
    ],
    vehicle: { id: "suv", why: "You may sit in a queue on the bridge. The large SUV gives a family space, and the papers of all travellers are checked in one go." },
    faqs: [
      { q: "How early should I leave Bahrain for a flight from Dammam?", a: "About five and a half hours before a domestic flight and six and a half before an international one. Add three hours for weekends and holidays." },
      { q: "Can the same car enter Saudi Arabia from Bahrain?", a: "Only with the right permit for this trip. We check the vehicle and driver before we confirm, and tell you if the crossing is not possible on your date." },
    ],
    related: ["dammam-to-bahrain", "dammam-airport-to-bahrain-airport", "jubail-to-dammam-airport"],
  },
  {
    slug: "alula-to-madinah-airport", from: "alula", to: "med", short: "AlUla → Madinah Airport",
    title: "AlUla to Madinah Airport taxi and private car (MED)", h1: "AlUla to Madinah Airport by private car",
    description: "From your hotel or camp in AlUla to Madinah Airport by private car. Leaving times for the long desert road, a stop at Khaybar and why to avoid the night.",
    intro: "AlUla has its own airport with a few flights. Madinah has many more, to Riyadh, Jeddah and abroad. Between them lie about 330 km of open desert road.",
    hours: "3½ to 4½ h",
    sections: [
      { h: "Drive by day", p: ["Parts of the road have no lights, and camels cross it. We prefer to leave AlUla in the morning or around noon. For a flight before midday, go to Madinah the evening before."] },
      { h: "A stop at Khaybar", p: ["The old mud-brick villages and the palm oasis of Khaybar are near this road and make a good break. Ask in the notes, because it adds time."] },
      { h: "From a desert camp", p: ["Many camps lie at the end of a sand track. Send the location pin, and ask the camp if a normal car can reach reception. If not, their own car brings you to the road."] },
      { h: "Your last tour", p: ["Do not book Hegra for the morning of your flight. Tours can run late, and the road is long. Keep the last day for the drive."] },
    ],
    vehicle: { id: "suv", why: "Long, empty road and big luggage. The large SUV is the comfortable choice from three people up." },
    faqs: [
      { q: "Can non-Muslims drive to Madinah Airport?", a: "Yes. The airport and the roads to it lie outside the central Haram area. Only that area is for Muslims alone, and the signs show where it begins." },
      { q: "Is it better to fly from AlUla Airport?", a: "If there is a flight at a good time and price, yes. Look there first. Madinah is the better choice for flights abroad and when AlUla is sold out." },
    ],
    related: ["madinah-to-alula", "madinah-airport-to-alula-airport", "hail-airport-to-alula"],
  },
];

const slugs = new Set(departureRoutes.map((r) => r.slug));
export const isDeparture = (r: { slug: string }) => slugs.has(r.slug);
export const departurePath = "/airport-transfers/city-to-airport/";

/** Extra hours at a border on a normal day. */
const border: Record<string, number> = { "bahrain-to-dammam-airport": 1.5 };
/** Hours from the door to take-off: the slow driving time, half an hour to spare, and the time at the airport, rounded up to half an hour. */
export function leaveBefore(slug: string): { home: number; abroad: number } {
  const r = departureRoutes.find((x) => x.slug === slug)!, high = r.hours.match(/to (\d+)([¼½¾]?)/)!;
  const road = Number(high[1]) + ({ "¼": 0.25, "½": 0.5, "¾": 0.75 }[high[2]] ?? 0) + (border[slug] ?? 0) + 0.5, up = (n: number) => Math.ceil(n * 2) / 2;
  return { home: up(road + 2), abroad: up(road + 3) };
}

const en = {
  boardH: "From your door to the airport", tableH: "How early to leave for your flight", tableText: "Hours before take-off. We count the slower driving time, half an hour to spare, and two hours at the airport for a domestic flight or three for an international one. Your airline's own times come first.",
  trip: "Trip", road: "Driving", home: "Domestic flight", abroad: "International flight", hours: (n: number) => `${n} h before`.replace(".5", "½"), ramadan: "Add one hour or more in Ramadan, on holidays and in heavy rain.",
  here: "Going to this airport", all: "When to leave for the airport", banner: "Flying home? A driver collects you at your hotel in another city and takes you to the airport.",
  otherH: "Leaving from another city?", otherText: "We drive to every Saudi passenger airport from cities at least 50 km away.", other: "Choose your city",
};
const ar: typeof en = {
  boardH: "من باب بيتك إلى المطار", tableH: "متى تنطلق لتلحق برحلتك", tableText: "عدد الساعات قبل الإقلاع. نحسب مدة القيادة الأطول ونصف ساعة احتياطًا وساعتين في المطار للرحلة الداخلية أو ثلاثًا للدولية. ومواعيد شركة الطيران مقدمة على ذلك.",
  trip: "الرحلة", road: "القيادة", home: "رحلة داخلية", abroad: "رحلة دولية", hours: (n) => `قبلها بـ ${n} ساعات`, ramadan: "أضف ساعة أو أكثر في رمضان والإجازات وعند المطر الغزير.",
  here: "الذهاب إلى هذا المطار", all: "متى تنطلق إلى المطار", banner: "عائد بالطائرة؟ يأخذك السائق من فندقك في مدينة أخرى إلى المطار.",
  otherH: "تنطلق من مدينة أخرى؟", otherText: "نوصلك إلى كل مطار سعودي للركاب من المدن التي تبعد عنه 50 كم على الأقل.", other: "اختر مدينتك",
};
export const departureUi: Record<Locale, typeof en> = { en, ar };
