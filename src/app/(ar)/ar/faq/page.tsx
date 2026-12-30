import { pageMeta } from "@/lib/seo";
import { FaqView } from "@/views/info";

export const metadata = pageMeta("ar", "faq");
export default function Page() { return <FaqView locale="ar" />; }
