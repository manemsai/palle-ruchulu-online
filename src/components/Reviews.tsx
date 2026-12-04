import { useState, type FormEvent } from "react";
import { MessageCircle, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { waLink } from "@/lib/site";
import { vegPickles, nonVegPickles, karamPowders } from "@/lib/picklePrices";

const productGroups = [
  { label: "Veg Pickles", products: vegPickles },
  { label: "Non-Veg Pickles", products: nonVegPickles },
  { label: "Karam Powders", products: karamPowders },
];

const inputClass =
  "w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const Reviews = () => {
  const [name, setName] = useState("");
  const [product, setProduct] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [review, setReview] = useState("");
  const [showReview, setShowReview] = useState(true);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = `Hi Palle Ruchulu! Here is my feedback.\n\nName: ${name.trim()}\nProduct: ${product}\nRating: ${rating}/5 stars\nShow my review on the website: ${showReview ? "Yes" : "No"}\n\nReview:\n${review.trim()}`;
    window.open(waLink(message), "_blank", "noopener,noreferrer");
  };

  const activeRating = hoverRating || rating;

  return (
    <section id="reviews" className="bg-[#FFF6E5] py-16 sm:py-20 scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <p className="eyebrow mb-3 !justify-center mx-auto">Customer Reviews &amp; Feedback</p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-foreground mb-4">
              What our customers say
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Be among the first to review us — order, taste, and tell us what you think!
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-card"
          >
            <h3 className="font-display text-2xl font-semibold text-foreground mb-6">
              Leave your feedback
            </h3>

            <div className="space-y-5">
              <div>
                <label htmlFor="review-name" className="block text-sm font-semibold text-foreground mb-2">
                  Your name
                </label>
                <input
                  id="review-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="review-product" className="block text-sm font-semibold text-foreground mb-2">
                  Product you bought
                </label>
                <select
                  id="review-product"
                  required
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                  className={inputClass}
                >
                  <option value="" disabled>
                    Select a product
                  </option>
                  {productGroups.map((group) => (
                    <optgroup key={group.label} label={group.label}>
                      {group.products.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-sm font-semibold text-foreground mb-2">
                  Your rating
                </span>
                <div
                  className="flex items-center gap-1"
                  onMouseLeave={() => setHoverRating(0)}
                  role="radiogroup"
                  aria-label="Star rating"
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setRating(n)}
                      onMouseEnter={() => setHoverRating(n)}
                      onFocus={() => setHoverRating(n)}
                      onBlur={() => setHoverRating(0)}
                      aria-label={`Rate ${n} star${n > 1 ? "s" : ""}`}
                      aria-checked={rating === n}
                      role="radio"
                      className="p-1 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <Star
                        className={`h-8 w-8 ${
                          n <= activeRating
                            ? "text-amber-500 fill-amber-500"
                            : "text-muted-foreground"
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-sm font-semibold text-foreground">
                    {rating}/5 stars
                  </span>
                </div>
              </div>

              <div>
                <label htmlFor="review-text" className="block text-sm font-semibold text-foreground mb-2">
                  Your review
                </label>
                <textarea
                  id="review-text"
                  required
                  rows={4}
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  placeholder="Tell us what you loved (or what we can do better)…"
                  className={`${inputClass} resize-y`}
                />
              </div>

              <label className="flex items-start gap-2.5 text-sm text-foreground cursor-pointer">
                <input
                  type="checkbox"
                  checked={showReview}
                  onChange={(e) => setShowReview(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
                />
                You can show my review on the website
              </label>

              <Button type="submit" className="w-full sm:w-auto">
                <MessageCircle className="h-4 w-4 mr-2" /> Send Feedback on WhatsApp
              </Button>
              <p className="text-xs text-muted-foreground">
                Your feedback opens in WhatsApp — just press send there.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
