import { tours } from "@/content/tours";
import { tourMeta, TourView } from "@/views/tours";

type Props = PageProps<"/ar/tours/[slug]">;
export const dynamicParams = false;
export const generateStaticParams = () => tours.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => tourMeta("ar", (await params).slug);
export default async function Page({ params }: Props) { return <TourView locale="ar" slug={(await params).slug} />; }
