import { pageMeta } from "@/lib/seo";
import { FlightAndCarView } from "@/views/flight-and-car";

export const metadata = pageMeta("ar", "flightAndCar");
export default function Page() { return <FlightAndCarView locale="ar" />; }
