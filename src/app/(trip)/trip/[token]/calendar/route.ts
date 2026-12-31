import { getBookingByToken } from "@/lib/bookings";
import { calendarFile } from "@/lib/calendar";

/** The trip as a calendar file, which phones and computers open in their own calendar. */
export async function GET(_: Request, { params }: { params: Promise<{ token: string }> }) {
  const b = await getBookingByToken((await params).token);
  if (!b || !["confirmed", "assigned"].includes(b.status)) return new Response("Not found", { status: 404 });
  return new Response(calendarFile(b), { headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": `attachment; filename="${b.ref}.ics"`, "Cache-Control": "private, no-store" } });
}
