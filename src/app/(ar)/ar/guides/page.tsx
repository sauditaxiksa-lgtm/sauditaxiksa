import { pageMeta } from "@/lib/seo";
import { GuidesView } from "@/views/guides";

export const metadata = pageMeta("ar", "guides");
export default function Page() { return <GuidesView locale="ar" />; }
