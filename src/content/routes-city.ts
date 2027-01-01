import type { RoutePage } from "./routes";

/** Fourth part of the route list, joined in routes.ts: city-to-city roads that only had an airport page or a tour before. */
export const cityRoutes: RoutePage[] = [
  {
    slug: "jeddah-to-makkah", from: "jeddah", to: "makkah", short: "Jeddah ⇄ Makkah",
    title: "Jeddah to Makkah taxi and private car", h1: "Jeddah to Makkah by private taxi or car",
    description: "Private car with driver from your home or hotel in Jeddah to Makkah and back. When to leave, where the car can stop, and how the train compares.",
    intro: "A short road that can still go wrong: the traffic on the Jeddah side, and the closed streets around the Haram. Plan those two and the rest is easy.",
    hours: "1 to 1½ h",
    sections: [
      { h: "Jeddah to Makkah", p: ["From the south and east of Jeddah you are on the Makkah road quickly. From Obhur or the northern Corniche, crossing the city can take as long as the motorway. Send your district and we plan the time from there."] },
      { h: "Umrah from Jeddah", p: ["People who live in Jeddah usually enter ihram at home before they set out. If you are visiting and came from further away, ask your scholar which miqat applies to you, before the trip and not in the car."] },
      { h: "Makkah to Jeddah", p: ["Avoid the hour after a prayer at the Haram, and Friday midday most of all. If you are going to the airport and not the city, choose Jeddah Airport in the form, so that the driver plans for your flight."] },
      { h: "Car or Haramain train", p: ["The train is quick between the two stations, and good for one or two people with light bags. With children, elderly parents or a hotel far from the station, door to door is simpler."] },
    ],
    vehicle: { id: "sedan", why: "A short drive on a good motorway. Up to three people with normal bags need nothing larger." },
    faqs: [
      { q: "Can the driver wait while we do Umrah and bring us back?", a: "Yes. Choose Return and write how long you expect to need. The waiting time is part of the quote." },
      { q: "Are you picking up at the airport?", a: "That trip has its own page, because waiting for a flight is part of it. Choose Jeddah Airport as the start." },
    ],
    related: ["jeddah-airport-to-makkah", "jeddah-to-madinah", "jeddah-to-taif"],
  },
  {
    slug: "jeddah-to-madinah", from: "jeddah", to: "madinah", short: "Jeddah ⇄ Madinah",
    title: "Jeddah to Madinah taxi and private car", h1: "Jeddah to Madinah by private taxi or car",
    description: "Private car with driver from your home or hotel in Jeddah to Madinah and back. Best hours to leave, stops on the way and the train compared.",
    intro: "About 410 km of motorway from the coast to the Prophet's city. It works as a weekend, and with an early start even as one long day.",
    hours: "4 to 4½ h",
    sections: [
      { h: "Jeddah to Madinah", p: ["Leave after Fajr and you can pray Dhuhr in Madinah. The motorway starts in the north-east of Jeddah, so people in the south of the city should add half an hour in the morning."] },
      { h: "Stops on the way", p: ["There are service areas with fuel, food and prayer rooms. One stop is enough for most people, two with children. A visit to Badr is a detour: ask for it, so its time is in the price."] },
      { h: "Madinah to Jeddah", p: ["Going home is simple. If you plan Umrah after Madinah, your destination is Makkah and not Jeddah, with a stop at Dhul Hulaifah to enter ihram."] },
      { h: "Car or Haramain train", p: ["For one or two people the train is faster, and often the better choice. The car wins with a family, a lot of bags, or when you want to stop on the way."] },
    ],
    vehicle: { id: "suv", why: "Four hours is comfortable in the larger cabin, with room for a family and weekend bags." },
    faqs: [
      { q: "Can we go and come back on the same day?", a: "Yes, but it is about nine hours of driving. We plan breaks for the driver, and with a night in Madinah you enjoy it far more." },
      { q: "Can you take us around the mosques in Madinah?", a: "Yes, if you travel on with us the same day. Ask for the ziyarat day in the notes, or for one stop at Quba on the way out. We do not offer tours that stay inside Madinah." },
    ],
    related: ["jeddah-airport-to-madinah", "makkah-to-madinah", "jeddah-to-alula"],
  },
  {
    slug: "jeddah-to-alula", from: "jeddah", to: "alula", short: "Jeddah ⇄ AlUla",
    title: "Jeddah to AlUla taxi and private car", h1: "Jeddah to AlUla by private taxi or car",
    description: "Private car with driver between Jeddah and AlUla, about 700 km. By Yanbu or by Madinah, how many nights to plan, and what to book before you go.",
    intro: "From the Red Sea to the sandstone valley of Hegra, about 700 km. It is a full day on the road, so most people make it part of a longer trip.",
    hours: "7½ to 8½ h",
    sections: [
      { h: "By Yanbu or by Madinah", p: ["The coast road by Yanbu and the inland road by Madinah are close in length. Choose Madinah if you want to spend a night there, and Yanbu for a break by the sea."] },
      { h: "Tickets before the car", p: ["Hegra is visited in timed tours. Book your slot on the official Experience AlUla website first, then send us the date. We plan the drive so that you arrive the evening before."] },
      { h: "AlUla to Jeddah", p: ["Leave in the morning. The first hours have few services and some unlit stretches, and you want to have them behind you in daylight. For an evening flight, allow the whole day."] },
      { h: "Drive or fly", p: ["When there is a flight on your day, one or two people save time by flying. A car makes sense for a family, for camera or camping bags, and for a trip with Madinah in the middle."] },
    ],
    vehicle: { id: "suv", why: "A full day on the road, with bags for several nights. The extra room matters here." },
    faqs: [
      { q: "Can we do it as a day trip?", a: "No, we would advise against it. It is about sixteen hours of driving there and back. Plan at least two nights." },
      { q: "Will the driver take us around AlUla?", a: "No. The sites have their own transport. We bring you to your hotel or camp, and collect you for the way back." },
    ],
    related: ["madinah-to-alula", "jeddah-to-madinah", "riyadh-to-alula"],
  },
  {
    slug: "riyadh-to-alula", from: "riyadh", to: "alula", short: "Riyadh ⇄ AlUla",
    title: "Riyadh to AlUla taxi and private car", h1: "Riyadh to AlUla by private taxi or car",
    description: "Private car with driver between Riyadh and AlUla through Qassim and Hail, about 1,070 km. One long day or two easy ones, with a night in Hail.",
    intro: "About 1,070 km through Qassim and Hail. It is one of the great drives in the Kingdom, and it is much better in two days than in one.",
    hours: "10½ to 12 h",
    sections: [
      { h: "A night in Hail", p: ["Riyadh to Hail takes most of a day with a stop in Buraydah. The next morning you drive on over the desert and reach AlUla in daylight. You choose the hotel; the driver's night is in our price."] },
      { h: "In one day", p: ["It can be done with a start before sunrise and proper breaks. We suggest it only when your Hegra slot leaves no other choice, because the last part of the road is dark and quiet."] },
      { h: "AlUla to Riyadh", p: ["You can go home another way, by Madinah and Qassim. It is a little longer, and you do not see the same road twice. Tell us in the notes."] },
      { h: "Drive or fly", p: ["For a short visit with one or two people, flying is the sensible choice when there is a seat. By road you travel at your own hour, with all your bags, and see Hail as well."] },
    ],
    vehicle: { id: "suv", why: "Two long days, desert air and bags for a week. This is what the large SUV is for." },
    faqs: [
      { q: "Is there a ready plan for this trip?", a: "Yes. Our five-day tour plan from Riyadh to AlUla shows each day, with a night in Hail in both directions." },
      { q: "When is the best time to go?", a: "October to April. Nights in Hail and AlUla can be close to freezing in December and January, so bring a warm jacket." },
    ],
    related: ["riyadh-to-hail", "madinah-to-alula", "riyadh-to-madinah"],
  },
  {
    slug: "riyadh-to-al-kharj", from: "riyadh", to: "alkharj", short: "Riyadh ⇄ Al Kharj",
    title: "Riyadh to Al Kharj taxi and private car", h1: "Riyadh to Al Kharj by private taxi or car",
    description: "Private car with driver between Riyadh or its airport and Al Kharj, about 100 km. For work, university and family visits, one way or return.",
    intro: "Al Kharj lies south-east of the capital, about 100 km away. The road is easy. What decides your arrival time is how you get out of Riyadh.",
    hours: "1¼ to 1¾ h",
    sections: [
      { h: "Riyadh to Al Kharj", p: ["From the south and east of Riyadh you are quickly on the Al Kharj road. From the northern districts you cross the whole city first, so avoid the morning and late-afternoon rush if you can."] },
      { h: "From Riyadh Airport", p: ["The airport is on the far, northern side of Riyadh. Count on the longer time, and choose Riyadh Airport as the start so that the pickup follows your flight."] },
      { h: "Al Kharj to Riyadh", p: ["For a flight, leave at least five hours before an international departure. For a meeting before nine, start early: many people drive to work on this road."] },
      { h: "There and back for a day", p: ["For a site visit, an exam or a family lunch, book a return. The driver waits in Al Kharj for the time you give, and that time is in the price."] },
    ],
    vehicle: { id: "sedan", why: "A short motorway drive. A sedan is enough for up to three people." },
    faqs: [
      { q: "Can we book this every working day?", a: "Send the days and times through our page for companies. You get the prices for all the trips together, in writing." },
      { q: "Can the driver take us around in Al Kharj?", a: "No. We drive from city to city. The car takes you to one address and waits, if you booked a return." },
    ],
    related: ["riyadh-to-al-ahsa", "riyadh-to-dammam", "riyadh-to-qassim"],
  },
  {
    slug: "jeddah-to-kaec", from: "jeddah", to: "kaec", short: "Jeddah ⇄ KAEC",
    title: "Jeddah to KAEC (King Abdullah Economic City) taxi", h1: "Jeddah to King Abdullah Economic City by private taxi",
    description: "Private car with driver between Jeddah or its airport and King Abdullah Economic City (KAEC) near Rabigh, about 120 km. One way or return.",
    intro: "King Abdullah Economic City, or KAEC, is on the coast north of Jeddah, near Rabigh. About 120 km, and most of it is open motorway.",
    hours: "1¼ to 1½ h",
    sections: [
      { h: "Jeddah to KAEC", p: ["The north of Jeddah is already on the right side of the city. From the south, add the time to cross it. Give the name of the gate, hotel, office or plant, because the city is large and its parts are far from each other."] },
      { h: "From Jeddah Airport", p: ["The airport is in the north of Jeddah, so you leave without driving through the city. Send your flight number, and choose Jeddah Airport as the start."] },
      { h: "KAEC to Jeddah", p: ["For an international flight, leave about five hours before departure. On weekend evenings the traffic towards Jeddah is heavier, with families coming home from the beach."] },
      { h: "Car or train", p: ["The Haramain line has a station at KAEC. For one person with light bags it can be the better choice. You still need a ride from the station to your address."] },
    ],
    vehicle: { id: "sedan", why: "Enough for up to three people on a short drive. For a team with equipment, take the SUV or the van." },
    faqs: [
      { q: "Do you need our gate pass?", a: "If your site asks for one, yes. Send us the rules in advance, and we give you the driver's and the car's details as soon as they are assigned." },
      { q: "Can the driver wait and take us back?", a: "Yes. Choose Return and write how long you will be there. The quote includes the waiting time." },
    ],
    related: ["jeddah-to-yanbu", "jeddah-to-madinah", "jeddah-airport-to-makkah"],
  },
];
