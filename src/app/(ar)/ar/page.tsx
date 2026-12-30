import { Home } from "@/components/Home";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("ar", "home");
export default function Page() { return <Home locale="ar" />; }
