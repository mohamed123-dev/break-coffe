import { PGlite } from "@electric-sql/pglite";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { seed, id } from "./app/data.ts";
import qr from "qrcode";
for (const p of seed.products) {
  assert(existsSync("public" + p.image));
  assert(seed.categories.some((c) => c.id === p.category_id));
  assert.equal(p.n.length, 3);
}
assert(
  (await qr.toDataURL("https://example.org")).startsWith("data:image/png"),
);
assert.equal(seed.settings.demo, true);
assert.equal(seed.settings.name, "Mozart Coffee");
assert.equal(
  new Set(seed.products.map((p) => p.image)).size,
  seed.products.length,
);
const db = new PGlite();
const other = "00000000-0000-4000-8000-000000000002";
await db.exec(`create role anon;create role authenticated;create schema auth;grant usage on schema auth to authenticated;
create table auth.users(id uuid primary key);
create function auth.uid() returns uuid language sql as $$ select '${id}'::uuid $$;
create schema storage;create table storage.buckets(id text,name text,public boolean,allowed_mime_types text[],file_size_limit bigint);
create table storage.objects(bucket_id text,name text);`);
for (const file of ["migrations/001_init", "seed"])
  await db.exec(readFileSync("supabase/" + file + ".sql", "utf8"));
await db.exec(
  `insert into auth.users values('${id}');insert into admin_users values('${id}','${id}');insert into cafes values('${other}','second');insert into categories(cafe_id,id,n) values('${other}','cat0',array['Test']);set role anon;select visit('${id}');select visit('${other}');`,
);
assert.equal((await db.query("select * from products")).rows.length, 24);
assert.equal(new Set(seed.products.map((p) => p.id)).size, 24);
assert.deepEqual(
  seed.products.slice(0, 5).map((p) => p.image),
  [
    "/tiramisu.webp",
    "/mojito.webp",
    "/crepe.webp",
    "/shake.webp",
    "/smoothie.webp",
  ],
);
assert.equal(seed.products.filter((p) => p.source).length, 0);
await assert.rejects(db.query("delete from products"));
await assert.rejects(db.query("select * from menu_visits"));
await db.exec("set role authenticated");
assert.equal((await db.query("select * from menu_visits")).rows.length, 1);
assert.equal(
  (await db.query("update categories set n=array['test'] returning *")).rows
    .length,
  9,
);
await assert.rejects(
  db.query(
    "insert into categories(cafe_id,id,n) values('" +
      other +
      "','x',array['x'])",
  ),
);
await db.close();
console.log("OK · catalogue, QR, SQL, RLS");
