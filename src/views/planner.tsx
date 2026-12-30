import { TripPlanner } from "@/components/TripPlanner";
import { Crumbs, Faqs, Prose } from "@/components/ui";
import { content } from "@/content";
import { pages, paths } from "@/content/pages";
import { getPlace, type Locale } from "@/content/places";
import type { Known } from "@/lib/plan";

const number = (s: string) => Number(s.replace("¼", ".25").replace("½", ".5").replace("¾", ".75"));
/** Driving times already published on the route pages. */
function knownRoutes(locale: Locale): Known {
  return Object.fromEntries(content.en.routes.map((r) => {
    const m = r.hours.match(/^([\d¼½¾]+) to ([\d¼½¾]+) h/);
    if (!m) throw new Error(`Cannot read the driving time of "${r.slug}": ${r.hours}`);
    return [`${getPlace(r.from)!.node}|${getPlace(r.to)!.node}`, { hours: [number(m[1]), number(m[2])], slug: r.slug, crossing: content[locale].route(r.slug)!.crossing }];
  }));
}

export function PlannerView({ locale }: { locale: Locale }) {
  const p = pages[locale].planner;
  return (
    <>
      <div className="bg-brand text-white"><div className="wrap pt-10 pb-8">
        <Crumbs items={[[p.crumb, paths.planner]]} locale={locale} />
        <h1 className="mt-5 text-[clamp(2rem,1.4rem+2.3vw,3.1rem)]">{p.h1}</h1>
        <p className="mt-4 max-w-[62ch] text-lg text-white/85">{p.intro}</p>
      </div></div>
      <TripPlanner locale={locale} known={knownRoutes(locale)} />
      <div className="bg-mist"><div className="wrap grid gap-14 py-16"><Prose sections={p.sections!} /><Faqs title={p.faqTitle!} items={p.faqs!} /></div></div>
    </>
  );
}
