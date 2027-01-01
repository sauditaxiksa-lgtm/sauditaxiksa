import { pageMeta } from "@/lib/seo";
import { AirportLinksView } from "@/views/airport-links";

export const metadata = pageMeta("en", "airportLinks");
export default function Page() { return <AirportLinksView locale="en" />; }
