import { getPlace } from "./places";

// Apart from the tour texts, so that the booking form does not carry them to the browser.
/** The cities in order for a chosen starting point. */
export const legsOf = (t: { via: string[] }, start: string) => [start, ...t.via, start];
/** Whether a round trip still follows the plan: same main city, and a start that is not one of the stops. */
export const planFits = (t: { via: string[]; to: string }, from: string, to: string) => t.to === to && !!getPlace(from) && !t.via.includes(getPlace(from)!.node);
