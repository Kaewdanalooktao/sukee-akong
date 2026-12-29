// สมัครสมาชิกด้วย username + password (ไม่ใช้อีเมล)
// Supabase Auth ต้องมีอีเมลเสมอ จึงแปลง username เป็นที่อยู่ภายในที่ส่งอีเมลไม่ได้
import { createClient } from "npm:@supabase/supabase-js@2.120.0";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const hash = async (s: string) => {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s + Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return reply(405, { code: "method" });

  let body: { username?: unknown; password?: unknown };
  try { body = await req.json(); } catch { return reply(400, { code: "bad_request" }); }
  const username = typeof body?.username === "string" ? body.username.trim().toLowerCase() : "";
  const password = typeof body?.password === "string" ? body.password : "";
  if (!/^[a-z0-9_]{3,20}$/.test(username)) return reply(400, { code: "bad_username" });
  if (password.length < 8 || new TextEncoder().encode(password).length > 72) return reply(400, { code: "bad_password" });
  if (password.toLowerCase().includes(username)) return reply(400, { code: "password_has_username" });

  // จำกัดจำนวนครั้งต่อเครือข่าย เก็บเฉพาะค่าแฮชของ IP
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  const { data: ok, error: limitError } = await db.rpc("signup_allowed", { p_key: await hash(ip) });
  if (limitError) return reply(500, { code: "server" });
  if (!ok) return reply(429, { code: "too_many" });

  const { error } = await db.auth.admin.createUser({
    email: `${username}@players.invalid`,
    password,
    email_confirm: true,
    user_metadata: { username },
  });
  if (error) {
    if (error.code === "email_exists" || error.code === "user_already_exists") return reply(409, { code: "username_taken" });
    if (error.code === "weak_password") return reply(400, { code: "weak_password" });
    console.error("createUser", error.code, error.message);
    return reply(500, { code: "server" });
  }
  return reply(200, { ok: true });
});
