import { pageMeta } from "@/lib/seo";
import { AboutView } from "@/views/info";

export const metadata = pageMeta("ar", "about");
export default function Page() { return <AboutView locale="ar" />; }
