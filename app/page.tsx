"use client";
import { useEffect, useRef, useState } from "react";
import {
  Coffee,
  MapPin,
  Moon,
  Pause,
  Play,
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
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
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
const clips = ["/18.webp", "/tiramisu.webp", "/mojito.webp"];

function MenuMedia({ image, active }: { image: string; active: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, fail] = useState(false);
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    let current = true;
    if (active) {
      el.play().catch(() => {
        if (current) fail(true);
      });
    } else {
      el.pause();
    }
    return () => {
      current = false;
    };
  }, [active, image]);
  return (
    <>
      <img src={image} alt="" loading={active ? "eager" : "lazy"} />
      {clips.includes(image) && !failed && (
        <video
          ref={video}
          className={playing ? "visible-clip" : ""}
          aria-hidden="true"
          muted
          playsInline
          loop
          preload="none"
          onPlaying={() => setPlaying(true)}
          onError={() => fail(true)}
          src={image.replace(".webp", ".mp4")}
        />
      )}
    </>
  );
}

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
  const reduced = useReducedMotion();
  const [paused, pause] = useState(false);
  const slides = clips;
  const [preview, setPreview] = useState("");
  const canPlay = reduced === false && !paused;
  useEffect(() => {
    if (paused || reduced || item) return;
    const timer = window.setTimeout(
      () => A((i) => (i + 1) % slides.length),
      5500,
    );
    return () => window.clearTimeout(timer);
  }, [paused, reduced, item, slide, slides.length]);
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
        <AnimatePresence initial={false}>
          <motion.div
            className="hero-film"
            key={slide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.65 }}
          >
            <MenuMedia image={slides[slide]} active={canPlay && !item} />
          </motion.div>
        </AnimatePresence>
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
            {!reduced && (
              <button
                data-paused={paused}
                aria-label={
                  paused
                    ? t("Lecture", "Play", "تشغيل")
                    : t("Pause", "Pause", "إيقاف مؤقت")
                }
                onClick={() => pause(!paused)}
              >
                {paused ? <Play size={15} /> : <Pause size={15} />}
              </button>
            )}
            {slides.map((_, i) => (
              <button
                key={i}
                aria-label={"Photo " + (i + 1)}
                aria-pressed={slide === i}
                onClick={() => {
                  A(i);
                  pause(false);
                }}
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
            {list.map((p, index) => (
              <motion.article
                initial={reduced ? false : { opacity: 0, y: 24 }}
                transition={{
                  duration: reduced ? 0 : 0.4,
                  delay: reduced ? 0 : Math.min(index, 5) * 0.055,
                }}
                animate={{ opacity: 1, y: 0 }}
                key={cat + p.id}
              >
                <button
                  className="text-start block w-full"
                  onMouseEnter={() => setPreview(p.id)}
                  onMouseLeave={() => setPreview("")}
                  onFocus={() => setPreview(p.id)}
                  onBlur={() => setPreview("")}
                  onClick={() => {
                    I(p);
                    dialog.current?.showModal();
                  }}
                >
                  <div className="product-photo">
                    <MenuMedia
                      image={p.image}
                      active={canPlay && !item && preview === p.id}
                    />
                  </div>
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
              "Carte de démonstration · Visuels illustratifs dont images IA · Tarifs à confirmer",
              "Demo menu · Includes AI imagery · Prices unconfirmed",
              "قائمة تجريبية · تشمل صورًا مولّدة بالذكاء الاصطناعي والأسعار غير مؤكدة",
            )}
          </small>
        )}
      </footer>
      <dialog
        ref={dialog}
        onClose={() => I(undefined)}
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
            <div className="product-photo">
              <MenuMedia image={item.image} active={canPlay} />
            </div>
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
