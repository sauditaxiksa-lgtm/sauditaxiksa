import { pageMeta } from "@/lib/seo";
import { PrivacyView } from "@/views/info";

export const metadata = pageMeta("ar", "privacy");
export default function Page() { return <PrivacyView locale="ar" />; }
