import { content } from "@/content";
import { detailMeta, CorridorView } from "@/views/details";

type Props = PageProps<"/cross-border/[slug]">;
export const dynamicParams = false;
export const generateStaticParams = () => content.en.corridors.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => detailMeta("en", "corridor", (await params).slug);
export default async function Page({ params }: Props) { return <CorridorView locale="en" slug={(await params).slug} />; }
