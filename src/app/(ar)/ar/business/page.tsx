import { pageMeta } from "@/lib/seo";
import { BusinessView } from "@/views/company";

export const dynamic = "force-dynamic";
export const metadata = pageMeta("ar", "business");
export default function Page() { return <BusinessView locale="ar" />; }
