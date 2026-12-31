import { moreAirports } from "./airports-more";
import type { Faq } from "./corridors";
export type Airport = {
  /** Only the regional airports have one. The main four stand on their own. */ region?: "west" | "north" | "centre" | "south";
  slug: string; code: string; placeId: string; city: string; name: string; title: string; description: string; intro: string;
  sections: { h: string; p: string[] }[]; to: string[]; faqs: Faq[];
};
/** Pickups here always go on to another city or country, never to a hotel in the airport's own city. */
export const airports: Airport[] = [
  {
    slug: "jeddah", code: "JED", placeId: "jed", city: "Jeddah", name: "King Abdulaziz International Airport",
    title: "Jeddah Airport (JED) to Makkah, Madinah and Taif by car",
    description: "Private car from Jeddah Airport to Makkah, Madinah, Taif, Yanbu and other cities. Terminal advice, flight tracking and one price per vehicle.",
    intro: "Three separate terminal areas, miles apart by road. Getting the right one is most of the job. From there we take you on to your city.",
    sections: [
      { h: "Where you will be met", p: ["Terminal 1 handles most scheduled flights, the North Terminal a smaller group of foreign airlines, and the Hajj Terminal pilgrim charters. We take the terminal from your flight number and send the exact meeting point with the driver's details."] },
      { h: "Straight to the holy cities", p: ["Makkah is just over an hour away and Madinah a little over four. If you land late and are going to Madinah, think about a night near the airport first. We can price both."] },
      { h: "Flying home from Jeddah", p: ["Tell us the flight and we work backwards from it. For an international departure we aim to have you at the terminal at least three hours before, and earlier in Ramadan."] },
    ],
    to: ["makkah", "taif", "madinah", "yanbu", "alula", "abha", "jazan"],
    faqs: [
      { q: "What if my flight is late?", a: "Add the flight number when you book. The pickup is planned around the actual landing, and your quote states how much waiting is included." },
      { q: "Can you take me to a hotel in Jeddah?", a: "No, that is a local ride. Airport taxis and apps cover it well. We take over when you travel on to another city." },
      { q: "Do you meet pilgrims at the Hajj Terminal?", a: "We can request it. Access there is controlled in season, so your group organiser may need to meet you first." },
    ],
  },
  {
    slug: "riyadh", code: "RUH", placeId: "ruh", city: "Riyadh", name: "King Khalid International Airport",
    title: "Riyadh Airport (RUH) to other cities by private car",
    description: "Private car from Riyadh Airport to Qassim, Al Ahsa, Dammam, Bahrain, Doha and Makkah. For arrivals whose journey does not end in Riyadh.",
    intro: "The airport is north of the city with its own link to the main roads, so you can land in Riyadh and be on your way to another city without ever entering the traffic.",
    sections: [
      { h: "Landing here for another city", p: ["Riyadh often has the better flight, even if you are going to Qassim, Al Ahsa or Dammam. A car waiting at arrivals saves you a connection and the hours between."] },
      { h: "Domestic or international terminal", p: ["Airlines have moved between terminals here more than once. Check your boarding pass on the day of departure, and send us the flight number on arrival so nobody relies on an old list."] },
      { h: "Several people, several flights", p: ["For arrivals on one day going to the same city, send one request with the flight list in the notes. You get a single quote and one reference."] },
    ],
    to: ["qassim", "alahsa", "dammam", "hail", "manama", "doha", "makkah"],
    faqs: [
      { q: "Do you go to hotels in Riyadh?", a: "No. We only drive from the airport to another city or country. For Olaya, KAFD or Diriyah use an airport taxi, an app or the metro." },
      { q: "Can we stop in the city for a meeting first?", a: "One stop on the way out can be added when the trip ends in another city. Put the address and the length of the stop in the notes." },
    ],
  },
  {
    slug: "madinah", code: "MED", placeId: "med", city: "Madinah", name: "Prince Mohammad bin Abdulaziz Airport",
    title: "Madinah Airport (MED) to Makkah, AlUla and Yanbu by car",
    description: "Private car from Madinah Airport to Makkah with a miqat stop, or to AlUla, Yanbu, Tabuk and Hail. Good for pilgrims and visitors to Hegra.",
    intro: "Small, calm and quick to leave. It is also the most useful airport in the Kingdom for AlUla, and a good one for pilgrims going straight to Makkah.",
    sections: [
      { h: "Directly to Makkah", p: ["You pass Dhul Hulaifah on the way, which is the miqat for people coming from Madinah. Tell us you are going for Umrah, and the stop is part of the plan."] },
      { h: "On to AlUla", p: ["Many visitors fly to Madinah because it has more flights than AlUla. The drive takes about four hours. Land before noon if you want to arrive in daylight."] },
      { h: "Travelling with elderly parents", p: ["Mention a wheelchair, folded or occupied, in your notes. It changes which vehicle we request, and it is much harder to fix at the kerb."] },
    ],
    to: ["makkah", "alula", "yanbu", "jeddah", "hail", "qassim", "tabuk"],
    faqs: [
      { q: "Can you take us to our hotel near the Prophet's Mosque?", a: "No. The hotels are in the same city, about 20 km away, and we do not do local rides. Taxis are easy to find at the terminal. Book us for the onward trip to Makkah or Jeddah." },
      { q: "Can we land in Madinah and fly home from Jeddah?", a: "Yes, it is a popular plan. Book Madinah to Makkah and Makkah to Jeddah Airport together." },
    ],
  },
  {
    slug: "dammam", code: "DMM", placeId: "dmm", city: "Dammam", name: "King Fahd International Airport",
    title: "Dammam Airport (DMM) to Bahrain, Jubail and Al Ahsa by car",
    description: "Private car from King Fahd International Airport to Bahrain, Jubail, Al Ahsa, Riyadh, Doha and Kuwait. Border-ready vehicles, one price per car.",
    intro: "One airport for the entire Eastern Province, set far outside the cities. For many passengers it is really the airport for Jubail, Al Ahsa or Bahrain.",
    sections: [
      { h: "Landing here for Bahrain", p: ["Flying into Dammam and driving over is common when Bahrain fares are high. You clear Saudi immigration first, then both sides of the causeway, so you need entry permission for both countries."] },
      { h: "Industrial sites", p: ["Drivers cannot enter Jubail Industrial City plants or Aramco compounds without a pass. Tell us the gate number and who is receiving you, and the drop-off is planned for the gate."] },
      { h: "Crew arrivals", p: ["For teams landing on different flights we agree one meeting point and one departure time. Send the list of flights with the request."] },
    ],
    to: ["manama", "jubail", "alahsa", "riyadh", "doha", "kuwait"],
    faqs: [
      { q: "Do you drive to Dammam city or Al Khobar?", a: "No. We treat those as local rides. Use an airport taxi or an app. Al Khobar residents can book us for Bahrain, Riyadh and other cities." },
      { q: "Do you cover shift changes for crews?", a: "Yes, minibuses and small coaches can be arranged privately for one company. Send the crew size and rotation dates in your request." },
    ],
  },
  ...moreAirports,
];
