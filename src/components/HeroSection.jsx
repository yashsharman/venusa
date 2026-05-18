import { Link } from "react-router-dom";
import { lollies } from "../data/siteData";

function HeroSection() {
  return (
    <section className="bg-primary text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:px-10 lg:py-10">
        <div className="overflow-hidden bg-surface-warm">
          <img
            alt="Venusa signature milk chocolate bars"
            className="aspect-[1/1.02] w-full object-cover"
            src={lollies}
            style={{
              objectPosition: "50% 35%",
              transform: "scale(1.58)",
            }}
          />
        </div>

        <div className="space-y-5 text-center lg:px-8">
          <h1 className="font-display text-5xl font-semibold italic leading-none sm:text-6xl">
            Choco Lollies
          </h1>
          <p className="text-xl font-semibold text-tertiary">
            Chocolate Lollies line by Venusa.
          </p>
          <p className="mx-auto max-w-xl text-lg leading-8 text-white/88">
            Made fresh in small limited batches because true indulgence should
            always feel personal, playful, and worth gifting.
          </p>
          <Link
            className="inline-flex h-14 w-full max-w-[36rem] items-center justify-center rounded-full bg-tertiary px-8 text-lg font-medium text-primary transition hover:bg-[#ffdd88]"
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
