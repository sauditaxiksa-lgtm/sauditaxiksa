import { pageMeta } from "@/lib/seo";
import { FaqView } from "@/views/info";

export const metadata = pageMeta("en", "faq");
export default function Page() { return <FaqView locale="en" />; }
