import { pageMeta } from "@/lib/seo";
import { CompareView } from "@/views/compare";

export const metadata = pageMeta("ar", "compare");
export default function Page() { return <CompareView locale="ar" />; }
