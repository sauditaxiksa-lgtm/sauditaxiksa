import { content } from "@/content";
import { detailMeta, LocationView } from "@/views/details";

type Props = PageProps<"/locations/[slug]">;
export const dynamicParams = false;
export const generateStaticParams = () => content.en.locations.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => detailMeta("en", "location", (await params).slug);
export default async function Page({ params }: Props) { return <LocationView locale="en" slug={(await params).slug} />; }
