export type Faq = { q: string; a: string };
export type Corridor = {
  slug: string; name: string; title: string; h1: string; description: string; intro: string;
  crossings: { name: string; note: string }[];
  sections: { h: string; p: string[] }[];
  faqs: Faq[];
  /** Default selection for the booking link. */
  from: string; to: string;
};

export const corridors: Corridor[] = [
  {
    slug: "saudi-bahrain", name: "Saudi Arabia ⇄ Bahrain", from: "dammam", to: "manama",
    title: "Saudi Arabia to Bahrain taxi and private car", h1: "Private taxi from Saudi Arabia to Bahrain",
    description: "Private cars between Riyadh, Dammam, Al Khobar and Bahrain over the King Fahd Causeway. How the 2026 taxi rules work and what to have ready.",
    intro: "One bridge, one border post in the middle of it, and the shortest cross-border drive in the Gulf. Al Khobar to Manama is under an hour of driving when the causeway is clear.",
    crossings: [{ name: "King Fahd Causeway", note: "Both countries' passport and customs checks are on the island at the middle of the bridge. There is a toll." }],
    sections: [
      { h: "What changed in September 2026", p: [
        "Since 6 September 2026, officially licensed taxis from both countries may carry passengers across the causeway. Bahrain's Ministry of Transportation and Telecommunications announced it together with the Saudi Transport General Authority. Vehicles can be no more than five years old.",
        "The permission belongs to the licensed vehicle, not to the website you book through. We make sure the vehicle has that permission before we confirm your trip." ] },
      { h: "Saudi Arabia to Bahrain", p: [
        "Most trips start in Dammam, Al Khobar or Riyadh. Travellers landing at Dammam Airport and continuing to Manama should add their flight number, because the pickup time has to follow the landing rather than the timetable." ] },
      { h: "Bahrain to Saudi Arabia", p: [
        "Cars are not free to collect new passengers in the other country, so a trip that starts in Manama may need a Bahrain-registered vehicle, or a Saudi one booked as a return. Tell us the starting side and we arrange it from there." ] },
      { h: "When the causeway is slow", p: [
        "Thursday evening towards Bahrain, and Saturday night back to Saudi Arabia, are the classic queues. Eid and school holidays are heavier still. For a flight from Bahrain Airport, leave a wide margin." ] },
    ],
    faqs: [
      { q: "Do I stay in the same car across the causeway?", a: "Normally yes, if the vehicle is permitted to cross. If your trip needs a change of car, we tell you before you accept the quote." },
      { q: "Is the causeway toll included?", a: "Your quote says so in writing. When the toll is priced in, there is nothing to settle on the bridge." },
    ],
  },
  {
    slug: "saudi-uae", name: "Saudi Arabia ⇄ UAE", from: "riyadh", to: "dubai",
    title: "Saudi Arabia to Dubai and UAE taxi, private car", h1: "Private taxi from Saudi Arabia to Dubai and Abu Dhabi",
    description: "Private transfers between Riyadh, Jeddah, Dammam and Dubai or Abu Dhabi through Al Batha and Al Ghuwaifat. Driving times, border steps and vehicle advice.",
    intro: "A full day on the road from Riyadh and close to two from Jeddah. People choose it for luggage, family groups, pets or because they simply do not want to fly.",
    crossings: [{ name: "Al Batha – Al Ghuwaifat", note: "The land crossing between the two countries, around four hours by road from Dubai." }],
    sections: [
      { h: "Saudi Arabia to the UAE", p: [
        "From Riyadh the road runs south-east through Al Kharj or Al Ahsa and then across long, empty desert stretches to Al Batha. After the border it is a straight motorway to Abu Dhabi and on to Dubai.",
        "Abu Dhabi comes first. If your party is splitting between the two cities, add the stop to your request so it is priced once." ] },
      { h: "UAE to Saudi Arabia", p: [
        "Leaving early from Dubai puts the border in the late morning and Riyadh in the evening. Visitors need a Saudi visa or residency before they set out. A GCC resident in the UAE should check eligibility for a Saudi eVisa well ahead of the trip." ] },
      { h: "One car or two", p: [
        "Not every vehicle may carry paying passengers in both countries. Depending on the permits, you either keep the same car throughout or change to a second one at the border. The quote states which, so you can plan for the luggage." ] },
    ],
    faqs: [
      { q: "Can we continue from the UAE to Oman?", a: "No. We do not arrange trips to or from Oman." },
      { q: "Will one driver do the whole journey?", a: "Riyadh to Dubai is long enough that rest matters. We plan how the driving is covered, and on Jeddah to Dubai we recommend an overnight stop." },
    ],
  },
  {
    slug: "saudi-qatar", name: "Saudi Arabia ⇄ Qatar", from: "riyadh", to: "doha",
    title: "Saudi Arabia to Qatar taxi and private car", h1: "Private taxi from Saudi Arabia to Qatar",
    description: "Private cars between Riyadh, Dammam, Al Ahsa and Doha through the Salwa and Abu Samra crossing. Route, entry steps and vehicle advice.",
    intro: "Qatar has a single land border, and it is with Saudi Arabia. Every road trip to Doha passes through Salwa, whichever city you start from.",
    crossings: [{ name: "Salwa – Abu Samra", note: "Qatar's only land crossing, about an hour and a half from central Doha." }],
    sections: [
      { h: "Saudi Arabia to Qatar", p: [
        "Al Ahsa is the nearest large Saudi city, so a trip from Hofuf is roughly half the distance of one from Riyadh. Dammam passengers have a direct road to Salwa and do not need to go through Hofuf.",
        "Qatar runs its own visitor entry system and asks for some details in advance. Complete it before departure: mobile coverage near the crossing is not something to rely on." ] },
      { h: "Qatar to Saudi Arabia", p: [
        "For Doha residents the usual destinations are Al Ahsa, Riyadh and, for Umrah, Makkah and Madinah. Umrah by road from Doha is about 1,450 km each way. We suggest a night in Riyadh." ] },
      { h: "Travelling on to another Gulf state", p: [
        "Doha to Bahrain or the UAE also runs through Saudi territory. Each traveller needs permission to enter Saudi Arabia even if they never leave the car." ] },
    ],
    faqs: [
      { q: "Is there a direct road from Qatar to Bahrain?", a: "No. The drive goes through Salwa, eastern Saudi Arabia and the King Fahd Causeway, which means two borders." },
      { q: "Can the car take us to Hamad International Airport?", a: "Yes, if the vehicle's permission covers it. Tell us the flight time and we work back from it with border time included." },
    ],
  },
  {
    slug: "saudi-kuwait", name: "Saudi Arabia ⇄ Kuwait", from: "riyadh", to: "kuwait",
    title: "Saudi Arabia to Kuwait taxi and private car", h1: "Private taxi from Saudi Arabia to Kuwait",
    description: "Private cars between Riyadh, Dammam, Jubail and Kuwait City. Which of the two crossings to use, and how to plan Umrah by road from Kuwait.",
    intro: "Kuwait has two crossings into Saudi Arabia, and the right one depends on where you start. Picking the wrong one can add hours.",
    crossings: [
      { name: "Al Khafji – Al Nuwaiseeb", note: "The coastal crossing. Best for Jubail, Dammam, Al Khobar and Bahrain." },
      { name: "Al Ruqi – Al Salmi", note: "The western crossing. Used for Hafar Al Batin, Qassim and trips towards Madinah." },
    ],
    sections: [
      { h: "Saudi Arabia to Kuwait", p: [
        "The coastal road from Dammam passes Jubail and Al Khafji and takes about four and a half hours. From Riyadh, the driver chooses the crossing on the day according to the queues." ] },
      { h: "Kuwait to Saudi Arabia", p: [
        "Families from Kuwait often drive to Madinah first, then Makkah, and return by the same road. Booking the legs together matters here, because the vehicle that brings you in may not be allowed to take unrelated passengers home." ] },
      { h: "Seasonal pressure", p: [
        "Both crossings are busiest at the start and end of Ramadan, the two Eids and the spring camping season. Ask early for vans and minibuses, which run out first." ] },
    ],
    faqs: [
      { q: "How long is Kuwait to Makkah by car?", a: "About 1,500 km, so 15 to 16 hours of driving. We recommend breaking it in Qassim or Riyadh." },
      { q: "Which crossing will we use?", a: "The quote names it, and the driver may switch on the day if the other one is moving faster." },
    ],
  },
  {
    slug: "saudi-jordan", name: "Saudi Arabia ⇄ Jordan", from: "madinah", to: "amman",
    title: "Saudi Arabia to Jordan taxi and private car", h1: "Private taxi from Saudi Arabia to Jordan",
    description: "Private cars between Madinah, Jeddah, Tabuk and Amman through Halat Ammar, Al Haditha or Durra. Different rules from the GCC, explained plainly.",
    intro: "Jordan is outside the GCC, so its vehicle permits and entry rules are separate from those between Gulf states. We treat every Jordan trip as a checked, individual booking.",
    crossings: [
      { name: "Halat Ammar – Al Mudawwara", note: "For Tabuk, Madinah, Jeddah and Makkah." },
      { name: "Al Haditha – Al Omari", note: "For Hail, Qassim, Riyadh and the Eastern Province." },
      { name: "Durra", note: "The Red Sea crossing near Haql, for Aqaba." },
    ],
    sections: [
      { h: "Saudi Arabia to Jordan", p: [
        "Tabuk is the gateway: the border is about 100 km north of it. From there the Desert Highway climbs past Ma'an to Amman, with turn-offs for Petra and Wadi Rum if you want to stop." ] },
      { h: "Jordan to Saudi Arabia", p: [
        "Most requests are for Madinah and Makkah. Travellers from Amman should have the Saudi visa or Umrah permit issued before leaving, since it cannot be assumed that anything will be granted at the crossing." ] },
      { h: "Why availability is tighter", p: [
        "The unified land-transport law agreed between Gulf states does not cover Jordan. Trips depend on bilateral arrangements and need specific approval, so allow several days for us to confirm a vehicle." ] },
    ],
    faqs: [
      { q: "Can we stop in Petra or Aqaba?", a: "Usually. Add it to the trip notes: Aqaba uses a different crossing from Amman, which changes the route and the price." },
      { q: "How early should we book?", a: "At least a week ahead where possible. Permits and drivers with the right papers are limited on this corridor." },
    ],
  },
  {
    slug: "gcc-to-gcc", name: "Between Gulf states and Jordan", from: "dubai", to: "doha",
    title: "GCC taxi: private cars between Gulf states", h1: "Private taxi between GCC countries and Jordan",
    description: "UAE to Qatar, Bahrain to Kuwait, Jordan to the UAE and other trips that cross Saudi Arabia. Available on request, with permits checked first.",
    intro: "Look at a map and nearly every one of these trips drives through Saudi Arabia. That means two borders, three countries and a permit question we have to answer before quoting.",
    crossings: [{ name: "Two crossings per trip", note: "One into Saudi Arabia and one out of it. The pair depends on your start and end." }],
    sections: [
      { h: "UAE and Qatar", p: ["Dubai to Doha enters Saudi Arabia at Al Batha and leaves at Salwa. The Saudi section is short, but all travellers still need permission to enter the Kingdom."] },
      { h: "Bahrain with Kuwait, Qatar or the UAE", p: ["Everything by road from Bahrain begins on the King Fahd Causeway. Kuwait is then north along the coast; Qatar and the UAE are south towards Salwa and Al Batha."] },
      { h: "Jordan with the Gulf", p: ["Amman to Dubai is roughly 2,500 km. It is possible, but it is a two or three day journey, and flying is the better answer for most people. We say so when it is."] },
      { h: "Why these are on request", p: ["A vehicle registered in one Gulf state cannot freely carry paying passengers between two others. We only quote once we have confirmed that the exact trip is permitted."] },
    ],
    faqs: [
      { q: "Do I need a Saudi visa just to pass through?", a: "Unless you are a GCC national, plan on needing a valid Saudi visa or transit permission. Check with the Saudi authorities for your nationality before booking." },
      { q: "Do you cover Oman?", a: "No, we do not arrange trips to, from or through Oman." },
    ],
  },
];
/** The page that covers trips between two countries. */
export const corridorFor = (a: string, b: string) => {
  const other = a === "SA" ? b : b === "SA" ? a : "";
  const slug = ({ BH: "saudi-bahrain", AE: "saudi-uae", QA: "saudi-qatar", KW: "saudi-kuwait", JO: "saudi-jordan" } as Record<string, string>)[other] ?? "gcc-to-gcc";
  return corridors.find((c) => c.slug === slug)!;
};
