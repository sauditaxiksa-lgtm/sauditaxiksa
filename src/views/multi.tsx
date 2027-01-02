import { MultiPlanner } from "@/components/MultiPlanner";
import { HeroContact } from "@/components/HeroContact";
import { Crumbs, Faqs, Prose } from "@/components/ui";
import { pages, paths } from "@/content/pages";
import type { Locale } from "@/content/places";
import { tours, tourUi } from "@/content/tours";
import { knownRoutes } from "@/lib/known";
import { TourCards } from "./tours";

export function MultiView({ locale }: { locale: Locale }) {
  const p = pages[locale].multi;
  return (
    <>
      <div className="bg-brand text-white"><div className="wrap pt-10 pb-8">
        <Crumbs items={[[p.crumb, paths.multi]]} locale={locale} />
        <h1 className="mt-5 text-[clamp(2rem,1.4rem+2.3vw,3.1rem)]">{p.h1}</h1><p className="mt-4 max-w-[62ch] text-lg text-white/85">{p.intro}</p>
        <HeroContact locale={locale} solid className="mt-6" />
      </div></div>
      <MultiPlanner locale={locale} known={knownRoutes(locale)} />
      <div className="bg-mist"><div className="wrap grid gap-14 py-16"><Prose sections={p.sections!} /><Faqs title={p.faqTitle!} items={p.faqs!} /></div></div>
      <section className="wrap py-16"><h2 className="h-section mb-6">{tourUi[locale].link}</h2><TourCards locale={locale} list={tours.slice(0, 3)} /></section>
    </>
  );
}
