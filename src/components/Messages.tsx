import type { TripMessage } from "@/lib/trip-messages";

/** A conversation about one booking. `mine` is the side of whoever is reading. */
export function Messages({ list, mine, names, locale }: { list: TripMessage[]; mine: TripMessage["sender"]; names: Record<TripMessage["sender"], string>; locale: "en" | "ar" }) {
  const when = (at: string) => new Date(at).toLocaleString(locale === "ar" ? "ar-u-nu-latn-ca-gregory" : "en-GB", { timeZone: "Asia/Riyadh", dateStyle: "medium", timeStyle: "short" });
  return (
    <ol className="grid gap-3">
      {list.map((m) => (
        <li key={m.id} className={`max-w-[85%] rounded-xl px-4 py-3 ${m.sender === mine ? "justify-self-end bg-brand text-white" : "justify-self-start bg-mist"}`}>
          <p className={`text-sm ${m.sender === mine ? "text-white/80" : "text-soft"}`}><bdi>{names[m.sender]}</bdi> <time dateTime={m.at} className="ms-2 inline-block">{when(m.at)}</time></p>
          <p dir="auto" className="mt-1 whitespace-pre-line break-words">{m.text}</p>
        </li>
      ))}
    </ol>
  );
}
