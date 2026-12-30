import { pageMeta } from "@/lib/seo";
import { PlannerView } from "@/views/planner";

export const metadata = pageMeta("ar", "planner");
export default function Page() { return <PlannerView locale="ar" />; }
