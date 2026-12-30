import { content } from "@/content";
import { detailMeta, ServiceView } from "@/views/details";

type Props = PageProps<"/ar/services/[slug]">;
export const dynamicParams = false;
export const generateStaticParams = () => content.ar.services.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => detailMeta("ar", "service", (await params).slug);
export default async function Page({ params }: Props) { return <ServiceView locale="ar" slug={(await params).slug} />; }
