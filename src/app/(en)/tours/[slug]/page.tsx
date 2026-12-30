import { tours } from "@/content/tours";
import { tourMeta, TourView } from "@/views/tours";

type Props = PageProps<"/tours/[slug]">;
export const dynamicParams = false;
export const generateStaticParams = () => tours.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => tourMeta("en", (await params).slug);
export default async function Page({ params }: Props) { return <TourView locale="en" slug={(await params).slug} />; }
