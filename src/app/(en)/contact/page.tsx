import { pageMeta } from "@/lib/seo";
import { ContactView } from "@/views/info";

export const metadata = pageMeta("en", "contact");
export default function Page() { return <ContactView locale="en" />; }
