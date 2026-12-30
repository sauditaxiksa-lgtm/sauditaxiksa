import { ReviewsView, reviewsMeta } from "@/views/reviews";

// Read from the database on each visit, so a published review shows at once.
export const dynamic = "force-dynamic";
export const generateMetadata = () => reviewsMeta("ar");
export default function Page() { return <ReviewsView locale="ar" />; }
