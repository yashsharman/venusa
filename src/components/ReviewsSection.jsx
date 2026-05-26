import { review, reviewTicker } from "../data/siteData";
import Icon from "./Icon";
import Marquee from "./Marquee";

function ReviewsSection() {
  return (
    <section className="section-shell bg-primary text-white">
      <Marquee dark items={reviewTicker} />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="grid items-center gap-6 lg:grid-cols-[40px_1fr_40px] fade-up">
          <button
            aria-label="Previous review"
            className="hidden text-white/70 transition hover:text-secondary lg:inline-flex interactive-lift"
            type="button"
          >
            <Icon className="h-6 w-6" name="arrowLeft" />
          </button>

          <div className="space-y-6 text-center">
            <div
              aria-label="5 star review"
              className="flex items-center justify-center gap-1 text-3xl text-tertiary"
            >
              {Array.from({ length: 5 }).map((_, index) => (
                <Icon className="h-7 w-7 soft-float" key={index} name="star" />
              ))}
            </div>
            <p className="mx-auto max-w-4xl font-display text-3xl font-semibold italic leading-tight sm:text-4xl">
              {review.quote}
            </p>
            <h3 className="text-4xl font-semibold text-secondary">{review.author}</h3>
            <div className="flex items-center justify-center gap-2">
              <span className="h-2 w-2 rounded-full bg-white/35" />
              <span className="h-2 w-2 rounded-full bg-white/35" />
              <span className="h-2 w-2 rounded-full bg-white/35" />
              <span className="h-2 w-2 rounded-full bg-white/35" />
              <span className="h-2 w-2 rounded-full bg-white" />
            </div>
          </div>

          <button
            aria-label="Next review"
            className="hidden justify-self-end text-white/70 transition hover:text-secondary lg:inline-flex interactive-lift"
            type="button"
          >
            <Icon className="h-6 w-6" name="arrowRight" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default ReviewsSection;
