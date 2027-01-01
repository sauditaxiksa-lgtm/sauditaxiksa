import type { Faq } from "./corridors";
import { moreRoutes } from "./routes-more";
import { cityRoutes } from "./routes-city";
import { newRoutes } from "./routes-new";
import { airportRoutes } from "./routes-airport";
import { arrivalRoutes } from "./routes-arrival";
import { departureRoutes, isDeparture } from "./routes-departure";
import type { VehicleId } from "./vehicles";

export type RoutePage = {
  slug: string; from: string; to: string;
  short: string;
  title: string; h1: string; description: string; intro: string;
  hours: string;
  crossing?: string; corridor?: string;
  sections: { h: string; p: string[] }[];
  vehicle: { id: VehicleId; why: string };
  faqs: Faq[]; related: string[];
};

const mainRoutes: RoutePage[] = [
  {
    slug: "jeddah-airport-to-makkah", from: "jed", to: "makkah", short: "Jeddah Airport ⇄ Makkah",
    title: "Jeddah Airport to Makkah taxi and private transfer", h1: "Jeddah Airport to Makkah by private taxi or car",
    description: "Private transfer between King Abdulaziz Airport and Makkah hotels. Which terminal, how long it really takes, and when the train is the better choice.",
    intro: "The first leg of most Umrah trips, and the one where tired families lose the most time. The road is easy. The terminal, the luggage and the last kilometre to your hotel are what need planning.",
    hours: "1 to 1½ h",
    sections: [
      { h: "Check your terminal first", p: ["King Abdulaziz Airport has separate terminals that are a drive apart, not a walk. Most scheduled airlines use Terminal 1, some still use the North Terminal, and pilgrim charter flights use the Hajj Terminal. Put the flight number in your request and the driver goes to the right one."] },
      { h: "The last kilometre", p: ["Streets next to the Haram close or turn one-way around prayer times, most of all on Fridays and through Ramadan. If your hotel is inside a closed zone, the driver takes you to the nearest permitted drop-off. Send the hotel's exact name so this is agreed in advance."] },
      { h: "Going back to the airport", p: ["For the return we plan the pickup from the flight time, not the drive time. Five hours before an international departure is sensible, and six in the last ten days of Ramadan."] },
      { h: "Car or Haramain train", p: ["The train links the airport with Makkah quickly and suits one or two people with light bags. It stops at Al Rusayfah station, so you still need a ride to the hotel. From three passengers up, or with elderly parents, a door-to-door car is usually simpler."] },
    ],
    vehicle: { id: "van", why: "Umrah groups carry more than they expect, and Zamzam on the way home. A van takes seven people without bags on laps." },
    faqs: [
      { q: "Can I put on ihram before the drive?", a: "Your miqat is normally passed in the air before landing in Jeddah, so most pilgrims are already in ihram. Ask your scholar or group leader if you are unsure." },
      { q: "Can non-Muslims travel on this route?", a: "Entry to Makkah is restricted to Muslims, and there are checkpoints on the approach roads." },
    ],
    related: ["makkah-to-madinah", "jeddah-airport-to-madinah"],
  },
  {
    slug: "jeddah-airport-to-madinah", from: "jed", to: "madinah", short: "Jeddah Airport ⇄ Madinah",
    title: "Jeddah Airport to Madinah taxi and private transfer", h1: "Jeddah Airport to Madinah by private taxi or car",
    description: "Drive from Jeddah Airport straight to your Madinah hotel. Timing, rest stops, night arrivals and how it compares with the train.",
    intro: "For pilgrims who visit Madinah first and enter ihram later. It is a proper intercity drive, so what time you land decides how comfortable it is.",
    hours: "4 to 4½ h",
    sections: [
      { h: "Landing late at night", p: ["After a long-haul flight, a four-hour drive at 2 a.m. is hard on everyone, the driver included. If you land after midnight, consider sleeping near the airport and leaving after Fajr. We can price both options."] },
      { h: "Stops on the way", p: ["The motorway has service areas with fuel, prayer rooms and food at regular intervals. One stop of 15 to 20 minutes is normal and should be expected; ask for more if you are travelling with children."] },
      { h: "Madinah to Jeddah Airport", p: ["In this direction the risk is missing the flight. Allow four and a half hours for the road and three at the airport. If you are in ihram for Umrah after Madinah, you are going to Makkah instead, by way of Dhul Hulaifah."] },
      { h: "Car or train", p: ["The Haramain train is faster than the road and has a station at the airport. Seats sell out around weekends and Ramadan, and missed connections after a delayed flight are your cost. A booked car waits for the landing."] },
    ],
    vehicle: { id: "suv", why: "Four hours in the back of a full sedan is a long time. The bigger cabin is worth it from three passengers." },
    faqs: [
      { q: "Should I fly to Madinah instead?", a: "If your airline serves Madinah Airport at a similar fare, yes. It saves the whole drive." },
      { q: "Can we visit Badr on the way?", a: "It is a detour rather than a stop. Add it to your notes so the time and cost are included." },
    ],
    related: ["makkah-to-madinah", "jeddah-airport-to-makkah"],
  },
  {
    slug: "makkah-to-madinah", from: "makkah", to: "madinah", short: "Makkah ⇄ Madinah",
    title: "Makkah to Madinah taxi", h1: "Makkah to Madinah by private taxi or car",
    description: "Private car between the two holy cities, hotel to hotel. Miqat stop at Dhul Hulaifah, best departure times and group vehicles.",
    intro: "The same road, but two different journeys. Going north you are finished with Umrah. Coming south you may be starting one, and that adds a stop you should not skip.",
    hours: "4½ to 5 h",
    sections: [
      { h: "Makkah to Madinah", p: ["Leave after Fajr or after Dhuhr. A morning start reaches Madinah in time for hotel check-in; a Friday midday start gets caught in the crowd around the Haram."] },
      { h: "Madinah to Makkah, with the miqat", p: ["Dhul Hulaifah, also called Abyar Ali, is just outside Madinah. Pilgrims going for Umrah stop there to enter ihram. Tick this in your request: allow 30 to 60 minutes, more when coach groups are there."] },
      { h: "A stop at Quba", p: ["If you leave Madinah for Makkah, one stop at Quba on the way out can be added to the booking. If you would like Uhud and Qiblatain too, ask for our Madinah ziyarat day, which ends in Makkah."] },
    ],
    vehicle: { id: "van", why: "Fits a family of six or seven with luggage, and the low step helps elderly pilgrims at every stop." },
    faqs: [
      { q: "How does the train compare?", a: "It takes a little over two hours between stations, against about five by road. The car wins on groups, luggage, the miqat stop and hotel-to-hotel convenience." },
      { q: "Is there waiting time at the miqat?", a: "Yes, when it is part of the booking. The quote states how long." },
    ],
    related: ["jeddah-airport-to-makkah", "jeddah-airport-to-madinah"],
  },
  {
    slug: "riyadh-to-bahrain", from: "riyadh", to: "manama", short: "Riyadh ⇄ Bahrain",
    title: "Riyadh to Bahrain taxi and private car", h1: "Riyadh to Bahrain by private taxi or car",
    description: "Door-to-door between Riyadh and Manama over the King Fahd Causeway. Realistic timing by weekday, border steps and return trips.",
    intro: "A weekend trip for much of Riyadh, which is exactly the problem. The same road can take five hours on a Tuesday and eight on a Thursday night.",
    hours: "4½ to 5½ h + border", crossing: "King Fahd Causeway", corridor: "saudi-bahrain",
    sections: [
      { h: "Pick the day before the hour", p: ["Leaving Riyadh on Thursday afternoon puts you at the causeway with everyone else. Thursday morning, or Friday after breakfast, is noticeably calmer. Coming home, avoid Saturday evening."] },
      { h: "Bahrain to Riyadh", p: ["From Manama the border comes first, while you are fresh, and then four open hours of motorway. This direction works well for people using Bahrain Airport for cheaper long-haul flights. Give us the landing time and allow for baggage as well as the bridge."] },
      { h: "Weekend returns", p: ["Because cars are restricted in picking up new passengers on the far side, a return booked as one job is easier to fulfil than two single trips. Choose Return in the form, even when the second date is a guess."] },
    ],
    vehicle: { id: "suv", why: "Comfortable for five hours, with room for weekend luggage." },
    faqs: [
      { q: "Can you collect us in Riyadh and also stop in Al Khobar?", a: "Yes. Al Khobar is on the way, so a pickup there adds little time. Mention it in the notes." },
      { q: "Who handles the vehicle papers at the border?", a: "The driver does. You only present your own passport or GCC ID and your visa or residency if you need one." },
    ],
    related: ["dammam-to-bahrain", "riyadh-to-doha", "riyadh-to-dubai"],
  },
  {
    slug: "dammam-to-bahrain", from: "dammam", to: "manama", short: "Dammam & Khobar ⇄ Bahrain",
    title: "Dammam and Al Khobar to Bahrain taxi", h1: "Dammam and Al Khobar to Bahrain by private taxi or car",
    description: "Private transfers over the causeway between Dammam, Al Khobar, Dammam Airport and Bahrain. Airport timing, day trips and causeway queues.",
    intro: "Less than 90 km from Dammam and nearer 60 from Al Khobar. The distance is trivial; the causeway queue is the whole journey plan.",
    hours: "1 to 1½ h + border", crossing: "King Fahd Causeway", corridor: "saudi-bahrain",
    sections: [
      { h: "For flights from Bahrain Airport", p: ["Many Eastern Province residents fly from Bahrain. Be at the airport three hours before departure and allow two more for the bridge, or three on a weekend. A missed flight costs far more than an early coffee."] },
      { h: "Bahrain to Dammam or Al Khobar", p: ["Common for business visitors who hold meetings on both sides in one day. Ask for the car to wait: it avoids arranging a second vehicle from the other country."] },
      { h: "Jubail and Al Ahsa", p: ["Both work on the same booking. Jubail adds about an hour, Al Ahsa around an hour and a half. Select your actual city in the form rather than Dammam and the price will be right first time."] },
    ],
    vehicle: { id: "sedan", why: "For a trip this short, a sedan is enough for up to three people." },
    faqs: [
      { q: "Can I just take a normal taxi now?", a: "Licensed taxis have been allowed to cross since 6 September 2026, but not every taxi qualifies and there is no guarantee of finding one when you need it. A booking fixes the car and the price." },
      { q: "Can the car drive us around inside Bahrain?", a: "No. We bring you to one address in Bahrain and can collect you for the way back. Local rides there are not part of what we do." },
    ],
    related: ["riyadh-to-bahrain", "riyadh-to-kuwait"],
  },
  {
    slug: "riyadh-to-dubai", from: "riyadh", to: "dubai", short: "Riyadh ⇄ Dubai",
    title: "Riyadh to Dubai taxi and private car", h1: "Riyadh to Dubai by private taxi or car",
    description: "A full-day private drive between Riyadh and Dubai or Abu Dhabi. Hour-by-hour plan, Al Batha border advice and when flying makes more sense.",
    intro: "About 1,000 km. For one or two people a flight is quicker and usually cheaper. For a family of six with ten suitcases, the sums look very different.",
    hours: "10 to 11 h + border", crossing: "Al Batha – Al Ghuwaifat", corridor: "saudi-uae",
    sections: [
      { h: "How the day runs", p: ["Leave at 5 a.m. and you reach Al Batha around midday, clear both sides by early afternoon, pass Abu Dhabi before evening and arrive in Dubai at night. Leaving after 9 a.m. pushes the last stretch past midnight, which we advise against."] },
      { h: "Fuel, food and signal", p: ["Services thin out on the last Saudi stretch before the border. The driver fuels up beforehand. Carry water and snacks, and download anything your children want to watch."] },
      { h: "Dubai or Abu Dhabi to Riyadh", p: ["Going west you gain an hour on the clock. Have your Saudi visa approved and saved offline before you leave the UAE. Abu Dhabi passengers save about an hour and a half, so tell us the exact start."] },
      { h: "When it makes sense", p: ["Relocations, groups of five or more, travellers who cannot fly, and anyone moving equipment or a lot of baggage. If that is not you, look at the flight price first."] },
    ],
    vehicle: { id: "suv", why: "Highway comfort and luggage space both matter over ten hours." },
    faqs: [
      { q: "Can we take household goods?", a: "Personal luggage is fine. Commercial quantities, medicines and some electronics can cause a customs delay, so list anything unusual when you book." },
      { q: "Is one driver enough?", a: "We plan rest stops or a second driver for this distance, and it is noted on your booking." },
    ],
    related: ["jeddah-to-dubai", "riyadh-to-doha", "riyadh-to-bahrain"],
  },
  {
    slug: "jeddah-to-dubai", from: "jeddah", to: "dubai", short: "Jeddah ⇄ Dubai",
    title: "Jeddah to Dubai taxi and private car", h1: "Jeddah to Dubai by private taxi or car, over two days",
    description: "Coast-to-coast private transfer between Jeddah, Makkah and Dubai. A two-day plan with a Riyadh stopover, and Umrah by road from the UAE.",
    intro: "Nearly 2,000 km from the Red Sea to the Gulf. We arrange this as a two-day trip. If anyone offers you a single driver, non-stop, in one go, please turn it down.",
    hours: "19 to 21 h over 2 days", crossing: "Al Batha – Al Ghuwaifat", corridor: "saudi-uae",
    sections: [
      { h: "Day one: Jeddah to Riyadh", p: ["The road climbs past Taif and crosses the plateau, around 950 km in total. Most people reach Riyadh by evening. Your hotel is yours to choose and pay for; the driver's overnight cost is inside the quote."] },
      { h: "Day two: Riyadh to Dubai", p: ["An early start puts the border at midday. From here the plan is the same as our Riyadh to Dubai trip."] },
      { h: "Dubai to Jeddah or Makkah for Umrah", p: ["UAE families use this route to do Umrah with their own schedule and several generations in one vehicle. The miqat for people coming by this road is Qarn al-Manazil, near Taif, and we plan the stop there."] },
      { h: "A sensible alternative", p: ["Fly Dubai to Jeddah and book a car only for the Saudi part. It is often cheaper and saves two days. We are happy to quote that instead."] },
    ],
    vehicle: { id: "suv", why: "Two long days call for space to recline. Groups of seven or more should look at the minibus." },
    faqs: [
      { q: "Can we stay longer in Riyadh?", a: "Yes. If you stop for more than one night, it is normally cheaper to treat it as two separate trips." },
      { q: "Do you need our passport details in advance?", a: "A passenger list has to be filed for cross-border trips. We ask for the names and document numbers only after you accept the quote." },
    ],
    related: ["riyadh-to-dubai", "jeddah-airport-to-makkah"],
  },
  {
    slug: "riyadh-to-doha", from: "riyadh", to: "doha", short: "Riyadh ⇄ Doha",
    title: "Riyadh to Doha taxi and private car", h1: "Riyadh to Doha by private taxi or car",
    description: "Private transfer between Riyadh and Doha through Salwa and Abu Samra. Best departure time, Qatar entry steps and Al Ahsa stopover ideas.",
    intro: "A comfortable day trip by Gulf standards: leave after Fajr and be in Doha for a late lunch.",
    hours: "6 to 7 h + border", crossing: "Salwa – Abu Samra", corridor: "saudi-qatar",
    sections: [
      { h: "Do the Qatar paperwork at home", p: ["Qatar asks visitors for entry details before arrival, and requirements vary by nationality and residency. Check the official Qatari portal a few days ahead and keep a printed copy with your passport."] },
      { h: "Break the drive in Al Ahsa", p: ["Hofuf sits near the halfway point, with the largest date-palm oasis in the world around it. Lunch and an hour in Al Qaisariyah souq turns a transfer into a nice day. Add it as a stop."] },
      { h: "Doha to Riyadh", p: ["Outbound Doha traffic is worst on Thursday afternoon. Once through Salwa, the road is quiet until the edge of Riyadh, where evening traffic adds up to an hour."] },
    ],
    vehicle: { id: "sedan", why: "Fine for two or three. Families will prefer the SUV." },
    faqs: [
      { q: "Can we go to a match or event and come back the same night?", a: "The driving alone is twelve hours or more. We suggest a night in Doha; the return can be booked on the same quote." },
      { q: "What about travellers from Dammam?", a: "That route is shorter, about 350 km. It has its own page, and Dammam can be chosen as the start in the form." },
    ],
    related: ["riyadh-to-bahrain", "riyadh-to-dubai"],
  },
  {
    slug: "riyadh-to-kuwait", from: "riyadh", to: "kuwait", short: "Riyadh ⇄ Kuwait",
    title: "Riyadh to Kuwait taxi and private car", h1: "Riyadh to Kuwait City by private taxi or car",
    description: "Private transfer between Riyadh and Kuwait City. Which border crossing to use, journey time and booking a return that keeps the same car.",
    intro: "Due north through open desert, with a real choice to make at the end: the coastal crossing or the western one.",
    hours: "6½ to 7½ h + border", crossing: "Al Khafji or Al Ruqi", corridor: "saudi-kuwait",
    sections: [
      { h: "Khafji or Ruqi", p: ["Khafji brings you into southern Kuwait on a motorway and suits Fahaheel, Ahmadi and Salmiya. Ruqi enters from the west and is better for Jahra. The gap in distance is small, so the queue normally decides."] },
      { h: "Kuwait to Riyadh", p: ["Business travellers often combine Kuwait and Riyadh with Dammam. If that is you, send all the stops in one request: a triangle is cheaper to arrange than three single trips."] },
      { h: "Weather to watch", p: ["Dust storms in spring and fog on winter mornings both close stretches of this road at short notice. When visibility is bad the driver waits. We would rather you arrived late."] },
    ],
    vehicle: { id: "suv", why: "Long, straight and sometimes windy. The heavier vehicle is steadier." },
    faqs: [
      { q: "Can I drive on from Kuwait to Iraq with you?", a: "No. We cover Saudi Arabia, Bahrain, the UAE, Qatar, Kuwait and Jordan only." },
      { q: "Does the driver wait in Kuwait for our return?", a: "For one night, usually. For longer stays the car may go home and come back, and the return is priced accordingly." },
    ],
    related: ["dammam-to-bahrain", "riyadh-to-bahrain"],
  },
  {
    slug: "jeddah-to-amman", from: "jeddah", to: "amman", short: "Jeddah ⇄ Amman",
    title: "Jeddah to Amman taxi and private car", h1: "Jeddah to Amman by private taxi or car",
    description: "Private car between Jeddah or Makkah and Amman via Madinah and Tabuk. Overnight planning, the Halat Ammar border and AlUla stopovers.",
    intro: "Roughly 1,500 km up the length of the Hejaz. With a night in Tabuk or AlUla it is one of the most rewarding drives in the region. Without one, it is a slog.",
    hours: "15 to 16 h over 2 days", crossing: "Halat Ammar – Al Mudawwara", corridor: "saudi-jordan",
    sections: [
      { h: "Where to spend the night", p: ["Tabuk leaves only the border and five hours for the second day. AlUla is a detour, but gives you Hegra and the sandstone canyons. Madinah is the choice for families who want to visit the Prophet's Mosque on the way."] },
      { h: "Amman to Jeddah or Makkah", p: ["Pilgrims from Jordan pass Madinah first and enter ihram at Dhul Hulaifah. We plan that stop, so mark Umrah in your notes."] },
      { h: "Permits take longer here", p: ["Vehicle approval for Jordan is separate from the Gulf system. Give us a week. Two weeks is better before Ramadan, Hajj and the summer holidays, when Jordanian families working in the Kingdom travel home."] },
    ],
    vehicle: { id: "suv", why: "Two days of driving with summer-holiday luggage." },
    faqs: [
      { q: "What if I only need to reach Tabuk or Aqaba?", a: "Tabuk is a domestic trip and much simpler to arrange. Aqaba uses the Durra crossing on the coast. Select Amman, then name Aqaba in the notes." },
      { q: "Can the same car cross into Jordan?", a: "Only with the right approval. Otherwise you change cars at the border, and the quote says so." },
    ],
    related: ["madinah-to-amman", "jeddah-airport-to-madinah"],
  },
  {
    slug: "madinah-to-amman", from: "madinah", to: "amman", short: "Madinah ⇄ Amman",
    title: "Madinah to Amman taxi and private car", h1: "Madinah to Amman by private taxi or car",
    description: "Private car between Madinah and Amman through Tabuk and Halat Ammar. For pilgrims and families, with one-day and overnight plans.",
    intro: "The route Jordanian pilgrims have used for generations, following the line of the old Hejaz railway for much of the way.",
    hours: "11 to 12 h + border", crossing: "Halat Ammar – Al Mudawwara", corridor: "saudi-jordan",
    sections: [
      { h: "One day or two", p: ["It can be done in a long day with a 4 a.m. start. With elderly passengers or small children, stop in Tabuk, about seven hours from Madinah, and cross the border in the morning when it is quieter."] },
      { h: "Amman to Madinah", p: ["Leaving Amman at dawn reaches the border by mid-morning. Pilgrims who go to Madinah first do not need ihram for this leg, which makes it the easier way to begin."] },
      { h: "Old railway stops", p: ["Restored Hejaz railway stations stand in Tabuk and Madinah. Both are quick visits that fit a rest stop."] },
    ],
    vehicle: { id: "van", why: "Most requests here are family groups, and the van is the easiest to get in and out of." },
    faqs: [
      { q: "Can you continue to Makkah afterwards?", a: "Yes. Madinah to Makkah is a separate domestic leg. Request both together and you get one quote." },
      { q: "Can we carry Zamzam and dates across the border?", a: "Personal quantities are normal. Check Jordanian customs limits if you are carrying more than a few bottles per person." },
    ],
    related: ["jeddah-to-amman", "makkah-to-madinah"],
  },
];
export const routePages: RoutePage[] = [...mainRoutes, ...moreRoutes, ...newRoutes, ...cityRoutes, ...airportRoutes, ...arrivalRoutes, ...departureRoutes];
const base: Record<string, string> = { jed: "jeddah", ruh: "riyadh", med: "madinah", dmm: "dammam", bah: "manama" };
/** The page for a pair of places in either direction, treating an airport as its city when it has no page of its own. Pages that run only towards an airport are left out. */
export const findRoutePage = (a: string, b: string) => {
  const match = (x: string, y: string) => routePages.find((r) => !isDeparture(r) && ((r.from === x && r.to === y) || (r.from === y && r.to === x)));
  return match(a, b) ?? match(base[a] ?? a, base[b] ?? b) ?? (a === "jeddah" ? match("jed", b) : b === "jeddah" ? match(a, "jed") : undefined);
};
