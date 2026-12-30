/** Arabic text for one page, matched to the English entry by its slug. Sections are [heading, ...paragraphs], questions are [question, answer]. */
export type Sec = [string, ...string[]];
export type Qa = [string, string];
export type RouteAr = { short: string; title: string; h1: string; description: string; intro: string; hours: string; crossing?: string; sections: Sec[]; why: string; faqs: Qa[] };
export type LocationAr = { name: string; title: string; description: string; intro: string; sections: Sec[]; faqs: Qa[] };
export type AirportAr = { city: string; name: string; title: string; description: string; intro: string; sections: Sec[]; faqs: Qa[] };
export type CorridorAr = { name: string; title: string; h1: string; description: string; intro: string; crossings: [string, string][]; sections: Sec[]; faqs: Qa[] };
export type VehicleAr = { title: string; h1: string; description: string; intro: string; sections: Sec[]; good: string[]; not: string[]; faqs: Qa[] };
export type ServiceAr = { name: string; short: string; title: string; h1: string; description: string; intro: string; cta: string; sections: Sec[]; routesTitle: string; faqs: Qa[] };
