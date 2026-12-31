import { getStore } from "@netlify/blobs";
import { createHash, timingSafeEqual } from "node:crypto";

const hash = (s) => createHash("sha256").update(s).digest();
const json = (body, status = 200) =>
  Response.json(body, { status, headers: { "cache-control": "no-store" } });

const validExpense = (id, v) =>
  /^e[a-z0-9]+$/.test(id) && v?.id === id && /^\d{4}-\d\d-\d\d$/.test(v.date) &&
  [v.qty, v.price, v.total, v.created].every(Number.isFinite) && v.total > 0 &&
  [v.name, v.cat, v.pay, v.note].every((x) => typeof x === "string" && x.length < 500);
const validSettings = (v) =>
  typeof v?.name === "string" && Array.isArray(v.cats) && v.cats.length < 500 &&
  v.cats.every((c) => /^c\d+$/.test(c.id) && typeof c.n === "string");

export default async (req) => {
  // no password on your own computer (netlify dev); the live site still needs one
  const local = ["localhost", "127.0.0.1"].includes(new URL(req.url).hostname);
  const password = process.env.APP_PASSWORD;
  if (!local && (!password || password.length < 8)) return json({ error: "setup" }, 503);
  let given = "";
  try { given = decodeURIComponent(req.headers.get("x-app-password") || ""); } catch {}
  if (!local && !timingSafeEqual(hash(given), hash(password))) {
    await new Promise((r) => setTimeout(r, 1000)); // slows down guessing
    return json({ error: "unauthorized" }, 401);
  }

  const db = getStore({ name: "expense-ledger", consistency: "strong" });

  if (req.method === "GET") {
    const { blobs } = await db.list();
    let cfg = null;
    const items = [];
    for (let i = 0; i < blobs.length; i += 25) {
      await Promise.all(blobs.slice(i, i + 25).map(async ({ key }) => {
        const value = await db.get(key, { type: "json" });
        if (key === "cfg") cfg = value;
        else if (value) items.push(value);
      }));
    }
    return json({ cfg, items });
  }

  if (req.method === "PUT") {
    const body = await req.json().catch(() => null);
    const { id, value } = body || {};
    const ok = id === "cfg" ? validSettings(value) : validExpense(id, value);
    if (!ok) return json({ error: "invalid data" }, 400);
    await db.setJSON(id, value);
    return json({ ok: true });
  }

  return json({ error: "method not allowed" }, 405);
};

export const config = { path: "/api/data" };
