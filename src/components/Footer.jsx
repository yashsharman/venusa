import Icon from "./Icon";

function Footer() {
  return (
    <footer className="section-shell bg-primary text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-10 lg:py-14">
        <div className="space-y-5 fade-up">
          <h2 className="font-display text-5xl font-semibold italic">
            OUR LESS CALORIES CHOCOLATES
          </h2>
          <p className="max-w-lg text-lg leading-8 text-white/88">
            Elevate your gifts, events, and celebrations with Venusa chocolates.
          </p>
          <p className="text-lg leading-8 text-white/88">
            For bulk purchases please get in touch:
          </p>
        </div>

        <div className="flex flex-col justify-between gap-10 lg:items-end fade-up delay-2">
          <div className="w-full pt-2 lg:pt-12">
            <div className="flex h-14 items-center rounded-full bg-white/88 px-6 transition-shadow duration-300 hover:shadow-[0_18px_34px_rgba(255,255,255,0.12)]">
              <label className="sr-only" htmlFor="footer-email">
                Email address
              </label>
              <input
                className="min-w-0 flex-1 bg-transparent text-lg text-primary outline-none placeholder:text-primary/45"
                id="footer-email"
                placeholder="Email address"
                type="email"
              />
              <button
                aria-label="Submit email"
                className="text-tertiary transition hover:text-secondary interactive-lift"
                type="button"
              >
                <Icon className="h-6 w-6" name="arrowRight" />
              </button>
            </div>
          </div>

          <div className="flex w-full flex-col gap-8 lg:items-end">
            <p className="text-base text-white/75">© 2026 Venusa</p>
            <div className="flex items-center gap-5 text-2xl text-white/82">
              <a aria-label="Facebook" className="interactive-lift" href="#0">
                <Icon name="facebook" />
              </a>
              <a aria-label="Instagram" className="interactive-lift" href="#0">
                <Icon name="instagram" />
              </a>
              <a aria-label="TikTok" className="interactive-lift" href="#0">
                <Icon name="tiktok" />
              </a>
              <a aria-label="X" className="interactive-lift" href="#0">
                <Icon name="x" />
              </a>
              <a aria-label="YouTube" className="interactive-lift" href="#0">
                <Icon name="youtube" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
