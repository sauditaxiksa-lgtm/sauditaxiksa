import { pageMeta } from "@/lib/seo";
import { VehiclesView } from "@/views/lists";

export const metadata = pageMeta("en", "vehicles");
export default function Page() { return <VehiclesView locale="en" />; }
