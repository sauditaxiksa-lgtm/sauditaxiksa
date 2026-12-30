import { pageMeta } from "@/lib/seo";
import { LocationsView } from "@/views/lists";

export const metadata = pageMeta("en", "locations");
export default function Page() { return <LocationsView locale="en" />; }
