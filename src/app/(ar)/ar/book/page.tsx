import { BookPage } from "@/components/BookPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("ar", "book");
export default function Page({ searchParams }: PageProps<"/ar/book">) { return <BookPage locale="ar" searchParams={searchParams} />; }
