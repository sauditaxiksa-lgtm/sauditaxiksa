import { site } from "@/lib/site";
import { pagesAr } from "./ar/pages";
import type { Faq } from "./corridors";
import type { Locale } from "./places";

export type PageText = { title: string; description: string; crumb: string; h1: string; intro: string; sections?: { h: string; p: string[] }[]; faqTitle?: string; faqs?: Faq[]; cta?: [string, string] };
/** Address of every page that is not one of a list. The Arabic address is the same with /ar in front. */
export const paths = {
  home: "/", book: "/book/", services: "/services/", locations: "/locations/", routes: "/routes/", vehicles: "/vehicles/", crossBorder: "/cross-border/", airports: "/airport-transfers/",
  about: "/about/", faq: "/faq/", contact: "/contact/", photos: "/photo-credits/", terms: "/terms/", privacy: "/privacy-policy/", cancellation: "/cancellation-policy/", refund: "/refund-policy/",
};
export type PageKey = keyof typeof paths;

const pagesEn: Record<PageKey, PageText> = {
  home: { title: "Private transfers in Saudi Arabia, the Gulf and Jordan", description: "Book a private car with driver inside Saudi Arabia or to and from Bahrain, the UAE, Qatar, Kuwait and Jordan. One fixed price per vehicle, sent before you decide.", crumb: "Home", h1: "", intro: "", },
  book: { title: "Book a private transfer", description: "Send your trip and get one fixed price for the whole vehicle. Domestic, airport and cross-border transfers in Saudi Arabia, the Gulf and Jordan.", crumb: "Book a trip", h1: "", intro: "", },
  services: { title: "Private intercity and cross-border transport services", description: "Airport to city, Umrah, business, family and group trips by private car between cities in Saudi Arabia, the Gulf and Jordan. No local rides, no shared seats.", crumb: "Services", h1: "What we arrange", intro: "Different reasons to travel, one way of working: a private car with a driver, from your door in one city to a door in another.",
    cta: ["Tell us the trip","You get one price for the whole vehicle before you decide."], },
  locations: { title: "Cities we serve in Saudi Arabia, the Gulf and Jordan", description: "Private intercity cars from 17 Saudi cities and from Bahrain, Dubai, Abu Dhabi, Doha, Kuwait and Amman. Choose your city to see where you can go.", crumb: "Locations", h1: "Where does your trip start?", intro: "Choose a city to see the trips that leave from it, with distances and pickup advice. We drive from one city to another, never within one.",
    cta: ["Your town is not listed?","Choose the nearest city and write the address in the form. We will check it."], },
  routes: { title: "Private car routes, domestic and cross-border", description: "Compare distance, driving time and border crossing for private transfers between Saudi cities, the Gulf states and Jordan. All routes run both ways.", crumb: "Routes", h1: "Routes", intro: "These have a page of their own because the drive needs explaining. Any other pair of cities can be chosen in the booking form.",
    cta: ["Your route is not here?","Choose any two cities and we will check it."], },
  vehicles: { title: "Vehicle classes: sedan, SUV, van, minibus and coach", description: "Compare the vehicle classes you can book by seats and luggage. Vehicles belong to independent transport partners and are confirmed with a plate number before pickup.", crumb: "Vehicles", h1: "Vehicles, by seats and luggage", intro: "These are classes, not our fleet. The cars belong to independent transport partners. You choose the size, and we confirm the model and plate number before pickup. The photos show an example of each class.",
    cta: ["Not sure what fits?","Tell us how many people and bags, and we recommend one."], },
  crossBorder: { title: "Cross-border private transfers: Saudi Arabia, GCC and Jordan", description: "How private cars cross between Saudi Arabia, Bahrain, the UAE, Qatar, Kuwait and Jordan: permits, borders, car changes and documents, in both directions.", crumb: "Cross-border", h1: "Cross-border private transfers", intro: "Five neighbours, both directions. The driving is simple. Whether a given car may legally carry you across is the part that needs checking, and we do that before we send a price.",
    sections: [
          { h: "The permit decides, not the distance", p: ["A vehicle that carries passengers for money between Gulf states needs an operating card from the country where it is registered. That comes from the unified GCC land-transport law, which member states are bringing into force one by one. Jordan is outside that law and has its own arrangements with each neighbour.", "Before quoting, we ask the partner to confirm the permit for your exact corridor and travel date."] },
          { h: "Same car or a car change", p: ["Some partners may drive you the whole way. Others take you to the border, where a second licensed car continues the trip. Both are normal. Your quote says which one you are getting, and the price covers both cars."] },
          { h: "Why return trips are easier", p: ["As a rule, a foreign vehicle cannot pick up new paying passengers for a trip inside the country it is visiting, and return loads are restricted. One booking for both directions is therefore simpler to arrange than two separate ones."] },
          { h: "Your documents", p: ["Every traveller, children included, needs a passport or GCC national ID and any visa or residency the destination asks for. Visa rules change, so check the official government site for your nationality. A refused entry cannot be fixed by the driver."] },
        ],
    faqTitle: "Cross-border questions", faqs: [
          { q: "Can you guarantee a car on every corridor?", a: "No. Availability depends on which partners hold valid permits on your date. If we cannot find one, we tell you and you owe nothing." },
          { q: "What if a border closes or queues for hours?", a: "The driver waits with you. Your quote states how much border waiting is included and what happens beyond that." },
          { q: "Do you cover Oman?", a: "No. Our coverage is Saudi Arabia, Bahrain, the UAE, Qatar, Kuwait and Jordan." },
        ],
    cta: ["Check your corridor","We confirm the permit first, then the price."], },
  airports: { title: "Airport to city transfers in Saudi Arabia", description: "Private car from Jeddah, Riyadh, Madinah or Dammam Airport to another city, the Gulf or Jordan. No rides within the airport's own city.", crumb: "Airport transfers", h1: "From the airport to another city", intro: "You land in one city and your trip ends in another. Give us the flight number and the address, and the pickup is planned around when you actually land.",
    sections: [
          { h: "Arrivals", p: ["Add the flight number. After you accept the quote, we send the driver's details and the meeting point. Passport control can take well over an hour at busy times, so your quote states how much waiting is included."] },
          { h: "Departures", p: ["We suggest a pickup time from your flight, the distance and the hour of day. If a border lies between you and the airport, that time grows a lot, and we will say so."] },
        ],
    faqTitle: "Airport questions", faqs: [
          { q: "Is meet and greet included?", a: "Tell us if you want the driver inside with a name sign. Some airports restrict it and some partners charge for it, so it is listed separately on your quote." },
          { q: "Can I book for someone else?", a: "Yes. Put the passenger's name and number in the notes, and yours in the contact fields." },
        ],
    cta: ["Landing soon?","Send the flight number and where you are going."], },
  about: { title: "How we work: a booking service, not a taxi company", description: "SaudiTaxiKSA arranges private transfers with independent transport partners in Saudi Arabia, the Gulf and Jordan. Who does what, and what we check first.", crumb: "How we work", h1: "We arrange the trip. A transport partner drives it.", intro: "SaudiTaxiKSA is a booking service for private transfers. We do not own vehicles or employ drivers, and this page explains what that means for you.",
    sections: [
        { h: "What we do for you", p: ["We take your request, find a partner who can carry it out, agree one fixed price and put it in writing. We stay your contact from the first message until you arrive."] },
        { h: "What we carry, and what we do not", p: ["We arrange private cars between cities and across borders. Each vehicle is booked by one party and carries only that party. We do not run shared taxis, sell single seats, rent cars by the hour or do rides inside one city."] },
        { h: "What we ask a partner first", p: ["The company or driver's licence number and its expiry date. The operating permit for the exact corridor, when a border is involved. The vehicle's model, year and insurance. A partner who cannot show these is not assigned to your trip."] },
        { h: "Who is responsible on the road", p: ["The transport partner is the carrier: the vehicle, insurance, driver and permits are theirs. If something goes wrong, contact us first. We know the partner and can act faster than you can from the roadside."] },
        { h: "What we will not do", p: ["We do not promise a car on a corridor before a partner confirms it. We do not publish reviews we did not receive. We do not raise a price after you have accepted it."] },
        { h: "Transport partners", p: ["If you hold a valid passenger transport licence in Saudi Arabia, Bahrain, the UAE, Qatar, Kuwait or Jordan and want to receive trips, contact us with your licence number and the routes you are permitted to run."] },
      ],
    cta: ["Try us with one trip","Asking for a price costs nothing."], },
  faq: { title: "Questions about booking and paying", description: "How prices, payment, changes, luggage, child seats and drivers work when you book a private transfer with SaudiTaxiKSA.", crumb: "Questions", h1: "Questions about booking", intro: "Route and border questions are answered on the route and corridor pages. These are about the booking itself.",
    faqTitle: "Booking and payment", faqs: [
        { q: "Do you do trips inside one city?", a: "No. We only arrange trips to another city or another country. There is no hourly hire and no short taxi service." },
        { q: "Will there be other passengers in the car?", a: "No. The whole vehicle is private to your booking." },
        { q: "Is my request a confirmed booking?", a: "Not yet. It becomes a booking when you accept the price we send you." },
        { q: "What does the price include?", a: "The quote lists it line by line: vehicle, driver, fuel, tolls, waiting time and any car change. If something is not listed, ask before you accept." },
        { q: "Can I cancel and get my money back?", a: "Yes, in full, if you cancel at least 7 days before the trip. After that there is no refund if you cancel. If we or the partner cannot provide the trip, you get your money back whatever the date." },
        { q: "How do I pay?", a: "The quote states the method and timing. The website never asks for card details." },
        { q: "Can I change the time or date?", a: "Contact us with your reference. Before a driver is assigned it is usually simple. Afterwards it depends on the partner." },
        { q: "When do I get the driver's details?", a: "As soon as the partner assigns the driver. They also appear on your trip page, which you can open from the link in our message." },
        { q: "How much luggage can I bring?", a: "Each vehicle class shows the number of large suitcases that fit with all seats in use. Tell us about wheelchairs, prams or sports equipment." },
        { q: "Are child seats available?", a: "Enter the number in the form and the children's ages in the notes. We confirm them on the quote." },
        { q: "What happens to my details?", a: "We use them to price and arrange the trip. A partner sees your name and number only after you accept." },
      ],
    cta: ["Still deciding?","A price does not commit you to anything."], },
  contact: { title: "Contact", description: "Contact SaudiTaxiKSA about a private transfer in Saudi Arabia, the Gulf states or Jordan.", crumb: "Contact", h1: "Contact", intro: "For a price, the booking form is quickest because it asks for everything a partner needs to know.", },
  photos: { title: "Photo credits", description: "Photographers and licences for the pictures used on SaudiTaxiKSA.", crumb: "Photo credits", h1: "Photo credits", intro: "The photographers below shared their work under open licences. We resized the pictures and cropped some of them. On vehicle photos we covered the number plates, along with a notice on one windscreen. Their use here does not mean the photographers endorse this service.", },
  terms: { title: "Terms and conditions", description: "The terms that apply when SaudiTaxiKSA arranges a private transfer with an independent transport partner.", crumb: "Terms and conditions", h1: "Terms and conditions", intro: "Written to be read. Your quote is part of these terms and takes priority where it is more specific.",
    sections: [
    { h: "Our role", p: ["SaudiTaxiKSA is a booking service. The transport itself is carried out by an independent partner, who is the carrier and is responsible for the vehicle, driver, insurance and transport permits."] },
    { h: "Trips we arrange", p: ["We arrange private trips between different cities or countries. The vehicle is reserved for the passengers named by one customer. We do not arrange shared transport, hourly hire or trips within one city, and a request for one may be declined."] },
    { h: "Requests, quotes and bookings", p: ["A request is an enquiry. A quote is a fixed price for the trip described in it, and is open until the date shown. A booking exists once you accept the quote."] },
    { h: "Price", p: ["The price is for the whole vehicle and covers what the quote lists. It changes only if you change the trip, for example with more passengers, another address or extra stops. We agree any change with you first."] },
    { h: "Cancellations and refunds", p: ["You can cancel for a full refund until 7 days before the first pickup. After that there is no refund if you cancel. The cancellation policy and the refund policy give the details and are part of these terms."] },
    { h: "Availability across borders", p: ["Cross-border trips depend on partner permits and on rules set by the countries involved. If a permitted vehicle cannot be provided, we tell you as early as we can and refund anything you paid for the part not provided."] },
    { h: "Your documents", p: ["Each traveller is responsible for valid travel documents, visas and permits, and for complying with customs rules. If entry is refused for these reasons, the trip is treated as carried out up to that point."] },
    { h: "On the day", p: ["Please be at the agreed place on time and reachable by phone. The number of people and bags must match the booking. The driver may refuse a journey that would be unsafe or against the law."] },
    { h: "Delays", p: ["Arrival times are estimates. Traffic, weather, road closures and border queues are outside our control and the partner's. Allow a margin for flights."] },
    { h: "Applicable law", p: ["These terms are governed by the laws of the Kingdom of Saudi Arabia, without removing any consumer protection that applies to you where you live."] },
  ], },
  privacy: { title: "Privacy policy", description: "What personal data SaudiTaxiKSA collects for a booking, who receives it, and how to ask for its correction or deletion.", crumb: "Privacy policy", h1: "Privacy policy", intro: "We collect what is needed to price and arrange your trip, and nothing for advertising.",
    sections: [
    { h: "What we collect", p: ["Your name, phone number and, if you give it, email address. Trip details: places, addresses, dates, passenger and bag counts, flight number and your notes.", "For cross-border trips a partner may need passenger names and travel document numbers. We ask for these only after you accept a quote.", "To stop automated abuse, we store a scrambled form of your internet address for up to a day or so. It cannot be read back."] },
    { h: "Who receives it", p: ["The transport partner assigned to your trip, after you accept the price. Before that, partners see the route, date and group size without your name or number.", "Providers that run our hosting, database and email. Authorities, where the law requires a passenger record or a lawful request is made.", "Partners may be in Saudi Arabia, Bahrain, the UAE, Qatar, Kuwait or Jordan, so data for a cross-border trip leaves the country where you booked."] },
    { h: "WhatsApp", p: ["If you contact us on WhatsApp, that conversation is also subject to WhatsApp's own terms."] },
    { h: "Cookies", p: ["The public website sets no advertising or tracking cookies."] },
    { h: "How long we keep it", p: ["As long as needed to complete the trip, handle questions about it and meet accounting and transport record duties. After that it is deleted or made anonymous."] },
    { h: "Your rights", p: [`Under the Saudi Personal Data Protection Law, and similar laws elsewhere, you can ask for a copy of your data, a correction or its deletion. ${site.email ? `Write to ${site.email}` : "Use the contact page"} with your booking reference.`] },
  ], },
  cancellation: { title: "Cancellation policy", description: "How to cancel or change a private transfer, what it costs and when you are refunded.", crumb: "Cancellation policy", h1: "Cancellation policy", intro: "Cancelling a request or an unaccepted quote is always free. After you accept a price, you can cancel for a full refund until 7 days before the trip.",
    sections: [
    { h: "Before you accept", p: ["Nothing is booked, so there is nothing to cancel. You can ignore the quote or tell us you no longer need it."] },
    { h: "7 days or more before the trip", p: ["Cancel at least 7 days before the first pickup time and you get back everything you paid."] },
    { h: "Less than 7 days before the trip", p: ["There is no refund if you cancel. By then the partner has set aside a vehicle and may have filed border permits.", "If you book a trip that starts in less than 7 days, this applies as soon as you accept the price. We say so next to the accept button."] },
    { h: "Flight delays and cancellations", p: ["Send us the new flight details as soon as you have them. A delay does not cancel the booking. If the flight is cancelled, we first try to move the trip to your new date. If you cancel the trip instead, the 7-day rule applies."] },
    { h: "If we or the partner cancel", p: ["We look for a replacement at the same price. If there is none, you are refunded in full for the part not provided."] },
    { h: "How to cancel", p: ["Contact us with your booking reference. The cancellation counts from the time we receive your message, and we confirm it in writing."] },
  ], },
  refund: { title: "Refund policy", description: "Cancel a private transfer at least 7 days before the trip for a full refund. What applies later, how to ask for a refund and how it is paid.", crumb: "Refund policy", h1: "Refund policy", intro: "Cancel at least 7 days before the trip and you get everything back. After that, there is no refund if you cancel.",
    sections: [
    { h: "If you cancel", p: ["At least 7 days before the first pickup time: you get back everything you paid.", "Less than 7 days before: there is no refund. This also applies if you book a trip that starts in less than 7 days, or if nobody comes to the pickup point."] },
    { h: "If we or the partner cancel", p: ["The 7-day limit does not apply. If we cannot offer a replacement you accept, you get back everything you paid.", "If only part of a booking is provided, for example one leg of a return trip, we refund the part that was not."] },
    { h: "If a border refuses entry", p: ["There is no refund if a traveller is refused entry because of a passport, visa, permit or customs matter on their side."] },
    { h: "If something went wrong on the trip", p: ["Tell us as soon as you can what was different from your quote, such as a smaller vehicle or a missed stop. We check with the partner and tell you in writing what will be refunded and why."] },
    { h: "How to ask", p: ["Contact us with your booking reference and the reason. If you cancel a trip that you have paid for, you do not need to send a separate refund request."] },
    { h: "How it is paid", p: ["Refunds go back by the method you used to pay, where that is possible. We confirm the amount and the expected date in writing. Your bank may need extra days to show it."] },
    { h: "Your legal rights", p: ["This policy does not reduce any right to a refund that consumer law gives you."] },
  ], },
};
export const pages: Record<Locale, Record<PageKey, PageText>> = { en: pagesEn, ar: pagesAr };
