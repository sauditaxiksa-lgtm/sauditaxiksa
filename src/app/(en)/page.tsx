import { Home } from "@/components/Home";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("en", "home");
export default function Page() { return <Home locale="en" />; }
