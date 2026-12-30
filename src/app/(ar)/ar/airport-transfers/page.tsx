import { pageMeta } from "@/lib/seo";
import { AirportsView } from "@/views/lists";

export const metadata = pageMeta("ar", "airports");
export default function Page() { return <AirportsView locale="ar" />; }
