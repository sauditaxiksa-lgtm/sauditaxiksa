import { content } from "@/content";
import { detailMeta, CorridorView } from "@/views/details";

type Props = PageProps<"/ar/cross-border/[slug]">;
export const dynamicParams = false;
export const generateStaticParams = () => content.ar.corridors.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => detailMeta("ar", "corridor", (await params).slug);
export default async function Page({ params }: Props) { return <CorridorView locale="ar" slug={(await params).slug} />; }
