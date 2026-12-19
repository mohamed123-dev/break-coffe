import { ArrowUpRight, Star } from "lucide-react";
import type { Review } from "./data";

export function isGoogleLink(link: string) {
  try {
    const u = new URL(link);
    return (
      u.protocol === "https:" &&
      !u.username &&
      !u.password &&
      (["maps.app.goo.gl", "share.google", "maps.google.com"].includes(
        u.hostname,
      ) ||
        (["google.com", "www.google.com", "goo.gl"].includes(u.hostname) &&
          u.pathname.startsWith("/maps")))
    );
  } catch {
    return false;
  }
}

export function Reviews({
  reviews = [],
  maps,
  t,
}: {
  reviews?: Review[];
  maps: string;
  t: (...labels: string[]) => string;
}) {
  const selected = reviews.filter(
    (r) =>
      (r.rating === 4 || r.rating === 5) &&
      r.author?.trim() &&
      r.text?.trim() &&
      isGoogleLink(r.link),
  );
  return (
    <section className="reviews wrap" aria-labelledby="reviews-title">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 id="reviews-title">
            {t("Avis Google", "Google reviews", "تقييمات Google")}
          </h2>
          {selected.length > 0 && (
            <p>
              {t(
                "Sélection d’avis à 4 et 5 étoiles",
                "Selected 4- and 5-star reviews",
                "تقييمات مختارة من ٤ و٥ نجوم",
              )}
            </p>
          )}
        </div>
        <a
          className="review-link"
          href={maps}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t(
            "Voir tous les avis sur Google Maps",
            "See all reviews on Google Maps",
            "كل التقييمات على خرائط Google",
          )}{" "}
          <ArrowUpRight size={17} />
        </a>
      </div>
      {selected.length > 0 && (
        <div className="review-list">
          {selected.map((r) => (
            <figure key={r.id}>
              <div
                className="flex gap-1"
                role="img"
                aria-label={r.rating + " / 5"}
                dir="ltr"
              >
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    aria-hidden="true"
                    size={17}
                    key={i}
                    fill={i <= r.rating ? "currentColor" : "none"}
                  />
                ))}
              </div>
              <blockquote dir="auto">{r.text}</blockquote>
              <figcaption>
                <a href={r.link} target="_blank" rel="noopener noreferrer">
                  <bdi>{r.author}</bdi> · Google Maps <ArrowUpRight size={14} />
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}

export function ReviewEditor({
  reviews = [],
  save,
}: {
  reviews?: Review[];
  save: (next: Review[]) => Promise<void>;
}) {
  function editor(review?: Review) {
    return (
      <details key={review?.id || "new"}>
        <summary>
          {review
            ? review.author + " · " + review.rating + "/5"
            : "+ Nouvel avis"}
        </summary>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const f = new FormData(form);
            const entry = {
              id: review?.id || crypto.randomUUID(),
              author: String(f.get("author")).trim(),
              text: String(f.get("text")).trim(),
              rating: Number(f.get("rating")),
              link: String(f.get("link")).trim(),
            };
            if (
              !isGoogleLink(entry.link) ||
              !entry.author ||
              !entry.text ||
              ![4, 5].includes(entry.rating)
            ) {
              alert(
                "Vérifiez le nom, le commentaire, la note et le lien de partage Google Maps.",
              );
              return;
            }
            await save(
              review
                ? reviews.map((r) => (r.id === review.id ? entry : r))
                : [entry, ...reviews],
            );
          }}
        >
          <label>
            Auteur
            <input
              required
              name="author"
              defaultValue={review?.author}
              maxLength={120}
            />
          </label>
          <label>
            Note
            <select required name="rating" defaultValue={review?.rating ?? ""}>
              <option disabled value="">
                Choisir
              </option>
              <option value="4">4 ★</option>
              <option value="5">5 ★</option>
            </select>
          </label>
          <label>
            Commentaire original
            <textarea
              required
              name="text"
              rows={4}
              dir="auto"
              defaultValue={review?.text}
            />
          </label>
          <label>
            Lien de partage de l’avis Google Maps
            <input
              required
              type="url"
              name="link"
              defaultValue={review?.link}
            />
          </label>
          <button>Enregistrer l’avis</button>
          {review && (
            <button
              type="button"
              onClick={() => {
                if (confirm("Retirer cet avis du site ?"))
                  void save(reviews.filter((r) => r.id !== review.id));
              }}
            >
              Retirer du site
            </button>
          )}
        </form>
      </details>
    );
  }
  return (
    <details>
      <summary>Avis Google ({reviews.length})</summary>
      <p>
        Copiez uniquement les avis authentiques de Mozart Coffee à Radès, avec
        le nom, le texte et la note d’origine. Dans Google Maps, utilisez
        Partager sur l’avis puis Copier le lien.
      </p>
      {editor()}
      {reviews.map(editor)}
    </details>
  );
}
