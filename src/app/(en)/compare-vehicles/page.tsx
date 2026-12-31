import { pageMeta } from "@/lib/seo";
import { CompareView } from "@/views/compare";

export const metadata = pageMeta("en", "compare");
export default function Page() { return <CompareView locale="en" />; }
