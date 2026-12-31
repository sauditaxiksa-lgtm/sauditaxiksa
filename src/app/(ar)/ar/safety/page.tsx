import { pageMeta } from "@/lib/seo";
import { SafetyView } from "@/views/info";

export const metadata = pageMeta("ar", "safety");
export default function Page() { return <SafetyView locale="ar" />; }
