import { content } from "@/content";
import { detailMeta, RouteView } from "@/views/details";

type Props = PageProps<"/routes/[slug]">;
export const dynamicParams = false;
export const generateStaticParams = () => content.en.routes.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => detailMeta("en", "route", (await params).slug);
export default async function Page({ params }: Props) { return <RouteView locale="en" slug={(await params).slug} />; }
