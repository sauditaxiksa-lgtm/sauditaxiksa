import { pageMeta } from "@/lib/seo";
import { BusinessView } from "@/views/company";

export const dynamic = "force-dynamic";
export const metadata = pageMeta("en", "business");
export default function Page() { return <BusinessView locale="en" />; }
