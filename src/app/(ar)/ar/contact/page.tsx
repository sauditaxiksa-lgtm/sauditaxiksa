import { pageMeta } from "@/lib/seo";
import { ContactView } from "@/views/info";

export const metadata = pageMeta("ar", "contact");
export default function Page() { return <ContactView locale="ar" />; }
