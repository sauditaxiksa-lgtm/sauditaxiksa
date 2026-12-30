import { pageMeta } from "@/lib/seo";
import { CrossBorderView } from "@/views/lists";

export const metadata = pageMeta("en", "crossBorder");
export default function Page() { return <CrossBorderView locale="en" />; }
