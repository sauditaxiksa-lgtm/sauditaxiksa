import { pageMeta } from "@/lib/seo";
import { MyBookingView } from "@/views/company";

export const dynamic = "force-dynamic";
export const metadata = pageMeta("ar", "myBooking");
export default function Page() { return <MyBookingView locale="ar" />; }
