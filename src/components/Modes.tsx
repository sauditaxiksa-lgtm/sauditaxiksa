import { placeName, type Locale } from "@/content/places";
import { planner } from "@/content/planner";
import type { Plan } from "@/lib/plan";

/** Car, plane, train and bus side by side. `mark` puts a label on the one that suits the group. */
export function Modes({ plan, locale, mark, two }: { plan: Plan; locale: Locale; mark?: boolean; two?: boolean }) {
  const t = planner[locale], city = (n: string) => placeName(n, locale);
  const modes: [string, string, boolean][] = [
    [t.car, t.carText, plan.best === "car" || plan.best === "group"],
    [t.plane, plan.flight ? t.planeText(plan.flight.hours, city(plan.flight.from), city(plan.flight.to)) : t.planeNo, plan.best === "plane"],
    [t.train, plan.train ? t.trainText[plan.train.id] + (plan.train.khobar ? t.trainKhobar : "") + t.trainMore : t.trainNo, plan.best === "train"],
    [t.bus, plan.borders.length ? t.busCross : t.busText, false],
  ];
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 ${two ? "" : "lg:grid-cols-4"}`}>
      {modes.map(([name, text, best]) => (
        <li key={name} className={`rounded-xl border p-5 ${mark && best ? "border-2 border-brand" : "border-line"}`}>
          <h3 className="text-xl text-brand">{name}</h3>
          {mark && best && <p className="mt-2 inline-block rounded bg-brand px-2 py-0.5 text-sm text-white">{t.suits}</p>}
          <p className="mt-3 text-soft">{text}</p>
        </li>
      ))}
    </ul>
  );
}
