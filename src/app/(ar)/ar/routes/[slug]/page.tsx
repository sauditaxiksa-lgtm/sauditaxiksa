import { content } from "@/content";
import { detailMeta, RouteView } from "@/views/details";

type Props = PageProps<"/ar/routes/[slug]">;
export const dynamicParams = false;
export const generateStaticParams = () => content.ar.routes.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => detailMeta("ar", "route", (await params).slug);
export default async function Page({ params }: Props) { return <RouteView locale="ar" slug={(await params).slug} />; }
