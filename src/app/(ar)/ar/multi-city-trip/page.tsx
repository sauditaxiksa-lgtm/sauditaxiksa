import { pageMeta } from "@/lib/seo";
import { MultiView } from "@/views/multi";

export const metadata = pageMeta("ar", "multi");
export default function Page() { return <MultiView locale="ar" />; }
