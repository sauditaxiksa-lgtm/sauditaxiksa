import "server-only";
import { db } from "./db";

export type Question = { id: number; about: string; locale: "en" | "ar"; author: string; email: string; body: string; answer: string; status: "pending" | "published" | "hidden"; created_at: string };
const rows = async (sql: string, args: (string | number)[] = []) => (await (await db()).execute({ sql, args })).rows.map((r) => ({ ...r }) as unknown as Question);

export const createQuestion = async (q: Pick<Question, "about" | "locale" | "author" | "email" | "body">) =>
  (await db()).execute({ sql: "INSERT INTO questions (about, locale, author, email, body, created_at) VALUES (?,?,?,?,?,?)", args: [q.about, q.locale, q.author, q.email, q.body, new Date().toISOString()] });
export const getQuestion = async (id: number) => (await rows("SELECT * FROM questions WHERE id = ?", [id]))[0] ?? null;
export const listQuestions = () => rows("SELECT * FROM questions ORDER BY CASE status WHEN 'pending' THEN 0 ELSE 1 END, id DESC LIMIT 200");
export const answerQuestion = async (id: number, body: string, answer: string) => (await db()).execute({ sql: "UPDATE questions SET body = ?, answer = ?, status = 'published' WHERE id = ?", args: [body, answer, id] });
/** Takes it off the site and forgets the address of whoever asked. */
export const hideQuestion = async (id: number) => (await db()).execute({ sql: "UPDATE questions SET status = 'hidden', email = '' WHERE id = ?", args: [id] });
export const publicQuestions = (locale: string, about = "") => rows(`SELECT * FROM questions WHERE status = 'published' AND locale = ? ${about ? "AND about = ?" : ""} ORDER BY id DESC LIMIT ${about ? 10 : 100}`, about ? [locale, about] : [locale]);
