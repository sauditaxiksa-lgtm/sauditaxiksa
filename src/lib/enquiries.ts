import "server-only";
import type { EnquiryKind } from "@/content/company";
import { db } from "./db";

/** Requests from companies, for events and for groups. They are not bookings yet. */
export type Enquiry = { id: number; locale: "en" | "ar"; kind: EnquiryKind; company: string; name: string; email: string; phone: string; people: number | null; start_date: string; message: string; status: "new" | "done"; created_at: string };

export const createEnquiry = async (e: Omit<Enquiry, "id" | "status" | "created_at">) =>
  (await db()).execute({ sql: "INSERT INTO enquiries (locale, kind, company, name, email, phone, people, start_date, message, created_at) VALUES (?,?,?,?,?,?,?,?,?,?)", args: [e.locale, e.kind, e.company, e.name, e.email, e.phone, e.people, e.start_date, e.message, new Date().toISOString()] });
export const listEnquiries = async () => (await (await db()).execute("SELECT * FROM enquiries ORDER BY CASE status WHEN 'new' THEN 0 ELSE 1 END, id DESC LIMIT 200")).rows.map((r) => ({ ...r }) as unknown as Enquiry);
export const setEnquiryStatus = async (id: number, status: Enquiry["status"]) => (await db()).execute({ sql: "UPDATE enquiries SET status = ? WHERE id = ?", args: [status, id] });
export const deleteEnquiry = async (id: number) => (await db()).execute({ sql: "DELETE FROM enquiries WHERE id = ?", args: [id] });
