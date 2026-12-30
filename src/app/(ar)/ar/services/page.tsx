import { pageMeta } from "@/lib/seo";
import { ServicesView } from "@/views/lists";

export const metadata = pageMeta("ar", "services");
export default function Page() { return <ServicesView locale="ar" />; }
