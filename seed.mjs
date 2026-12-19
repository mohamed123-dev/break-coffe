import { seed, id } from "./app/data.ts";
const quote = (s) => "'" + s.replaceAll("'", "''") + "'";
console.log("insert into cafes values ('" + id + "','mozart-coffee');");
console.log(
  "insert into cafe_settings values ('" +
    id +
    "'," +
    quote(JSON.stringify(seed.settings)) +
    ");",
);
for (const table of ["categories", "products"])
  for (const row of seed[table]) {
    const value = (x) =>
      Array.isArray(x)
        ? "array[" + x.map(quote) + "]"
        : typeof x === "string"
          ? quote(x)
          : x;
    console.log(
      "insert into " +
        table +
        " (cafe_id," +
        Object.keys(row) +
        ") values ('" +
        id +
        "'," +
        Object.values(row).map(value) +
        ");",
    );
  }
