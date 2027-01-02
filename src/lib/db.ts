import "server-only";

/**
 * On Cloudflare the data lives in the D1 database bound as DB (see wrangler.jsonc).
 * On your own computer it is a SQLite file, ./data/app.db. Both speak the same SQL.
 */
type Value = string | number | null;
type Result = { rows: Record<string, unknown>[]; rowsAffected: number; lastInsertRowid: number };
type Query = string | { sql: string; args: Value[] };
type Database = { execute(q: Query): Promise<Result> };

type D1Statement = { bind(...v: Value[]): D1Statement; all(): Promise<{ results: Record<string, unknown>[]; meta: { changes: number; last_row_id: number } }> };
type D1 = { prepare(sql: string): D1Statement; batch(s: D1Statement[]): Promise<unknown> };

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
  `CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    booking_id INTEGER NOT NULL UNIQUE REFERENCES bookings(id),
    rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
    body TEXT NOT NULL,
    author TEXT NOT NULL,
    locale TEXT NOT NULL,
    from_id TEXT NOT NULL,
    to_id TEXT NOT NULL,
    trip_date TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    hidden_reason TEXT NOT NULL DEFAULT '',
    reply TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL
  )`,
  // Kept apart from bookings because that table was already in use when stops were added.
  `CREATE TABLE IF NOT EXISTS booking_extras (
    booking_id INTEGER PRIMARY KEY REFERENCES bookings(id),
    stops TEXT NOT NULL DEFAULT '[]',
    plan TEXT NOT NULL DEFAULT ''
  )`,
  // Set when one person books for another.
  `CREATE TABLE IF NOT EXISTS booking_travellers (
    booking_id INTEGER PRIMARY KEY REFERENCES bookings(id),
    traveller_name TEXT NOT NULL,
    traveller_phone TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS trip_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    booking_id INTEGER NOT NULL REFERENCES bookings(id),
    at TEXT NOT NULL,
    sender TEXT NOT NULL,
    text TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS trip_messages_booking ON trip_messages(booking_id)`,
  // A second address in the starting city, when a group is collected from two places.
  `CREATE TABLE IF NOT EXISTS booking_pickups (
    booking_id INTEGER PRIMARY KEY REFERENCES bookings(id),
    second_pickup TEXT NOT NULL
  )`,
  // How many days earlier or later the customer could also travel.
  `CREATE TABLE IF NOT EXISTS booking_flex (
    booking_id INTEGER PRIMARY KEY REFERENCES bookings(id),
    flex_days INTEGER NOT NULL
  )`,
  // What the customer would like on the drive, the name for the sign, and the details an employer wants on the receipt.
  `CREATE TABLE IF NOT EXISTS booking_wishes (
    booking_id INTEGER PRIMARY KEY REFERENCES bookings(id),
    wishes TEXT NOT NULL DEFAULT '[]',
    sign_name TEXT NOT NULL DEFAULT '',
    company_name TEXT NOT NULL DEFAULT '',
    company_ref TEXT NOT NULL DEFAULT ''
  )`,
  // The driver's private link and the steps reported with it.
  `CREATE TABLE IF NOT EXISTS trip_drives (
    booking_id INTEGER PRIMARY KEY REFERENCES bookings(id),
    driver_code TEXT NOT NULL UNIQUE,
    leg INTEGER NOT NULL DEFAULT 1,
    way_at TEXT NOT NULL DEFAULT '',
    arrived_at TEXT NOT NULL DEFAULT '',
    started_at TEXT NOT NULL DEFAULT '',
    ended_at TEXT NOT NULL DEFAULT ''
  )`,
  // View-only links for family and friends.
  `CREATE TABLE IF NOT EXISTS trip_shares (
    booking_id INTEGER PRIMARY KEY REFERENCES bookings(id),
    share_code TEXT NOT NULL UNIQUE
  )`,
  // Nights spent at the destination, and anything agreed with the customer after the request.
  `CREATE TABLE IF NOT EXISTS booking_stays (
    booking_id INTEGER PRIMARY KEY REFERENCES bookings(id),
    stay_nights INTEGER NOT NULL DEFAULT 0,
    agreed TEXT NOT NULL DEFAULT ''
  )`,
  // The exact place where the driver waits, set by the office.
  `CREATE TABLE IF NOT EXISTS trip_meeting (
    booking_id INTEGER PRIMARY KEY REFERENCES bookings(id),
    meeting_place TEXT NOT NULL,
    meeting_map TEXT NOT NULL DEFAULT ''
  )`,
  `CREATE TABLE IF NOT EXISTS questions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    about TEXT NOT NULL DEFAULT '',
    locale TEXT NOT NULL,
    author TEXT NOT NULL,
    email TEXT NOT NULL DEFAULT '',
    body TEXT NOT NULL,
    answer TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS questions_public ON questions(status, locale, about)`,
  `CREATE TABLE IF NOT EXISTS enquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    locale TEXT NOT NULL,
    kind TEXT NOT NULL,
    company TEXT NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    people INTEGER,
    start_date TEXT NOT NULL DEFAULT '',
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new',
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS attempts (key TEXT NOT NULL, at INTEGER NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS attempts_key ON attempts(key, at)`,
];

const parts = (q: Query) => (typeof q === "string" ? { sql: q, args: [] } : q);

let d1Ready = false;
/** Requests on Cloudflare cannot wait for each other, so only the finished flag is shared, never a pending promise. */
async function openD1(d1: D1): Promise<Database> {
  if (!d1Ready) {
    await d1.batch(schema.map((s) => d1.prepare(s)));
    d1Ready = true;
  }
  return {
    async execute(q) {
      const { sql, args } = parts(q);
      const r = await d1.prepare(sql).bind(...args).all();
      return { rows: r.results, rowsAffected: r.meta.changes, lastInsertRowid: r.meta.last_row_id };
    },
  };
}

const g = globalThis as unknown as { __db?: Promise<Database> };
async function openFile(): Promise<Database> {
  const { DatabaseSync } = await import("node:sqlite");
  const { mkdirSync } = await import("node:fs");
  const file = process.env.DATABASE_FILE || "./data/app.db";
  if (file.startsWith("./data")) mkdirSync("./data", { recursive: true });
  const c = new DatabaseSync(file);
  c.exec("PRAGMA busy_timeout = 5000");
  for (const s of schema) c.exec(s);
  return {
    async execute(q) {
      const { sql, args } = parts(q);
      const s = c.prepare(sql);
      if (/^\s*SELECT/i.test(sql)) return { rows: s.all(...args) as Record<string, unknown>[], rowsAffected: 0, lastInsertRowid: 0 };
      const r = s.run(...args);
      return { rows: [], rowsAffected: Number(r.changes), lastInsertRowid: Number(r.lastInsertRowid) };
    },
  };
}

export async function db(): Promise<Database> {
  if (navigator.userAgent === "Cloudflare-Workers") {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    return openD1((getCloudflareContext().env as unknown as { DB: D1 }).DB);
  }
  g.__db ??= openFile().catch((e) => {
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
