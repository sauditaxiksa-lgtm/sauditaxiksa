import { pageMeta } from "@/lib/seo";
import { CancellationView } from "@/views/info";

export const metadata = pageMeta("en", "cancellation");
export default function Page() { return <CancellationView locale="en" />; }
