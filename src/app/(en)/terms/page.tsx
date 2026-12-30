import { pageMeta } from "@/lib/seo";
import { TermsView } from "@/views/info";

export const metadata = pageMeta("en", "terms");
export default function Page() { return <TermsView locale="en" />; }
