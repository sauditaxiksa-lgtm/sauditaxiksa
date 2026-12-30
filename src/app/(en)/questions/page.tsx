import { questionsMeta, QuestionsView } from "@/views/questions";

// Read from the database on each visit, so an answer shows at once.
export const dynamic = "force-dynamic";
export const generateMetadata = () => questionsMeta("en");
export default function Page({ searchParams }: PageProps<"/questions">) { return <QuestionsView locale="en" searchParams={searchParams} />; }
