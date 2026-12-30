import { pageMeta } from "@/lib/seo";
import { ServicesView } from "@/views/lists";

export const metadata = pageMeta("en", "services");
export default function Page() { return <ServicesView locale="en" />; }
