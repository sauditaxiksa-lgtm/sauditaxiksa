import { content } from "@/content";
import { detailMeta, LocationView } from "@/views/details";

type Props = PageProps<"/ar/locations/[slug]">;
export const dynamicParams = false;
export const generateStaticParams = () => content.ar.locations.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => detailMeta("ar", "location", (await params).slug);
export default async function Page({ params }: Props) { return <LocationView locale="ar" slug={(await params).slug} />; }
