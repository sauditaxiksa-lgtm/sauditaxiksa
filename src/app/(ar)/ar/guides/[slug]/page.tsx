import { guides } from "@/content/guides";
import { guideMeta, GuideView } from "@/views/guides";

type Props = PageProps<"/ar/guides/[slug]">;
export const dynamicParams = false;
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => guideMeta("ar", (await params).slug);
export default async function Page({ params }: Props) { return <GuideView locale="ar" slug={(await params).slug} />; }
