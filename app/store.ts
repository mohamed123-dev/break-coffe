import { seed, id, Menu } from "./data";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL,
  key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const remote = !!(url || key);
export const cafe = process.env.NEXT_PUBLIC_CAFE_ID || id;
let client: import("@supabase/supabase-js").SupabaseClient | undefined;
export async function db() {
  return (client ??= (await import("@supabase/supabase-js")).createClient(
    url!,
    key!,
  ));
}
export async function read(): Promise<Menu> {
  if (!remote) return JSON.parse(localStorage.mozartMenu || "null") || seed;
  const s = await db();
  const [a, b, c] = await Promise.all([
    s.from("categories").select().eq("cafe_id", cafe).order("position"),
    s.from("products").select().eq("cafe_id", cafe).order("position"),
    s.from("cafe_settings").select("data").eq("cafe_id", cafe).single(),
  ]);
  if (a.error || b.error || c.error) throw Error();
  return { categories: a.data, products: b.data, settings: c.data.data };
}
export async function visit() {
  if (remote) {
    await (await db()).rpc("visit", { target: cafe });
  } else localStorage.mozartVisits = Number(localStorage.mozartVisits || 0) + 1;
}
