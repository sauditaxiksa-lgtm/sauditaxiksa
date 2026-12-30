import { pageMeta } from "@/lib/seo";
import { PlannerView } from "@/views/planner";

export const metadata = pageMeta("en", "planner");
export default function Page() { return <PlannerView locale="en" />; }
