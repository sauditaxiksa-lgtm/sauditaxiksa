import { questionsMeta, QuestionsView } from "@/views/questions";

// Read from the database on each visit, so an answer shows at once.
export const dynamic = "force-dynamic";
export const generateMetadata = () => questionsMeta("ar");
export default function Page({ searchParams }: PageProps<"/ar/questions">) { return <QuestionsView locale="ar" searchParams={searchParams} />; }
