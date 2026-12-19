"use client";
import { ReviewEditor } from "../Reviews";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, Product } from "../data";
import { db, remote, read, cafe } from "../store";
import QRCode from "qrcode";
async function photo(f: File) {
  const img = await createImageBitmap(f),
    canvas = document.createElement("canvas"),
    scale = Math.min(1, 960 / Math.max(img.width, img.height));
  canvas.width = img.width * scale;
  canvas.height = img.height * scale;
  canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
  const url = canvas.toDataURL("image/webp", 0.8);
  if (!remote) return url;
  const bucket = (await db()).storage.from("menu"),
    path = cafe + "/" + crypto.randomUUID() + ".webp";
  const { error } = await bucket.upload(path, await (await fetch(url)).blob());
  if (error) throw error;
  return bucket.getPublicUrl(path).data.publicUrl;
}
type Cat = Menu["categories"][number];
export default function Admin() {
  const [account, setAccount] = useState("");
  const [menu, M] = useState<Menu>(),
    [msg, S] = useState(""),
    [first, F] = useState(false),
    [count, V] = useState(0),
    [qr, R] = useState(""),
    [url, U] = useState(""),
    [busy, B] = useState(false);
  useEffect(() => {
    F(!remote && !localStorage.lock);
    U(process.env.NEXT_PUBLIC_MENU_URL || location.origin + "/");
  }, []);
  async function run(fn: () => Promise<void>) {
    B(true);
    S("");
    try {
      await fn();
    } catch {
      S("Échec. Vérifiez vos accès, la connexion et le stockage disponible.");
    } finally {
      B(false);
    }
  }
  async function login(f: FormData) {
    const password = String(f.get("password"));
    if (remote) {
      const s = await db(),
        { data, error } = await s.auth.signInWithPassword({
          email: String(f.get("email")),
          password,
        });
      if (error || !data.user) throw Error();
      const check = await s
        .from("admin_users")
        .select()
        .eq("cafe_id", cafe)
        .eq("user_id", data.user.id)
        .single();
      if (check.error) {
        await s.auth.signOut();
        throw Error();
      }
      const stats = await s
        .from("menu_visits")
        .select("*", { head: true, count: "exact" })
        .eq("cafe_id", cafe);
      if (stats.error) throw Error();
      setAccount(data.user.email || "");
      V(stats.count || 0);
    } else {
      const enc = new TextEncoder(),
        salt = localStorage.salt || crypto.randomUUID();
      const k = await crypto.subtle.importKey(
        "raw",
        enc.encode(password),
        "PBKDF2",
        false,
        ["deriveBits"],
      );
      const lock = String(
        new Uint8Array(
          await crypto.subtle.deriveBits(
            {
              name: "PBKDF2",
              hash: "SHA-256",
              salt: enc.encode(salt),
              iterations: 600000,
            },
            k,
            256,
          ),
        ),
      );
      if (localStorage.lock && lock !== localStorage.lock) throw Error();
      localStorage.salt = salt;
      localStorage.lock = lock;
      F(false);
      V(+localStorage.mozartVisits || 0);
    }
    M(await read());
  }
  async function updateAccount(
    form: HTMLFormElement,
    kind: "email" | "password",
  ) {
    const fields = new FormData(form);
    const current = String(fields.get("current"));
    const value = String(fields.get(kind));
    if (kind === "password" && value !== fields.get("confirm")) {
      S("Les mots de passe ne correspondent pas.");
      return;
    }
    if (kind === "email" && value.toLowerCase() === account.toLowerCase()) {
      S("Saisissez une autre adresse e-mail.");
      return;
    }
    const { auth } = await db();
    const session = await auth.getUser();
    if (session.data.user?.email !== account) {
      S("Veuillez vous reconnecter.");
      return;
    }
    if (kind === "email") {
      const email = value.trim().toLowerCase();
      if (email !== String(fields.get("repeatEmail")).trim().toLowerCase()) {
        S("Les deux adresses ne correspondent pas.");
        return;
      }
      const { data, error } = await (
        await db()
      ).functions.invoke("change-admin-email", {
        body: { email, password: current },
      });
      if (error || data?.code !== "changed") {
        const reason =
          error?.context instanceof Response
            ? (await error.context.json().catch(() => null))?.code
            : "";
        S(
          reason === "password"
            ? "Vérifiez votre mot de passe actuel."
            : reason === "limit"
              ? "Trop de tentatives. Réessayez plus tard."
              : "Modification impossible. Vérifiez votre adresse et votre connexion.",
        );
        return;
      }
      form.reset();
      M(undefined);
      setAccount("");
      await auth.signOut();
      S(
        "Adresse modifiée. Reconnectez-vous avec votre nouvelle adresse e-mail.",
      );
      return;
    }
    const check = await auth.signInWithPassword({
      email: account,
      password: current,
    });
    if (check.error || check.data.user.id !== session.data.user.id) {
      S("Vérifiez votre mot de passe actuel et réessayez.");
      return;
    }
    const { error } = await auth.updateUser({
      password: value,
      current_password: current,
    });
    if (error) {
      S(error.message);
      return;
    }
    form.reset();
    await auth.signOut({ scope: "others" });
    S("Mot de passe modifié.");
  }
  async function save(
    next: Menu,
    table: string,
    row: Cat | Product | null = null,
    remove = false,
  ) {
    if (remote) {
      const query = (await db()).from(table);
      const r = await (
        !row
          ? query.upsert({ cafe_id: cafe, data: next.settings })
          : remove
            ? query.delete().eq("cafe_id", cafe).eq("id", row.id)
            : query.upsert({ ...row, cafe_id: cafe })
      )
        .select()
        .single();
      if (r.error) throw r.error;
    } else localStorage.mozartMenu = JSON.stringify(next);
    M(next);
    S("Enregistré");
  }
  const feedback = (
    <p role="status" className="sticky top-0 bg-[var(--paper)] z-10">
      {busy ? "Patientez…" : msg}
    </p>
  );
  if (!menu)
    return (
      <main className="admin">
        <h2>Mozart Coffee</h2>
        <p>
          {remote
            ? "Administration"
            : "Démo locale · Données limitées à ce navigateur"}
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            run(() => login(f));
          }}
        >
          {remote && (
            <label>
              E-mail
              <input required type="email" name="email" />
            </label>
          )}
          <label>
            {first
              ? "Créer votre mot de passe local (8 caractères minimum)"
              : "Mot de passe"}
            <input
              name="password"
              required
              minLength={remote ? 1 : 8}
              type="password"
            />
          </label>
          <button disabled={busy}>
            {first ? "Créer mon accès" : "Connexion"}
          </button>
        </form>
        {feedback}
        <Link href="/">Retour au menu</Link>
      </main>
    );
  const { products, categories, settings } = menu;
  function editor(product: boolean, row?: Cat | Product) {
    const p = row as Product | undefined,
      table = product ? "products" : "categories";
    async function change(form: HTMLFormElement, remove = false) {
      if (remove && !confirm("Supprimer cet élément ?")) return;
      const f = new FormData(form),
        file = f.get("photo") as File;
      const base = {
        id: row?.id || crypto.randomUUID(),
        n: f.getAll("n").map(String),
      };
      const entry = product
        ? {
            ...base,
            price: Number(f.get("price")),
            d: f.getAll("d").map(String),
            image:
              file?.size && !remove ? await photo(file) : p?.image || "/5.webp",
            available: f.has("available"),
            popular: f.has("popular"),
            source: false,
            category_id: String(f.get("cat")),
          }
        : base;
      const rows = [...(menu![table] as Cat[])];
      if (!row) rows.push(entry);
      else rows.splice(rows.indexOf(row), 1, ...(remove ? [] : [entry]));
      await save({ ...menu!, [table]: rows }, table, entry, remove);
      if (!row) form.reset();
      form.closest("details")!.open = false;
    }
    return (
      <details key={row?.id || table}>
        <summary>
          {row?.n[0] ||
            (product ? "+ Nouveau produit" : "+ Nouvelle catégorie")}{" "}
          {product && p ? " · " + p.price.toFixed(3) + " TND" : ""}
        </summary>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const el = e.currentTarget;
            run(() => change(el));
          }}
        >
          {["FR", "EN", "AR"].map((lang, i) => (
            <div key={i}>
              <label>
                Nom {lang}
                <input name="n" required={!i} defaultValue={row?.n[i]} />
              </label>
              {product && (
                <label>
                  Description {lang}
                  <input name="d" defaultValue={p?.d[i]} />
                </label>
              )}
            </div>
          ))}
          {product && (
            <>
              <label>
                Catégorie
                <select name="cat" required defaultValue={p?.category_id}>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.n[0]}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Prix TND
                <input
                  type="number"
                  name="price"
                  required
                  min="0"
                  step=".001"
                  defaultValue={p?.price}
                />
              </label>
              {p && <img width="110" src={p.image} alt="" />}
              <label>
                Photo
                <input
                  name="photo"
                  type="file"
                  required={!p}
                  accept="image/png,image/jpeg,image/webp"
                />
              </label>
              <label>
                <input
                  type="checkbox"
                  name="available"
                  defaultChecked={p?.available ?? true}
                />{" "}
                Disponible
              </label>
              <label>
                <input
                  type="checkbox"
                  name="popular"
                  defaultChecked={p?.popular}
                />{" "}
                Populaire
              </label>
            </>
          )}
          <button>Enregistrer</button>
          {row && (
            <button
              type="button"
              onClick={(e) => {
                const el = e.currentTarget.form!;
                if (!product && products.some((x) => x.category_id === row.id))
                  return S(
                    "Déplacez les produits de cette catégorie avant de la supprimer.",
                  );
                run(() => change(el, true));
              }}
            >
              Supprimer
            </button>
          )}
        </form>
      </details>
    );
  }
  return (
    <main className="admin">
      <h2>{settings.name}</h2>
      <p>
        {count} visites {remote ? "" : "sur ce navigateur"} · {products.length}{" "}
        produits
      </p>
      <a href="/" target="_blank">
        Aperçu ↗
      </a>{" "}
      <button
        onClick={async () => {
          setAccount("");
          M(undefined);
          S("");
          if (remote) await (await db()).auth.signOut();
        }}
      >
        Déconnexion
      </button>
      {feedback}
      <fieldset disabled={busy}>
        {remote && (
          <details>
            <summary>Mon compte</summary>
            <p className="p-4 break-all">{account}</p>
            {(["password", "email"] as const).map((kind) => (
              <form
                key={kind}
                onSubmit={(event) => {
                  event.preventDefault();
                  const form = event.currentTarget;
                  run(() => updateAccount(form, kind));
                }}
              >
                <h3>
                  {kind === "password"
                    ? "Modifier le mot de passe"
                    : "Modifier l’adresse e-mail"}
                </h3>
                <input type="hidden" autoComplete="username" value={account} />
                <label>
                  Mot de passe actuel
                  <input
                    required
                    type="password"
                    name="current"
                    autoComplete="current-password"
                  />
                </label>
                {kind === "password" ? (
                  <>
                    <label>
                      Nouveau mot de passe (12 caractères minimum)
                      <input
                        required
                        type="password"
                        minLength={12}
                        name="password"
                        autoComplete="new-password"
                      />
                    </label>
                    <label>
                      Confirmer le nouveau mot de passe
                      <input
                        required
                        type="password"
                        name="confirm"
                        autoComplete="new-password"
                      />
                    </label>
                  </>
                ) : (
                  <>
                    <p>
                      Le changement est immédiat, sans lien de confirmation.
                      Utilisez une adresse qui vous appartient.
                    </p>
                    <label>
                      Nouvelle adresse e-mail
                      <input
                        required
                        type="email"
                        name="email"
                        autoComplete="email"
                      />
                    </label>
                    <label>
                      Répéter la nouvelle adresse e-mail
                      <input
                        required
                        type="email"
                        name="repeatEmail"
                        autoComplete="off"
                      />
                    </label>
                  </>
                )}
                <button>
                  {kind === "password"
                    ? "Enregistrer le mot de passe"
                    : "Enregistrer l’adresse e-mail"}
                </button>
              </form>
            ))}
          </details>
        )}
        <details>
          <summary>QR code</summary>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              run(async () => R(await QRCode.toDataURL(url, { width: 1024 })));
            }}
          >
            <label>
              URL définitive du menu
              <input
                type="url"
                pattern="https?://.+"
                required
                value={url}
                onChange={(e) => {
                  U(e.target.value);
                  R("");
                }}
              />
            </label>
            <button>Générer</button>
            {qr && (
              <a href={qr} download="mozart-coffee.png">
                <img src={qr} width={220} alt="QR" />
                Télécharger le PNG
              </a>
            )}
          </form>
        </details>
        <details>
          <summary>Informations du café</summary>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              run(() =>
                save(
                  {
                    ...menu,
                    settings: {
                      ...settings,
                      ...Object.fromEntries(f),
                      demo: f.has("demo"),
                    },
                  },
                  "cafe_settings",
                ),
              );
            }}
          >
            {Object.entries({
              name: "Nom",
              address: "Adresse",
              maps: "Google Maps",
              phone: "Téléphone",
              hours: "Horaires",
              instagram: "Instagram",
            }).map(([k, l], i) => (
              <label key={k}>
                {l}
                <input
                  required={i < 3}
                  pattern={i === 2 || i === 5 ? "https://.+" : undefined}
                  name={k}
                  defaultValue={String(settings[k as keyof typeof settings])}
                />
              </label>
            ))}
            <label>
              <input
                type="checkbox"
                name="demo"
                defaultChecked={settings.demo}
              />{" "}
              Carte de démonstration
            </label>
            <button>Enregistrer</button>
          </form>
        </details>
        <ReviewEditor
          key={JSON.stringify(settings.reviews)}
          reviews={settings.reviews}
          save={(reviews) =>
            run(() =>
              save(
                { ...menu, settings: { ...settings, reviews } },
                "cafe_settings",
              ),
            )
          }
        />
        <details>
          <summary>Catégories</summary>
          {editor(false)}
          {categories.map((c) => editor(false, c))}
        </details>
        <h3>Produits</h3>
        {editor(true)}
        {products.map((p) => editor(true, p))}
      </fieldset>
    </main>
  );
}
