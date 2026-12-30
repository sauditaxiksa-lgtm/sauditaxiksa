import { publicQuestions } from "@/lib/questions";

/** Answered questions for one page. The pages themselves are static, so they ask for these after loading. */
export async function GET(request: Request) {
  const q = new URL(request.url).searchParams, about = q.get("about") ?? "";
  if (!/^(route|location|guide|tour):[a-z0-9-]{1,60}$/.test(about)) return Response.json([], { status: 400 });
  const list = await publicQuestions(q.get("locale") === "ar" ? "ar" : "en", about);
  return Response.json(list.map(({ id, author, body, answer }) => ({ id, author, body, answer })), { headers: { "X-Robots-Tag": "noindex" } });
}
