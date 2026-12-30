import { content } from "@/content";
import { detailMeta, ServiceView } from "@/views/details";

type Props = PageProps<"/services/[slug]">;
export const dynamicParams = false;
export const generateStaticParams = () => content.en.services.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => detailMeta("en", "service", (await params).slug);
export default async function Page({ params }: Props) { return <ServiceView locale="en" slug={(await params).slug} />; }
