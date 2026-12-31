import { SavedView, savedMeta } from "@/views/saved";

export const metadata = savedMeta("en");
export default function Page() { return <SavedView locale="en" />; }
