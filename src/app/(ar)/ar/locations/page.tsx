import { pageMeta } from "@/lib/seo";
import { LocationsView } from "@/views/lists";

export const metadata = pageMeta("ar", "locations");
export default function Page() { return <LocationsView locale="ar" />; }
