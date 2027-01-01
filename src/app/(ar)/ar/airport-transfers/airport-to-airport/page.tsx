import { pageMeta } from "@/lib/seo";
import { AirportLinksView } from "@/views/airport-links";

export const metadata = pageMeta("ar", "airportLinks");
export default function Page() { return <AirportLinksView locale="ar" />; }
