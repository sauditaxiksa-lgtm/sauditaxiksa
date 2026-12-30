import { pageMeta } from "@/lib/seo";
import { AboutView } from "@/views/info";

export const metadata = pageMeta("en", "about");
export default function Page() { return <AboutView locale="en" />; }
