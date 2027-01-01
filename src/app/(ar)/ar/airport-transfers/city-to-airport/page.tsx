import { pageMeta } from "@/lib/seo";
import { CityToAirportView } from "@/views/city-to-airport";

export const metadata = pageMeta("ar", "toAirport");
export default function Page() { return <CityToAirportView locale="ar" />; }
