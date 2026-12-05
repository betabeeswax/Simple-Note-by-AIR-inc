import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return reply(405, { error: "Use POST." });
  try {
    const { action, username: rawUsername, password } = await req.json();
    const username = String(rawUsername ?? "").trim().toLowerCase();
    if (!/^[a-z0-9_-]{3,24}$/.test(username)) return reply(400, { error: "Username must be 3–24 characters using letters, numbers, _ or -." });
    if (typeof password !== "string" || password.length < 8 || password.length > 128) return reply(400, { error: "Password must be at least 8 characters." });
    if (action !== "signup" && action !== "signin") return reply(400, { error: "Invalid action." });

    const url = Deno.env.get("SUPABASE_URL");
    const secret = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? (Deno.env.get("SUPABASE_SECRET_KEYS") ? JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS")!)["default"] : null);
    const publicKey = Deno.env.get("SUPABASE_ANON_KEY") ?? (Deno.env.get("SUPABASE_PUBLISHABLE_KEYS") ? JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS")!)["default"] : null);
    if (!url || !secret || !publicKey) return reply(500, { error: "Username sign-in is not configured on the server." });

    const admin = createClient(url, secret, { auth: { autoRefreshToken: false, persistSession: false } });
    const client = createClient(url, publicKey, { auth: { autoRefreshToken: false, persistSession: false } });
    const email = username + "@users.simple-notes.invalid";

    if (action === "signup") {
      const { data: created, error: createError } = await admin.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { username, login_method: "username" } });
      if (createError || !created.user) return reply(409, { error: "That username may already be taken. Try another one." });
      const { error: registryError } = await admin.from("simple_notes_usernames").insert({ username_key: username, user_id: created.user.id });
      if (registryError) {
        await admin.auth.admin.deleteUser(created.user.id);
        return reply(409, { error: "That username is already taken. Try another one." });
      }
    } else {
      const { data: record, error: lookupError } = await admin.from("simple_notes_usernames").select("user_id").eq("username_key", username).maybeSingle();
      if (lookupError || !record) return reply(401, { error: "Username or password is incorrect." });
      const { data: account, error: accountError } = await admin.auth.admin.getUserById(record.user_id);
      if (accountError || !account.user?.email) return reply(401, { error: "Username or password is incorrect." });
    }

    const { data: signedIn, error: signInError } = await client.auth.signInWithPassword({ email, password });
    if (signInError || !signedIn.session || !signedIn.user) return reply(401, { error: action === "signup" ? "Account created, but sign-in failed. Please try signing in." : "Username or password is incorrect." });
    return reply(200, { ok: true, session: signedIn.session, user: signedIn.user });
  } catch {
    return reply(400, { error: "Could not process that sign-in request." });
  }
});
