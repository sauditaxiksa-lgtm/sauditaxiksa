import { content } from "@/content";
import { detailMeta, AirportView } from "@/views/details";

type Props = PageProps<"/ar/airport-transfers/[slug]">;
export const dynamicParams = false;
export const generateStaticParams = () => content.ar.airports.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => detailMeta("ar", "airport", (await params).slug);
export default async function Page({ params }: Props) { return <AirportView locale="ar" slug={(await params).slug} />; }
