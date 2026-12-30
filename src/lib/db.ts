import "server-only";
import { createClient, type Client } from "@libsql/client";
import { mkdirSync } from "node:fs";

/**
 * Local development uses a file in ./data. In production set DATABASE_URL (libsql://...)
 * and DATABASE_AUTH_TOKEN, because serverless hosts do not keep local files.
 */
const g = globalThis as unknown as { __db?: Promise<Client> };

const schema = [
  `CREATE TABLE IF NOT EXISTS partners (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    contact TEXT NOT NULL DEFAULT '',
    phone TEXT NOT NULL,
    country TEXT NOT NULL,
    corridors TEXT NOT NULL DEFAULT '[]',
    licence_no TEXT NOT NULL DEFAULT '',
    licence_expiry TEXT NOT NULL DEFAULT '',
    notes TEXT NOT NULL DEFAULT '',
    active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ref TEXT NOT NULL UNIQUE,
    token TEXT NOT NULL UNIQUE,
    status TEXT NOT NULL,
    locale TEXT NOT NULL,
    trip_type TEXT NOT NULL,
    from_id TEXT NOT NULL,
    to_id TEXT NOT NULL,
    from_detail TEXT NOT NULL DEFAULT '',
    to_detail TEXT NOT NULL DEFAULT '',
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    return_date TEXT NOT NULL DEFAULT '',
    return_time TEXT NOT NULL DEFAULT '',
    passengers INTEGER NOT NULL,
    bags INTEGER NOT NULL,
    child_seats INTEGER NOT NULL DEFAULT 0,
    vehicle TEXT NOT NULL,
    flight TEXT NOT NULL DEFAULT '',
    documents TEXT NOT NULL DEFAULT '',
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL DEFAULT '',
    notes TEXT NOT NULL DEFAULT '',
    quote_amount REAL,
    quote_currency TEXT NOT NULL DEFAULT 'SAR',
    quote_includes TEXT NOT NULL DEFAULT '',
    quote_valid_until TEXT NOT NULL DEFAULT '',
    quoted_at TEXT NOT NULL DEFAULT '',
    partner_id INTEGER REFERENCES partners(id),
    partner_cost REAL,
    driver_name TEXT NOT NULL DEFAULT '',
    driver_phone TEXT NOT NULL DEFAULT '',
    vehicle_model TEXT NOT NULL DEFAULT '',
    plate TEXT NOT NULL DEFAULT '',
    permit_note TEXT NOT NULL DEFAULT '',
    amount_paid REAL NOT NULL DEFAULT 0,
    paid_at TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS bookings_status ON bookings(status, date)`,
  `CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    booking_id INTEGER NOT NULL REFERENCES bookings(id),
    at TEXT NOT NULL,
    actor TEXT NOT NULL,
    text TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS events_booking ON events(booking_id)`,
  `CREATE TABLE IF NOT EXISTS attempts (key TEXT NOT NULL, at INTEGER NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS attempts_key ON attempts(key, at)`,
];

async function open() {
  const url = process.env.DATABASE_URL?.trim() || "file:./data/app.db";
  if (url.startsWith("file:./data")) mkdirSync("./data", { recursive: true });
  const client = createClient({ url, authToken: process.env.DATABASE_AUTH_TOKEN || undefined });
  await client.batch(schema, "write");
  return client;
}

export function db() {
  g.__db ??= open().catch((e) => {
    g.__db = undefined;
    throw e;
  });
  return g.__db;
}

/** Records an attempt and says whether the key is still under its limit for the window. */
export async function underLimit(key: string, max: number, windowMinutes: number) {
  const c = await db();
  const now = Date.now();
  await c.execute({ sql: "DELETE FROM attempts WHERE at < ?", args: [now - 24 * 3600_000] });
  await c.execute({ sql: "INSERT INTO attempts (key, at) VALUES (?, ?)", args: [key, now] });
  const r = await c.execute({
    sql: "SELECT COUNT(*) AS n FROM attempts WHERE key = ? AND at > ?",
    args: [key, now - windowMinutes * 60_000],
  });
  return Number(r.rows[0].n) <= max;
}
