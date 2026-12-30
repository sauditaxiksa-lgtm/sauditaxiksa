import { pageMeta } from "@/lib/seo";
import { CancellationView } from "@/views/info";

export const metadata = pageMeta("ar", "cancellation");
export default function Page() { return <CancellationView locale="ar" />; }
