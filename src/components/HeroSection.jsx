import { Link } from "react-router-dom";
import { lollies } from "../data/siteData";

function HeroSection() {
  return (
    <section className="section-shell bg-primary text-white">
      <div className="glow-orb absolute -left-8 top-10 h-40 w-40 rounded-full bg-secondary/20 blur-3xl" />
      <div className="drift absolute right-4 top-20 h-28 w-28 rounded-full bg-tertiary/20 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:px-10 lg:py-10">
        <div className="overflow-hidden bg-surface-warm fade-up delay-1">
          <img
            alt="Venusa signature milk chocolate bars"
            className="aspect-[1/1.02] w-full object-cover soft-float"
            src={lollies}
            style={{
              objectPosition: "50% 35%",
              transform: "scale(1.58)",
            }}
          />
        </div>

        <div className="space-y-5 text-center lg:px-8">
          <h1 className="font-display text-5xl font-semibold italic leading-none sm:text-6xl fade-up delay-1">
            Choco Lollies
          </h1>
          <p className="text-xl font-semibold text-tertiary fade-up delay-2">
            Chocolate Lollies line by Venusa.
          </p>
          <p className="mx-auto max-w-xl text-lg leading-8 text-white/88 fade-up delay-3">
            Made fresh in small limited batches because true indulgence should
            always feel personal, playful, and worth gifting.
          </p>
          <Link
            className="inline-flex h-14 w-full max-w-[36rem] items-center justify-center rounded-full bg-tertiary px-8 text-lg font-medium text-primary transition hover:bg-[#ffdd88] fade-up delay-4 interactive-lift"
            to="/shop"
          >
            Shop now
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
