import { pageMeta } from "@/lib/seo";
import { RefundView } from "@/views/info";

export const metadata = pageMeta("ar", "refund");
export default function Page() { return <RefundView locale="ar" />; }
