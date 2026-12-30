import { pageMeta } from "@/lib/seo";
import { RoutesView } from "@/views/lists";

export const metadata = pageMeta("en", "routes");
export default function Page() { return <RoutesView locale="en" />; }
