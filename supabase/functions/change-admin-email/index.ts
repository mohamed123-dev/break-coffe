// The gateway may use asymmetric signing keys. Validate the bearer token
// through Auth before using any identity or performing a privileged write.
const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, apikey, x-client-info, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Cache-Control": "no-store",
};
const reply = (status: number, code: string) =>
  Response.json({ code }, { status, headers });
const url = Deno.env.get("SUPABASE_URL")!;
const anon = Deno.env.get("SUPABASE_ANON_KEY")!;
const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const cafe = "a970167b-13a5-4887-a32a-5b88612d6e4e";

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers });
  if (req.method !== "POST") return reply(405, "method");
  const authorization = req.headers.get("authorization");
  if (!authorization?.startsWith("Bearer ")) return reply(401, "session");
  try {
    const client = { authorization, apikey: anon };
    const auth = await fetch(url + "/auth/v1/user", { headers: client });
    if (!auth.ok) return reply(401, "session");
    const user = await auth.json();
    if (
      !user.email_confirmed_at ||
      !user.id ||
      !user.email ||
      user.is_anonymous
    )
      return reply(403, "access");
    const params = new URLSearchParams({
      select: "user_id",
      user_id: "eq." + user.id,
      cafe_id: "eq." + cafe,
    });
    const membership = await fetch(url + "/rest/v1/admin_users?" + params, {
      headers: client,
    });
    if (!membership.ok || (await membership.json())[0]?.user_id !== user.id)
      return reply(403, "access");
    const data = await req.json().catch(() => null);
    const email =
      typeof data?.email === "string" ? data.email.trim().toLowerCase() : "";
    if (
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      email === user.email.toLowerCase() ||
      typeof data.password !== "string" ||
      !data.password
    )
      return reply(400, "invalid");
    const check = await fetch(url + "/auth/v1/token?grant_type=password", {
      method: "POST",
      headers: { apikey: anon, "Content-Type": "application/json" },
      body: JSON.stringify({ email: user.email, password: data.password }),
    });
    if (check.status === 429) return reply(429, "limit");
    if (!check.ok) return reply(403, "password");
    const login = await check.json();
    // Discard the temporary reauthentication session, never the browser's session.
    const logout = await fetch(url + "/auth/v1/logout?scope=local", {
      method: "POST",
      headers: { apikey: anon, authorization: "Bearer " + login.access_token },
    });
    if (
      !logout.ok ||
      login.user?.id !== user.id ||
      login.user.factors?.some(
        (f: { status: string }) => f.status === "verified",
      )
    )
      return reply(403, "access");
    const update = await fetch(
      url + "/auth/v1/admin/users/" + encodeURIComponent(user.id),
      {
        method: "PUT",
        headers: {
          apikey: service,
          authorization: "Bearer " + service,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, email_confirm: true }),
      },
    );
    if (!update.ok) return reply(update.status >= 500 ? 502 : 400, "update");
    const result = await update.json();
    return result.id === user.id && result.email === email
      ? reply(200, "changed")
      : reply(502, "update");
  } catch {
    return reply(502, "unavailable");
  }
});
