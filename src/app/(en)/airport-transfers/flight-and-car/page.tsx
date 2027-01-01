import { pageMeta } from "@/lib/seo";
import { FlightAndCarView } from "@/views/flight-and-car";

export const metadata = pageMeta("en", "flightAndCar");
export default function Page() { return <FlightAndCarView locale="en" />; }
