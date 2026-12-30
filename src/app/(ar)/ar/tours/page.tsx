import { pageMeta } from "@/lib/seo";
import { ToursView } from "@/views/tours";

export const metadata = pageMeta("ar", "tours");
export default function Page() { return <ToursView locale="ar" />; }
