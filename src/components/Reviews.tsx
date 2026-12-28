import { useEffect, useState, type FormEvent } from "react";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { vegPickles, nonVegPickles, karamPowders } from "@/lib/picklePrices";

const productGroups = [
  { label: "Veg Pickles", products: vegPickles },
  { label: "Non-Veg Pickles", products: nonVegPickles },
  { label: "Karam Powders", products: karamPowders },
];

const inputClass =
  "w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

type ReviewItem = {
  id: number | string;
  name: string;
  product: string;
  rating: number;
  review: string;
  created_at: string;
};

const Stars = ({ value, size = "h-5 w-5" }: { value: number; size?: string }) => (
  <span className="inline-flex" aria-label={value + " out of 5 stars"}>
    {[1, 2, 3, 4, 5].map((star) => (
      <Star
        key={star}
        className={
          size +
          " " +
          (star <= Math.round(value)
            ? "fill-primary text-primary"
            : "text-muted-foreground/40")
        }
      />
    ))}
  </span>
);

const Reviews = () => {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [count, setCount] = useState(0);
  const [average, setAverage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [name, setName] = useState("");
  const [product, setProduct] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [review, setReview] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let cancelled = false;
    fetch("/api/reviews")
      .then(async (res) => {
        const data = await res.json().catch(() => null);
        if (!res.ok || !data) throw new Error("load");
        if (cancelled) return;
        setReviews(Array.isArray(data.reviews) ? data.reviews : []);
        setCount(Number(data.count) || 0);
        setAverage(Number(data.average) || 0);
      })
      .catch(() => {
        if (!cancelled) {
          setLoadError("Reviews could not be loaded right now.");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          product,
          rating,
          review: review.trim(),
          website,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data || !data.review) {
        throw new Error(
          (data && data.error) ||
            "Your review could not be posted. Please try again."
        );
      }
      const created = data.review as ReviewItem;
      setReviews((prev) => [created, ...prev]);
      setCount((prev) => prev + 1);
      setAverage((prev) =>
        count > 0 ? (prev * count + created.rating) / (count + 1) : created.rating
      );
      setSuccess("Thank you. Your review is now visible above.");
      setName("");
      setProduct("");
      setRating(5);
      setReview("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Your review could not be posted. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="reviews" className="bg-accent/40 py-14 sm:py-20">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Customer reviews
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
            What our customers say
          </h2>
          {count > 0 && (
            <div className="mt-3 flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Stars value={average} />
              <span>
                {average.toFixed(1)} from {count}{" "}
                {count === 1 ? "review" : "reviews"}
              </span>
            </div>
          )}
        </div>

        <div className="mx-auto mt-10 max-w-4xl">
          {loading ? (
            <p className="text-center text-sm text-muted-foreground">
              Loading reviews...
            </p>
          ) : loadError ? (
            <p className="text-center text-sm text-muted-foreground">{loadError}</p>
          ) : reviews.length === 0 ? (
            <p className="rounded-2xl border border-border bg-card px-6 py-8 text-center text-base text-foreground shadow-sm">
              Be among the first to review us — order, taste, and tell us what
              you think!
            </p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {reviews.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-border bg-card p-5 shadow-sm"
                >
                  <Stars value={item.rating} size="h-4 w-4" />
                  <p className="mt-3 text-sm leading-relaxed text-foreground">
                    {item.review}
                  </p>
                  <p className="mt-4 text-sm font-semibold text-foreground">
                    {item.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {item.product} ·{" "}
                    {new Date(item.created_at).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-10 max-w-2xl rounded-2xl border border-border bg-card p-6 text-left shadow-sm sm:p-8"
        >
          <h3 className="font-display text-xl font-bold text-foreground">
            Write a review
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Your review will appear on this page right away.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-foreground">
              Your name
              <input
                className={inputClass + " mt-1.5"}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Priya Sharma"
                required
                minLength={2}
                maxLength={60}
                autoComplete="name"
              />
            </label>
            <label className="block text-sm font-medium text-foreground">
              Product you tried
              <select
                className={inputClass + " mt-1.5"}
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                required
              >
                <option value="" disabled>
                  Choose a product
                </option>
                {productGroups.map((group) => (
                  <optgroup key={group.label} label={group.label}>
                    {group.products.map((p) => (
                      <option key={p.name} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>
          </div>
          <div className="mt-4">
            <span className="text-sm font-medium text-foreground">Your rating</span>
            <div className="mt-1.5 flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  aria-label={star + (star === 1 ? " star" : " stars")}
                  aria-pressed={rating === star}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="rounded p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Star
                    className={
                      "h-7 w-7 " +
                      (star <= (hoverRating || rating)
                        ? "fill-primary text-primary"
                        : "text-muted-foreground/40")
                    }
                  />
                </button>
              ))}
            </div>
          </div>
          <label className="mt-4 block text-sm font-medium text-foreground">
            Your review
            <textarea
              className={inputClass + " mt-1.5 min-h-24 resize-y"}
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="How was the taste, spice and packing?"
              required
              minLength={3}
              maxLength={1000}
            />
          </label>
          <input
            type="text"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />
          {error && (
            <p role="alert" className="mt-4 text-sm font-medium text-destructive">
              {error}
            </p>
          )}
          {success && (
            <p role="status" className="mt-4 text-sm font-medium text-primary">
              {success}
            </p>
          )}
          <Button type="submit" size="lg" className="mt-6 w-full" disabled={submitting}>
            {submitting ? "Posting..." : "Post my review"}
          </Button>
        </form>
      </div>
    </section>
  );
};

export default Reviews;
