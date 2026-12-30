import { content } from "@/content";
import { detailMeta, AirportView } from "@/views/details";

type Props = PageProps<"/airport-transfers/[slug]">;
export const dynamicParams = false;
export const generateStaticParams = () => content.en.airports.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => detailMeta("en", "airport", (await params).slug);
export default async function Page({ params }: Props) { return <AirportView locale="en" slug={(await params).slug} />; }
