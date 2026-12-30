import { content } from "@/content";
import { detailMeta, VehicleView } from "@/views/details";

type Props = PageProps<"/vehicles/[slug]">;
export const dynamicParams = false;
export const generateStaticParams = () => content.en.vehiclePages.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => detailMeta("en", "vehiclePage", (await params).slug);
export default async function Page({ params }: Props) { return <VehicleView locale="en" slug={(await params).slug} />; }
