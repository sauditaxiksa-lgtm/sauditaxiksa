import type { Faq } from "./corridors";
import type { VehicleId } from "./vehicles";

export type VehiclePage = {
  slug: string; id: VehicleId; title: string; h1: string; description: string; intro: string;
  sections: { h: string; p: string[] }[]; good: string[]; not: string[]; routes: string[]; faqs: Faq[];
};
export const vehiclePages: VehiclePage[] = [
  {
    slug: "sedan", id: "sedan", title: "Private sedan with driver for intercity trips", h1: "Sedan with driver",
    description: "Private sedan with driver for one to three people between Saudi cities and to Bahrain or Doha. Toyota Camry, Ford Taurus or similar. Fixed price per car.",
    intro: "The right size for one, two or three people travelling light. It costs the least of the five classes, and on a smooth motorway you give up very little.",
    sections: [
      { h: "How people and bags fit", p: ["Two in the back and one in front, with three large suitcases in the boot. A fourth adult fits, but then two suitcases is the limit. If everyone brings a large bag and a carry-on, take the SUV."] },
      { h: "Where it makes sense", p: ["Up to about five hours of driving. Beyond that, two people are still comfortable, but three will want more room."] },
    ],
    good: ["Business trips with one or two travellers", "Couples", "Airport to another city with light bags"],
    not: ["Families with a pram and several cases", "Two-day journeys with three adults"],
    routes: ["riyadh-to-dammam", "riyadh-to-al-ahsa", "dammam-to-bahrain", "dammam-to-doha"],
    faqs: [
      { q: "Will I get exactly a Camry?", a: "You get that class. The model and plate number are confirmed before pickup. If you need one particular model, say so before you accept the price." },
      { q: "Can a child seat go in a sedan?", a: "Yes, one comfortably and two at a push. Tell us the ages." },
    ],
  },
  {
    slug: "large-suv", id: "suv", title: "Private large SUV with driver: GMC Yukon XL class", h1: "Large SUV with driver",
    description: "Private GMC Yukon XL class SUV with driver for up to six people. The usual choice for Dubai, Doha, Kuwait and long family drives. Fixed price per car.",
    intro: "The car people choose when the drive is long. High, quiet and wide, with room for six people, or for four people and everything they own.",
    sections: [
      { h: "Seats against suitcases", p: ["With all three rows in use, there is space for about six medium cases. With the third row folded, four people can bring as much as they like. Tell us which layout you need."] },
      { h: "On long and mountain roads", p: ["Its weight keeps it steady in the wind on the Kuwait and Al Batha roads, and it has the power for the climbs to Taif and Abha."] },
      { h: "For VIP guests", p: ["It is also the usual car for executives and official guests. Ask for a black vehicle, a named model or a dress code in the notes, and the quote says what the partner can guarantee."] },
    ],
    good: ["Cross-border trips of five hours or more", "Families of four to six", "Executives and guests"],
    not: ["Elderly passengers who find a high step difficult", "Seven people or more"],
    routes: ["riyadh-to-dubai", "riyadh-to-kuwait", "riyadh-to-bahrain", "jeddah-to-abha"],
    faqs: [
      { q: "Is it a Yukon or a Suburban?", a: "Either, or something of the same size. They are close relatives. The quote names the class, and the exact car is confirmed before pickup." },
      { q: "SUV or van for six people?", a: "The van, if you all have luggage or if anyone has trouble with a high step. The SUV, if you prefer a car's comfort at motorway speed." },
    ],
  },
  {
    slug: "family-van", id: "van", title: "Private family van with driver: Hyundai Staria class", h1: "Family van with driver",
    description: "Private Hyundai Staria class van with driver for up to seven people and their bags. Low step, sliding doors, good for Umrah and elderly passengers.",
    intro: "Sliding doors, a low floor and seven proper seats. It is the most practical vehicle we arrange, and the one Umrah families book again.",
    sections: [
      { h: "Easy in and out", p: ["Grandparents can step in without climbing, and children do not swing doors into the next car. On a trip with several stops that matters more than the badge."] },
      { h: "Wheelchairs", p: ["A folded wheelchair fits behind the last row. A person who has to stay in the wheelchair needs an adapted vehicle, which is a separate request and takes longer to find."] },
      { h: "Zamzam and shopping", p: ["People go home from Umrah with more than they brought. Seven people with one large case each is the comfortable limit. If you expect more, travel as six."] },
    ],
    good: ["Umrah families of five to seven", "Elderly passengers", "Two or three child seats side by side"],
    not: ["One or two people, who would pay for empty seats", "Groups of eight or more"],
    routes: ["jeddah-airport-to-makkah", "makkah-to-madinah", "riyadh-to-makkah", "kuwait-to-madinah"],
    faqs: [
      { q: "Is the van shared with other passengers?", a: "Never. It is only for the people on your booking, even if you are three in a van for seven." },
      { q: "Can we eat in the car?", a: "Water and snacks are normally fine. For a meal the driver stops." },
    ],
  },
  {
    slug: "minibus", id: "minibus", title: "Private minibus with driver for 8 to 11 people", h1: "Minibus with driver",
    description: "Private Toyota Hiace class minibus with driver for groups of 8 to 11 between cities and across Gulf borders. One vehicle, one price, no shared seats.",
    intro: "One vehicle for the whole group, so nobody gets separated at a border or waits for the second car at a petrol station.",
    sections: [
      { h: "People or luggage", p: ["Eleven people with one bag each is full. A group of eight with large suitcases is more comfortable. For eleven people on a two-week trip, look at the small coach or ask for a luggage car."] },
      { h: "Crews and teams", p: ["Contractors use it for rotations between cities, sites and airports. One company, one booking, and a list of names if a gate asks for it."] },
      { h: "At the border", p: ["Eleven passports take longer than two. Have everyone's documents and visas checked before you leave. One missing paper holds up the whole vehicle."] },
    ],
    good: ["Extended families and friends", "Project crews", "Small Umrah groups"],
    not: ["Drives of ten hours in one go", "Eleven people with two suitcases each"],
    routes: ["makkah-to-madinah", "jeddah-to-yanbu", "dammam-to-kuwait", "riyadh-to-dammam"],
    faqs: [
      { q: "Can I book one seat in a minibus?", a: "No. We do not sell seats or run shared transport. The whole minibus is booked by one group." },
      { q: "Is it cheaper than two sedans?", a: "Often, and it is simpler too. Ask for both prices if you are eight or fewer." },
    ],
  },
  {
    slug: "small-coach", id: "coaster", title: "Private small coach with driver: Toyota Coaster class", h1: "Small coach with driver",
    description: "Private Toyota Coaster class coach with driver for groups of up to 20: Umrah groups, company events and delegations travelling between cities.",
    intro: "For a group that is too big for a minibus and too small for a full coach. High roof, large windows and everyone in one place.",
    sections: [
      { h: "Give us more notice", p: ["There are fewer of these than there are cars. Ten days is a fair lead time between Saudi cities. For a trip across a border, or in Ramadan, ask a month ahead."] },
      { h: "Roads it cannot take", p: ["Some mountain roads, Al Hada near Taif among them, are not open to large vehicles. We plan the route around that, and the travel time follows the longer road."] },
      { h: "Group leaders", p: ["Send one list with names, passport numbers and phone numbers once the quote is accepted. The driver and the partner work from the same list as you do."] },
    ],
    good: ["Umrah groups of 12 to 20", "Conference and event delegations", "School and university groups"],
    not: ["Last-minute trips", "Narrow streets around hotels near the Haram"],
    routes: ["makkah-to-madinah", "jeddah-airport-to-makkah", "jeddah-airport-to-madinah"],
    faqs: [
      { q: "Can we cross borders in a coach?", a: "Sometimes. Passenger lists and permits are stricter for larger vehicles, so we only quote once the partner confirms it." },
      { q: "Do you have 50-seat coaches?", a: "They are not one of our classes. For more than 20 people, tell us the number and we will say whether several vehicles make sense." },
    ],
  },
];
export const vehiclePath = (id: VehicleId) => `/vehicles/${vehiclePages.find((v) => v.id === id)!.slug}/`;
