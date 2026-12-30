import { pageMeta } from "@/lib/seo";
import { RefundView } from "@/views/info";

export const metadata = pageMeta("en", "refund");
export default function Page() { return <RefundView locale="en" />; }
