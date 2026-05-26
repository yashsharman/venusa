import { founderImage } from "../data/siteData";

function FounderSection() {
  return (
    <section className="section-shell grid lg:grid-cols-2">
      <div className="bg-secondary/55 fade-up">
        <img
          alt="Meet the Venusa founder"
          className="h-full min-h-[22rem] w-full object-cover image-zoom"
          src={founderImage}
        />
      </div>
      <div className="bg-surface-warm px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
        <div className="mx-auto max-w-2xl space-y-5 fade-up delay-1">
          <h2 className="font-display text-5xl font-semibold italic text-primary">
            Meet Our Founder
          </h2>
          <h3 className="font-display text-4xl font-semibold italic text-plum">
            The Venusa Studio
          </h3>
          <p className="text-lg leading-8 text-primary/90">
            Venusa began with a simple idea: handcrafted chocolate should feel
            warm, indulgent, and premium without losing the playful charm that
            makes gifting memorable.
          </p>
          <p className="text-lg leading-8 text-primary/90">
            Built from small-batch making and a love for thoughtful presentation,
            Venusa creates bars, bites, and gift boxes that feel special from the
            first glance to the final bite.
          </p>
          <p className="text-lg leading-8 text-primary/90">
            From intimate celebrations to festive hampers, this is just the
            beginning of the Venusa story.
          </p>
        </div>
      </div>
    </section>
  );
}

export default FounderSection;
