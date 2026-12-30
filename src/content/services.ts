import type { Faq } from "./corridors";
import type { PhotoId } from "./photos";

export type Service = {
  slug: string; name: string; short: string; photo: PhotoId; photo2: PhotoId; title: string; h1: string; description: string; intro: string;
  book: string; cta: string; sections: { h: string; p: string[] }[]; routesTitle: string; routes: string[]; faqs: Faq[];
};
/** One page each at /services/[slug]/. */
export const services: Service[] = [
  {
    slug: "umrah-transport", name: "Umrah transport", short: "Jeddah Airport, Makkah and Madinah, with the miqat stop.", photo: "makkah", photo2: "madinah-umbrellas",
    title: "Umrah transport: Jeddah Airport, Makkah and Madinah", h1: "Umrah transport from Jeddah Airport to Makkah and Madinah",
    description: "Private Umrah transport between cities: Jeddah Airport to Makkah, Makkah to Madinah with a miqat stop, and back to your flight.",
    intro: "Most pilgrims need two or three journeys between cities, on different days. Arrange them together and you have one contact, one written price and no bargaining in ihram.",
    book: "/book?from=jed&to=makkah", cta: "Planning your Umrah?",
    sections: [
      { h: "The order that saves a trip", p: ["Landing in Madinah and leaving from Jeddah avoids driving back on yourself. If your tickets are already in and out of Jeddah, go to Makkah first and visit Madinah in the middle of the stay."] },
      { h: "Miqat stops", p: ["Pilgrims coming from Madinah stop at Dhul Hulaifah. Those driving from Riyadh, Bahrain, Kuwait, Qatar or the UAE pass Qarn al-Manazil near Taif. Tell us you are going for Umrah and the stop is written into the booking."] },
      { h: "Groups and elderly pilgrims", p: ["We match the vehicle to the slowest walker, not just the seat count. Mention wheelchairs, oxygen or anyone who cannot manage a high step."] },
      { h: "Ramadan and Hajj", p: ["In the last ten nights of Ramadan, roads around the Haram close for hours and prices rise across the market. During Hajj only authorised vehicles may enter the holy sites, so we do not offer Mina or Arafat transport."] },
    ],
    routesTitle: "The Umrah legs", routes: ["jeddah-airport-to-makkah", "makkah-to-madinah", "jeddah-airport-to-madinah"],
    faqs: [
      { q: "Do you drive between the hotel and the Haram, or on ziyarat tours?", a: "No. Those are local trips. We take you between cities: airport to Makkah, Makkah to Madinah and back to your airport." },
      { q: "Do you provide the Umrah permit or visa?", a: "No. We arrange transport only. Permits are issued through the official Nusuk platform." },
      { q: "Can we drive to Makkah from Kuwait, Doha or Dubai?", a: "Yes, subject to permits. These are long journeys, so we plan at least one overnight stop." },
      { q: "How do I book several legs?", a: "Fill in the first leg and list the others, with dates, in the notes. You receive one combined quote." },
    ],
  },
  {
    slug: "intercity", name: "City to city", short: "Between any two Saudi cities, door to door.", photo: "highway", photo2: "riyadh-night",
    title: "Intercity private car between Saudi cities", h1: "Intercity private taxi between Saudi cities",
    description: "Private car with driver between Riyadh, Jeddah, Dammam, Al Ahsa, Qassim, Hail, Tabuk, Abha, Najran, Jazan, Yanbu and Taif, door to door.",
    intro: "The Kingdom is large and flights do not go everywhere at the hour you need. A private car goes from your door to theirs, with your luggage, at the time you choose.",
    book: "/book?from=riyadh&to=dammam", cta: "Name the two cities",
    sections: [
      { h: "Where a car beats a flight", p: ["Riyadh to Al Ahsa, Qassim or Dammam takes three to four and a half hours by road. Add airport time to a one-hour flight and the difference nearly disappears, especially for two or more people."] },
      { h: "The south-west", p: ["Abha, Jazan and Najran are linked by mountain roads with fog, switchbacks and slow trucks. We ask for drivers who know them, and prefer daylight departures. Abha to Jazan is short on the map and still takes most of a morning."] },
      { h: "The north", p: ["Hail, Tabuk and Yanbu are far apart. Fuel and food stops are planned, not improvised. Tabuk is also the starting point for NEOM sites and the Jordanian border."] },
      { h: "Trains worth knowing about", p: ["Riyadh has rail services towards Dammam and Al Ahsa in the east, and towards Qassim and Hail in the north. The Haramain line joins Makkah, Jeddah and Madinah. If you travel alone and the times suit, the train may be better value than we are."] },
    ],
    routesTitle: "Popular drives between Saudi cities", routes: ["riyadh-to-dammam", "riyadh-to-al-ahsa", "riyadh-to-qassim", "makkah-to-madinah", "jeddah-to-taif", "madinah-to-alula", "jeddah-to-abha"],
    faqs: [
      { q: "Can we stop on the way?", a: "Short breaks are part of any long trip. For a visit, a meal or an extra pickup, add it to the notes so it is in the price." },
      { q: "Is the price higher at night?", a: "The quote is fixed for your date and hour. It does not move after you accept." },
    ],
  },
  {
    slug: "private-chauffeur", name: "Chauffeur for long journeys", short: "A named class of car for executives and guests.", photo: "suv", photo2: "suv-interior",
    title: "Private chauffeur for long-distance and VIP travel", h1: "Private chauffeur for long journeys",
    description: "Private car with chauffeur between cities and across Gulf borders, for executives, delegations and guests. Not hourly hire, not shared, one party per car.",
    intro: "For people who would rather arrive rested than drive. One party, one car and one driver, from your door in one city to the door in the next.",
    book: "/book?vehicle=suv", cta: "Who is travelling?",
    sections: [
      { h: "For executives", p: ["A large SUV is the usual choice, with quiet, water and a phone charger on the list of things we ask for. Send the itinerary, and the driver knows the plan before you sit down."] },
      { h: "For guests and delegations", p: ["Tell us the vehicle class, dress code and language you want. We confirm in writing what we can deliver. If a specific model matters, name it: a promise of 'or similar' is not enough for a state guest."] },
      { h: "What this is not", p: ["We do not rent out cars by the hour or drive you between meetings inside one city. Every booking goes from one city to another, or over a border."] },
    ],
    routesTitle: "Where chauffeurs are asked for", routes: ["riyadh-to-bahrain", "riyadh-to-doha", "riyadh-to-dubai", "riyadh-to-jeddah"],
    faqs: [
      { q: "Can the chauffeur wait and bring me back?", a: "Yes. Choose Return and add how long you will be there. The waiting time is part of the quote." },
      { q: "Can I request a woman driver?", a: "You can ask in the notes. Availability is limited and we confirm it before you accept." },
    ],
  },
  {
    slug: "business-travel", name: "Business travel", short: "Meetings in another city or country, invoiced per trip.", photo: "riyadh-night", photo2: "suv-interior",
    title: "Business travel by private car between Gulf cities", h1: "Business travel by private car between cities",
    description: "Private cars for companies travelling between Riyadh, Jeddah, Dammam, Bahrain, Doha and Dubai. One quote per trip and written confirmation.",
    intro: "Three colleagues, one car, and four quiet hours to prepare. For trips between nearby cities the road often beats the airport, and nobody has to stop working at security.",
    book: "/book?from=riyadh&to=dammam", cta: "Planning a business trip?",
    sections: [
      { h: "One request for the whole visit", p: ["Riyadh to Dammam on Monday, Bahrain on Tuesday, home on Wednesday. Send it as one request with the times in the notes. You get one quote that your finance team can approve in one step."] },
      { h: "Paper your office can file", p: ["Every accepted trip has a printable quotation and, once paid, a receipt with the reference, route and amount. If you need a tax invoice, tell us before you accept, so we can confirm who issues it."] },
      { h: "Visitors and guests", p: ["Give us the guest's name for the sign, the language they speak and who to call if a flight is late. We send you the driver's details, so you can forward them yourself."] },
    ],
    routesTitle: "Often booked for work", routes: ["riyadh-to-dammam", "dammam-to-bahrain", "jeddah-to-yanbu", "riyadh-to-bahrain"],
    faqs: [
      { q: "Can the driver wait during our meeting and take us back?", a: "Yes, when the meeting is in another city. Choose Return and add the waiting time in the notes. We do not provide a car for driving around within one city." },
      { q: "Can we set up a monthly account?", a: "Ask us once you have made a few trips. Until then each trip is quoted and paid on its own." },
    ],
  },
  {
    slug: "family-travel", name: "Family travel", short: "Child seats, extra stops and grandparents, all in one car.", photo: "van", photo2: "taif",
    title: "Family road trips in a private car with driver", h1: "Family travel by private car with driver",
    description: "Private car with driver for families travelling between Saudi cities or across the Gulf. Child seats, flexible stops and vehicles for up to 11 people.",
    intro: "You sit in the back with the children and someone else watches the road. The car is yours for the trip, so it stops when a three-year-old says so.",
    book: "/book", cta: "Travelling with children?",
    sections: [
      { h: "Child seats", p: ["Enter the number of seats in the form and the ages in the notes. A baby seat and a booster are different things, and the right one has to be in the car. The quote confirms them."] },
      { h: "Stops", p: ["On a long drive we expect one every two hours, and they are included. A longer visit, for lunch with relatives or an afternoon somewhere, should be in the request so the driver's time is covered."] },
      { h: "Privacy", p: ["The car is only for your family. No other passengers join on the way. You can ask for a woman driver in the notes. They are few, so we confirm before you accept."] },
    ],
    routesTitle: "Popular with families", routes: ["riyadh-to-al-ahsa", "jeddah-to-taif", "jeddah-to-abha", "riyadh-to-bahrain"],
    faqs: [
      { q: "Which car for two adults and three children?", a: "The family van if two or more of them need child seats. Otherwise the large SUV." },
      { q: "Can we bring a pet?", a: "Ask first. It may be possible in a carrier. Crossing a border with one needs import papers." },
    ],
  },
  {
    slug: "group-transport", name: "Group transport", short: "Minibus or small coach for one private group.", photo: "coaster", photo2: "minibus",
    title: "Private group transport by minibus or small coach", h1: "Private group transport between cities",
    description: "Private minibuses and small coaches with driver for groups of 8 to 20 travelling between Saudi cities or Gulf states. The whole vehicle is yours.",
    intro: "For teams, delegations, extended families and Umrah groups. You book the whole vehicle for people who know each other. We never fill empty seats with strangers.",
    book: "/book?vehicle=minibus", cta: "How many are you?",
    sections: [
      { h: "What we need to know", p: ["Number of people, number of large bags, every pickup address, and the one person who can make decisions on the day. With those four things we can price most groups in one go."] },
      { h: "More than one vehicle", p: ["For more than 20 people we can combine vehicles. They leave together, and the group leader has the phone number of each driver."] },
      { h: "Groups and borders", p: ["Each country may ask for a passenger list in advance. We collect names and document numbers only after you have accepted a quote."] },
    ],
    routesTitle: "Routes groups ask for", routes: ["jeddah-airport-to-makkah", "makkah-to-madinah", "dammam-to-kuwait", "riyadh-to-dammam"],
    faqs: [
      { q: "Is there a shuttle or shared bus?", a: "No. All our transport is private. If you are looking for a single seat, a coach company or the train is the right choice." },
      { q: "How early should a group book?", a: "Ten days for trips inside the Kingdom and a month for cross-border trips or Ramadan." },
    ],
  },
  {
    slug: "umrah-by-road", name: "Umrah by road from the Gulf", short: "From Kuwait, Bahrain, Qatar, the UAE or Jordan to the holy cities.", photo: "makkah", photo2: "madinah-umbrellas",
    title: "Umrah by road from Kuwait, Bahrain, Qatar and the UAE", h1: "Umrah by road from the Gulf and Jordan",
    description: "Private family car to Makkah and Madinah from Kuwait, Bahrain, Doha, Dubai or Amman. Miqat stops, overnight plans and the return trip in one quote.",
    intro: "Families have gone to Umrah by road for generations. What has changed is that you no longer need to be the one behind the wheel.",
    book: "/book?from=kuwait&to=madinah&type=return", cta: "Planning Umrah by road?",
    sections: [
      { h: "Which city first", p: ["From Kuwait and Jordan the natural order is Madinah, then Makkah. From Bahrain, Qatar and the UAE the road through Riyadh reaches Makkah first. Both orders work, and you can come home by the other road."] },
      { h: "Your miqat", p: ["Leaving Madinah it is Dhul Hulaifah. Coming from Riyadh it is Qarn al-Manazil near Taif. The stop is written into the booking, with time to wash, change and pray."] },
      { h: "Nights on the way", p: ["Only the shortest of these trips can be done in a day, and we advise against that too. You book the hotels you like. The driver's own nights are in our price."] },
      { h: "What to arrange yourself", p: ["Entry permission for Saudi Arabia for each traveller, and the Umrah permit through Nusuk. We do not issue or sell either of them."] },
    ],
    routesTitle: "From each country", routes: ["kuwait-to-madinah", "kuwait-to-makkah", "bahrain-to-makkah", "doha-to-makkah", "dubai-to-makkah", "madinah-to-amman"],
    faqs: [
      { q: "Does the same car stay with us for the whole Umrah?", a: "It can wait or come back for the return, and you pay accordingly. It does not drive you around inside Makkah or Madinah, because we do not do local trips." },
      { q: "When should we book for Ramadan?", a: "Six weeks ahead for the last ten nights. The right vehicles with border permits go first." },
    ],
  },
  {
    slug: "return-and-multi-stop", name: "Return and multi-stop trips", short: "Several cities, or there and back, in one booking.", photo: "causeway-road", photo2: "hejaz-station",
    title: "Return and multi-city private car trips", h1: "Return and multi-stop trips by private car",
    description: "Book a return or a tour of several cities as one private trip: Riyadh, Makkah and Madinah, or Dammam, Bahrain and Doha. One vehicle plan, one price.",
    intro: "There and back, a triangle, or five cities in a week. Asked for together, the legs are cheaper to arrange and much easier to keep on time.",
    book: "/book?type=return", cta: "More than one stop?",
    sections: [
      { h: "How to ask for it", p: ["Fill in the form with the first leg. In the notes, list the others as date, from, to and time. Rough times are fine for a price."] },
      { h: "Does the driver wait or go home", p: ["For one night the driver normally stays. For a longer gap it is often cheaper to send the car back and bring one again. We price the better of the two and tell you which."] },
      { h: "Why it helps at borders", p: ["Vehicles are restricted in collecting new passengers in a foreign country. A return with the same passengers avoids that problem, which makes a permitted car easier to find."] },
    ],
    routesTitle: "Good to combine", routes: ["riyadh-to-makkah", "makkah-to-madinah", "riyadh-to-bahrain", "madinah-to-alula"],
    faqs: [
      { q: "Can I change a later leg after we have started?", a: "Usually, if you tell us a day ahead. If it changes the price, you see the new price and agree to it first." },
      { q: "Is there a minimum distance?", a: "Every leg has to go to another city or country. We do not add local rides in between." },
    ],
  },
];
