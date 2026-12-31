import { pageMeta } from "@/lib/seo";
import { AccessibilityView } from "@/views/info";

export const metadata = pageMeta("en", "accessibility");
export default function Page() { return <AccessibilityView locale="en" />; }
