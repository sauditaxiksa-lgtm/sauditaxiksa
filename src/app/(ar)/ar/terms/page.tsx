import { pageMeta } from "@/lib/seo";
import { TermsView } from "@/views/info";

export const metadata = pageMeta("ar", "terms");
export default function Page() { return <TermsView locale="ar" />; }
