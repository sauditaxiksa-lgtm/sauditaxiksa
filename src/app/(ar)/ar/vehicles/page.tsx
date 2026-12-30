import { pageMeta } from "@/lib/seo";
import { VehiclesView } from "@/views/lists";

export const metadata = pageMeta("ar", "vehicles");
export default function Page() { return <VehiclesView locale="ar" />; }
