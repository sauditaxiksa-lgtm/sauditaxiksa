import { BookPage } from "@/components/BookPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("en", "book");
export default function Page({ searchParams }: PageProps<"/book">) { return <BookPage locale="en" searchParams={searchParams} />; }
