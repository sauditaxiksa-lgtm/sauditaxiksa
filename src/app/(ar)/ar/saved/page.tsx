import { SavedView, savedMeta } from "@/views/saved";

export const metadata = savedMeta("ar");
export default function Page() { return <SavedView locale="ar" />; }
