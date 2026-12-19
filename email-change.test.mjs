import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { runInNewContext } from "node:vm";

const code = stripTypeScriptTypes(
  readFileSync("supabase/functions/change-admin-email/index.ts", "utf8"),
);
for (const [scenario, status] of Object.entries({
  unauthorized: 401,
  visitor: 403,
  password: 403,
  other: 403,
  mfa: 403,
  duplicate: 400,
  success: 200,
})) {
  test("Email change: " + scenario, async () => {
    let handler,
      writes = 0;
    const user = {
      id: "owner",
      email: "owner@example.com",
      email_confirmed_at: "2026-01-01",
    };
    const email = "new@example.com";
    const fetch = async (url, opts) => {
      if (url.endsWith("/user")) return Response.json(user);
      if (url.includes("/admin_users?"))
        return Response.json(
          scenario === "visitor" ? [] : [{ user_id: user.id }],
        );
      if (url.includes("/token?"))
        return scenario === "password"
          ? new Response(null, { status: 400 })
          : Response.json({
              user: {
                ...user,
                id: scenario === "other" ? "other" : user.id,
                factors: scenario === "mfa" ? [{ status: "verified" }] : [],
              },
              access_token: "temp",
            });
      if (url.includes("/logout?scope=local"))
        return new Response(null, { status: 204 });
      writes++;
      assert.ok(url.endsWith("/admin/users/owner"));
      assert.deepEqual(JSON.parse(opts.body), { email, email_confirm: true });
      return Response.json(
        { ...user, email },
        { status: scenario === "duplicate" ? 422 : 200 },
      );
    };
    runInNewContext(code, {
      Response,
      URLSearchParams,
      fetch,
      Deno: { env: { get: (k) => k }, serve: (fn) => (handler = fn) },
    });
    const result = await handler(
      new Request("https://example.com", {
        method: "POST",
        headers:
          scenario === "unauthorized"
            ? {}
            : { authorization: "Bearer session" },
        body: JSON.stringify({ email, password: "example", id: "other" }),
      }),
    );
    assert.equal(result.status, status);
    assert.equal(writes, ["success", "duplicate"].includes(scenario) ? 1 : 0);
  });
}
