import { pageMeta } from "@/lib/seo";
import { CrossBorderView } from "@/views/lists";

export const metadata = pageMeta("ar", "crossBorder");
export default function Page() { return <CrossBorderView locale="ar" />; }
