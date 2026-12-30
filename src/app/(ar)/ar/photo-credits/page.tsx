import { pageMeta } from "@/lib/seo";
import { PhotosView } from "@/views/info";

export const metadata = pageMeta("ar", "photos");
export default function Page() { return <PhotosView locale="ar" />; }
