import { pageMeta } from "@/lib/seo";
import { GuidesView } from "@/views/guides";

export const metadata = pageMeta("en", "guides");
export default function Page() { return <GuidesView locale="en" />; }
