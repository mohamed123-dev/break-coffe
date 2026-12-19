"use client";
import { useEffect, useRef, useState } from "react";
import {
  Coffee,
  MapPin,
  Moon,
  Sun,
  Globe,
  ChevronDown,
  ArrowDown,
  Search,
  LayoutGrid,
  CupSoda,
  GlassWater,
  Milk,
  Croissant,
  CakeSlice,
  Sandwich,
  Utensils,
  Heart,
  Star,
  X,
  ChevronRight,
  Bean,
} from "lucide-react";
import { motion } from "framer-motion";
import { Product, seed } from "./data";
import { read, visit } from "./store";
function Instagram({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
const icons = [
  Bean,
  Coffee,
  CupSoda,
  GlassWater,
  Milk,
  Croissant,
  Utensils,
  CakeSlice,
  Sandwich,
];
const clean = (s: string) =>
  s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
export default function Home() {
  const [menu, set] = useState(seed),
    [lang, L] = useState(0),
    [dark, D] = useState(true),
    [cat, C] = useState(""),
    [q, Q] = useState(""),
    [fav, F] = useState<string[]>([]),
    [only, O] = useState(false),
    [item, I] = useState<Product>(),
    [status, S] = useState(0),
    [slide, A] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null),
    nav = useRef<HTMLDivElement>(null);
  const t = (...ss: string[]) => ss[lang] || ss[0];
  const { settings: s, products, categories } = menu;
  useEffect(() => {
    read()
      .then((m) => {
        set(m);
        S(1);
        visit().catch(() => {});
      })
      .catch(() => S(-1));
    L(Number(localStorage.lang || 0));
    D(localStorage.mozartTheme !== "light");
    F(JSON.parse(localStorage.mozartFav || "[]"));
  }, []);
  useEffect(() => {
    document.documentElement.lang = tCode(lang);
    document.documentElement.dir = lang === 2 ? "rtl" : "ltr";
    document.body.classList.toggle("light", !dark);
  }, [lang, dark]);
  const list = products.filter(
    (p) =>
      (!cat || cat === p.category_id) &&
      (!only || fav.includes(p.id)) &&
      clean([...p.n, ...p.d].join(" ")).includes(clean(q.trim())),
  );
  const price = (p: Product) => (
    <strong dir="ltr">
      {p.price.toFixed(3).replace(".", lang === 0 ? "," : ".")}{" "}
      <small>TND</small>
    </strong>
  );
  const info = (p: Product) => (
    <>
      <div className="flex justify-between gap-2 flex-wrap items-center">
        <h3>{t(...p.n)}</h3>
        {price(p)}
      </div>
      <p>{t(...p.d)}</p>
      {s.demo && (
        <small className="block mt-2">
          {t("Prix de démonstration", "Demo price", "سعر تجريبي")}
        </small>
      )}
      <small className="flex items-center gap-2 mt-3">
        <i
          className={
            "rounded-full w-2 h-2 " +
            (p.available ? "bg-emerald-600" : "bg-red-500")
          }
        />
        {p.available
          ? t("Disponible", "Available", "متوفر")
          : t("Indisponible", "Unavailable", "غير متوفر")}
      </small>
    </>
  );
  const reset = () => {
    Q("");
    C("");
    O(false);
    nav.current?.scrollTo(0, 0);
  };
  const heart = t("Favoris", "Favorites", "المفضلة");
  return (
    <main>
      <header className="wrap flex justify-between items-center">
        <a className="logo" href="#" dir="ltr" aria-label={s.name}>
          {s.name === "Mozart Coffee" ? (
            <>
              Mozart
              <small> Coffee </small>
            </>
          ) : (
            s.name
          )}
        </a>
        <div className="flex gap-5 items-center">
          {s.instagram && (
            <a
              href={s.instagram}
              aria-label="Instagram"
              className="social-link"
            >
              <Instagram size={19} />
            </a>
          )}
          <a
            href={s.maps}
            className="hidden sm:flex items-center gap-2 border-e pe-5"
          >
            <MapPin size={17} />
            {s.address === "Radès, Ben Arous"
              ? t(s.address, "Radès, Ben Arous", "رادس، بن عروس")
              : s.address}
          </a>
          <label className="relative flex items-center gap-2">
            <Globe size={18} />
            {t("FR", "EN", "عربي")}
            <ChevronDown size={14} />
            <select
              aria-label="Langue / Language / اللغة"
              className="absolute inset-0 w-full opacity-0 cursor-pointer"
              value={lang}
              onChange={(e) => {
                L(+e.target.value);
                localStorage.lang = e.target.value;
                reset();
              }}
            >
              {["Français", "English", "العربية"].map((x, i) => (
                <option key={x} value={i}>
                  {x}
                </option>
              ))}
            </select>
          </label>
          <button
            className="round"
            aria-label={t("Thème", "Theme", "المظهر")}
            onClick={() => {
              D(!dark);
              localStorage.mozartTheme = dark ? "light" : "dark";
            }}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
        </div>
      </header>
      <section className="hero">
        <motion.img
          className={slide === 0 ? "triptych" : undefined}
          key={slide}
          initial={{ opacity: 0.5 }}
          animate={{ opacity: 1 }}
          src={["/lounge.webp", "/hero.webp", "/12.webp"][slide]}
          alt=""
          fetchPriority="high"
        />
        <div className="wrap relative">
          <div className="eyebrow flex items-center gap-3">
            <span className="w-9 h-px bg-current" />
            {t("Radès · Ben Arous", "Radès · Ben Arous", "رادس · بن عروس")}
          </div>
          <h1 dir="ltr" aria-label={s.name}>
            {s.name === "Mozart Coffee" ? (
              <>
                Mozart <em>Coffee</em>
              </>
            ) : (
              s.name
            )}
          </h1>
          <a className="cta" href="#menu">
            {t("Découvrir notre menu", "Explore our menu", "اكتشف قائمتنا")}{" "}
            <ArrowDown size={18} />
          </a>
          <div className="dots flex">
            {[0, 1, 2].map((i) => (
              <button
                key={i}
                aria-label={"Photo " + (i + 1)}
                aria-pressed={slide === i}
                onClick={() => A(i)}
              >
                <span />
              </button>
            ))}
          </div>
        </div>
      </section>
      <div id="menu" className="wrap">
        <div className="tools flex items-center justify-between gap-3 flex-wrap">
          <div>
            <h2>{t("Notre menu", "Our menu", "قائمتنا")}</h2>
            {s.demo && (
              <small>
                {t(
                  "Exemple de carte · Prix à confirmer",
                  "Sample menu · Prices unconfirmed",
                  "قائمة تجريبية · الأسعار غير مؤكدة",
                )}
              </small>
            )}
          </div>
          <div className="flex gap-3 items-center">
            <label className="search flex gap-3 items-center">
              <Search size={19} />
              <input
                type="search"
                placeholder={t(
                  "Rechercher un produit…",
                  "Search the menu…",
                  "ابحث عن منتج…",
                )}
                value={q}
                onChange={(e) => Q(e.target.value)}
              />
            </label>
            <button
              className="round"
              aria-label={heart}
              aria-pressed={only}
              onClick={() => {
                reset();
                O(!only);
              }}
            >
              <Heart fill={only ? "currentColor" : "none"} />
            </button>
          </div>
        </div>
      </div>
      <div className="sticky top-0 z-10 strip">
        <div className="wrap flex items-center">
          <div ref={nav} className="flex overflow-auto gap-2.5 grow">
            {[{ id: "", n: ["Tout", "All", "الكل"] }, ...categories].map(
              (c, i) => {
                const Icon = i ? icons[+c.id.slice(3)] || Utensils : LayoutGrid;
                return (
                  <button
                    key={c.id}
                    aria-pressed={cat === c.id}
                    onClick={(e) => {
                      C(c.id);
                      e.currentTarget.scrollIntoView({
                        block: "nearest",
                        inline: "center",
                      });
                      if (
                        document.querySelector("#menu")!.getBoundingClientRect()
                          .top < 0
                      )
                        document.querySelector("#menu")!.scrollIntoView();
                    }}
                  >
                    <Icon size={17} />
                    {t(...c.n)}
                  </button>
                );
              },
            )}
          </div>
          <button
            aria-label={t("Autres catégories", "More categories", "المزيد")}
            className="round ms-2 rtl:rotate-180"
            onClick={() => {
              const n = nav.current!;
              if (Math.abs(n.scrollLeft) + n.clientWidth >= n.scrollWidth - 2)
                n.scrollTo(0, 0);
              else n.scrollBy((lang === 2 ? -1 : 1) * n.clientWidth * 0.75, 0);
            }}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
      <div className="wrap pb-12">
        {status === 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 animate-pulse">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-64 rounded-2xl bg-stone-300" />
            ))}
          </div>
        ) : status < 0 ? (
          <button onClick={() => location.reload()}>
            {t(
              "Chargement impossible. Réessayer",
              "Loading failed. Retry",
              "تعذر التحميل. حاول مجددا",
            )}
          </button>
        ) : !list.length ? (
          <button className="py-12" onClick={reset}>
            {t(
              "Aucun produit · Tout afficher",
              "No products · Show all",
              "لا توجد منتجات · عرض الكل",
            )}
          </button>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {list.map((p) => (
              <motion.article
                initial={{ opacity: 0.4, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                key={p.id}
              >
                <button
                  className="text-start block w-full"
                  onClick={() => {
                    I(p);
                    dialog.current?.showModal();
                  }}
                >
                  <img loading="lazy" src={p.image} alt="" />
                  {p.popular && (
                    <b>
                      <Star size={13} fill="currentColor" />
                      {t("Populaire", "Popular", "الأكثر طلباً")}
                    </b>
                  )}
                  <div className="details">{info(p)}</div>
                </button>
                <button
                  aria-label={heart + " " + t(...p.n)}
                  aria-pressed={fav.includes(p.id)}
                  className="round save"
                  onClick={() => {
                    const next = fav.includes(p.id)
                      ? fav.filter((x) => x !== p.id)
                      : [...fav, p.id];
                    F(next);
                    localStorage.mozartFav = JSON.stringify(next);
                  }}
                >
                  <Heart fill={fav.includes(p.id) ? "currentColor" : "none"} />
                </button>
              </motion.article>
            ))}
          </div>
        )}
      </div>
      {s.instagram && (
        <section className="wrap lounge-gallery">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <h2>{t("Moments Mozart", "Mozart moments", "لحظات موزارت")}</h2>
            <a
              className="social-link flex items-center gap-2"
              href={s.instagram}
            >
              <Instagram size={18} />
              {t(
                "Voir sur Instagram",
                "View on Instagram",
                "شاهد على إنستغرام",
              )}
            </a>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-5" dir="ltr">
            {[
              t("Mojito", "Mojito", "موهيتو"),
              t("Tiramisu", "Tiramisu", "تيراميسو"),
              t("Crêpe", "Crêpe", "كريب"),
            ].map((name, index) => (
              <figure key={index}>
                <div
                  className="lounge-photo"
                  style={{ backgroundPosition: index * 50 + "% center" }}
                />
                <figcaption>{name}</figcaption>
              </figure>
            ))}
          </div>
          <small>
            {t(
              "Illustrations générées par IA",
              "AI-generated illustrations",
              "صور توضيحية مولّدة بالذكاء الاصطناعي",
            )}
          </small>
        </section>
      )}
      <footer className="wrap flex flex-wrap gap-5 items-center py-10 border-t">
        <h3>{s.name}</h3>
        <a href={s.maps} className="flex gap-2">
          <MapPin size={18} />
          Google Maps
        </a>
        {s.phone && <a href={"tel:" + s.phone}>{s.phone}</a>}
        {s.hours}
        {s.instagram && <a href={s.instagram}>Instagram</a>}
        {s.demo && (
          <small>
            {t(
              "Carte de démonstration · Photos illustratives et tarifs à confirmer",
              "Demo menu · Illustrative photos and unconfirmed prices",
              "قائمة تجريبية · الصور توضيحية والأسعار غير مؤكدة",
            )}
          </small>
        )}
      </footer>
      <dialog
        ref={dialog}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        {item && (
          <div>
            <button
              className="round save"
              aria-label={t("Fermer", "Close", "إغلاق")}
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
            <img src={item.image} alt="" />
            <div className="details">{info(item)}</div>
          </div>
        )}
      </dialog>
    </main>
  );
}
function tCode(i: number) {
  return ["fr", "en", "ar"][i];
}
