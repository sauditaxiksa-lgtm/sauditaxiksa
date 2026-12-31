import { pageMeta } from "@/lib/seo";
import { MyBookingView } from "@/views/company";

export const dynamic = "force-dynamic";
export const metadata = pageMeta("en", "myBooking");
export default function Page() { return <MyBookingView locale="en" />; }
