import { content } from "@/content";
import { detailMeta, VehicleView } from "@/views/details";

type Props = PageProps<"/ar/vehicles/[slug]">;
export const dynamicParams = false;
export const generateStaticParams = () => content.ar.vehiclePages.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => detailMeta("ar", "vehiclePage", (await params).slug);
export default async function Page({ params }: Props) { return <VehicleView locale="ar" slug={(await params).slug} />; }
