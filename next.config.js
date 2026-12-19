// Public client configuration only. Supabase RLS controls all menu writes.
// Keep local development and preview deployments isolated from production.
const production = process.env.VERCEL_ENV === "production";
const configured =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
module.exports = {
  devIndicators: false,
  experimental: { cpus: 2 },
  env:
    production && !configured
      ? {
          NEXT_PUBLIC_SUPABASE_URL: "https://kclszxwxldfatbbdgsjz.supabase.co",
          NEXT_PUBLIC_SUPABASE_ANON_KEY:
            "sb_publishable_6dA4AjsHODjOgBEt92rP0g_9necBzYp",
        }
      : {},
};
