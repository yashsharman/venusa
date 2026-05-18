import {
  FaFacebookF,
  FaInstagram,
  FaStar,
  FaTiktok,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import {
  FiChevronLeft,
  FiChevronRight,
  FiMinus,
  FiPlus,
  FiSearch,
  FiShoppingBag,
  FiUser,
} from "react-icons/fi";
import { HiOutlineBars3 } from "react-icons/hi2";
import logoImage from "./assets/images/IMG-20260517-WA0000.jpg";
import giftsImage from "./assets/images/IMG-20260517-WA0001.jpg";
import barsImage from "./assets/images/IMG-20260517-WA0002.jpg";
import bitesImage from "./assets/images/IMG-20260517-WA0003.jpg";
import founderImage from "./assets/images/IMG-20260517-WA0005.jpg";
import cupsImage from "./assets/images/IMG-20260517-WA0006.jpg";

const navLinks = ["HOME", "SHOP", "VALENTINE'S"];

const heroTicker = [
  "Dreamy Milk Bars",
  "Freshly Crafted",
  "Gift-Worthy Bites",
  "Dreamy Milk Bars",
  "Freshly Crafted",
  "Gift-Worthy Bites",
];

const reviewTicker = [
  "Real People. Real Reviews.",
  "Real People. Real Reviews.",
  "Real People. Real Reviews.",
  "Real People. Real Reviews.",
];

const products = [
  {
    name: "Dreamy Milk Bars",
    price: "Rs. 990.00",
    oldPrice: "Rs. 1,290.00",
    image: barsImage,
    imagePosition: "50% 40%",
    imageScale: 1.48,
    badge: "Sale",
  },
  {
    name: "Heavenly Dark Chocolate",
    price: "Rs. 799.00",
    oldPrice: "Rs. 999.00",
    image: cupsImage,
    imagePosition: "86% center",
    imageScale: 1.48,
    badge: "Sale",
  },
  {
    name: "Blissful Bites",
    price: "Rs. 590.00",
    oldPrice: "Rs. 699.00",
    image: bitesImage,
    imagePosition: "18% center",
    imageScale: 1.44,
    badge: "Sale",
  },
  {
    name: "Venusa Gift Box",
    price: "Rs. 1,250.00",
    oldPrice: "Rs. 1,499.00",
    image: giftsImage,
    imagePosition: "50% center",
    imageScale: 1.02,
    badge: "Sale",
  },
];

const policies = [
  "About Us",
  "Contact Us",
  "Privacy Policy",
  "Refund & Cancellation Policy",
  "Shipping & Delivery Policy",
  "Terms & Conditions",
];

const review = {
  quote:
    '"Totally loved the chocolate, the finish, and how premium the whole box felt. Coming back for gifting."',
  author: "Ishita",
};

function Icon({ name, className = "" }) {
  const icons = {
    menu: HiOutlineBars3,
    search: FiSearch,
    user: FiUser,
    bag: FiShoppingBag,
    plus: FiPlus,
    minus: FiMinus,
    arrowLeft: FiChevronLeft,
    arrowRight: FiChevronRight,
    facebook: FaFacebookF,
    instagram: FaInstagram,
    tiktok: FaTiktok,
    x: FaXTwitter,
    youtube: FaYoutube,
  };

  const SelectedIcon = icons[name];
  return <SelectedIcon aria-hidden="true" className={className} />;
}

function Marquee({ items, dark = false }) {
  return (
    <div
      className={
        dark
          ? "overflow-hidden border-y border-white/10 bg-primary text-white"
          : "overflow-hidden border-y border-primary/10 bg-surface-warm text-primary"
      }
    >
      <div className="flex w-max animate-marquee">
        {[...items, ...items].map((item, index) => (
          <span
            className="flex-none px-5 py-3 font-display text-3xl font-semibold italic tracking-tight sm:px-7"
            key={`${item}-${index}`}
          >
            {index !== 0 ? "• " : ""}
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProductCard({ product }) {
  return (
    <article className="space-y-3">
      <div className="relative overflow-hidden bg-surface-warm">
        <span className="absolute right-3 top-3 z-10 rounded-full bg-primary px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-white">
          {product.badge}
        </span>
        <img
          alt={product.name}
          className="aspect-[0.92/1.04] w-full object-cover"
          src={product.image}
          style={{
            objectPosition: product.imagePosition,
            transform: product.imageScale
              ? `scale(${product.imageScale})`
              : undefined,
          }}
        />
      </div>
      <div className="space-y-1">
        <h3 className="text-lg font-medium text-primary">{product.name}</h3>
        <p className="flex flex-wrap items-center gap-2 text-base text-primary">
          <span>{product.price}</span>
          <del className="text-primary/45">{product.oldPrice}</del>
        </p>
      </div>
      <div className="flex items-center gap-3">
        <div className="grid h-12 grid-cols-3 items-center border border-primary/15 bg-white/50">
          <button
            className="inline-flex h-12 w-12 items-center justify-center text-primary transition hover:bg-primary/5"
            type="button"
          >
            <Icon className="h-4 w-4" name="minus" />
          </button>
          <span className="inline-flex min-w-10 items-center justify-center text-sm font-medium text-primary">
            1
          </span>
          <button
            className="inline-flex h-12 w-12 items-center justify-center text-primary transition hover:bg-primary/5"
            type="button"
          >
            <Icon className="h-4 w-4" name="plus" />
          </button>
        </div>
        <button
          className="inline-flex h-12 flex-1 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-white transition hover:bg-plum"
          type="button"
        >
          Buy it now
        </button>
      </div>
    </article>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-surface font-sans text-primary">
      <header className="bg-primary text-white">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-10">
          <div className="hidden items-center justify-between lg:flex">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3">
                <img
                  alt="Venusa logo"
                  className="h-8 w-8 rounded-full object-cover"
                  src={logoImage}
                />
                <span className="text-2xl font-semibold">Venusa</span>
              </div>
              <nav aria-label="Primary" className="flex items-center gap-8 text-sm">
                {navLinks.map((link) => (
                  <a className="transition hover:text-secondary" href="#0" key={link}>
                    {link}
                  </a>
                ))}
              </nav>
            </div>

            <div className="flex items-center gap-5">
              <button aria-label="Search" type="button">
                <Icon className="h-5 w-5" name="search" />
              </button>
              <button aria-label="Account" type="button">
                <Icon className="h-5 w-5" name="user" />
              </button>
              <button aria-label="Shopping bag" type="button">
                <Icon className="h-5 w-5" name="bag" />
              </button>
            </div>
          </div>

          <div className="space-y-4 lg:hidden">
            <div className="grid grid-cols-[1fr_auto_1fr] items-center">
              <div className="flex items-center gap-4">
                <button aria-label="Menu" type="button">
                  <Icon className="h-5 w-5" name="menu" />
                </button>
                <button aria-label="Search" type="button">
                  <Icon className="h-5 w-5" name="search" />
                </button>
              </div>
              <div className="flex items-center justify-center gap-2">
                <img
                  alt="Venusa logo"
                  className="h-8 w-8 rounded-full object-cover"
                  src={logoImage}
                />
                <span className="text-2xl font-semibold">Venusa</span>
              </div>
              <div className="flex items-center justify-end gap-4">
                <button aria-label="Account" type="button">
                  <Icon className="h-5 w-5" name="user" />
                </button>
                <button aria-label="Shopping bag" type="button">
                  <Icon className="h-5 w-5" name="bag" />
                </button>
              </div>
            </div>

            <nav
              aria-label="Primary mobile"
              className="flex items-center justify-center gap-5 text-sm"
            >
              {navLinks.map((link) => (
                <a className="transition hover:text-secondary" href="#0" key={link}>
                  {link}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <Marquee items={heroTicker} />
      </header>

      <main>
        <section className="bg-primary text-white">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:px-10 lg:py-10">
            <div className="overflow-hidden bg-surface-warm">
              <img
                alt="Venusa signature milk chocolate bars"
                className="aspect-[1/1.02] w-full object-cover"
                src={barsImage}
                style={{
                  objectPosition: "50% 35%",
                  transform: "scale(1.58)",
                }}
              />
            </div>

            <div className="space-y-5 text-center lg:px-8">
              <h1 className="font-display text-5xl font-semibold italic leading-none sm:text-6xl">
                Dreamy Milk Bars.
              </h1>
              <p className="text-xl font-semibold text-tertiary">
                India&apos;s first-ever small batch chocolate line by Venusa.
              </p>
              <p className="mx-auto max-w-xl text-lg leading-8 text-white/88">
                Made fresh in small limited batches because true indulgence should
                always feel personal, playful, and worth gifting.
              </p>
              <button
                className="inline-flex h-14 w-full max-w-[36rem] items-center justify-center rounded-full bg-tertiary px-8 text-lg font-medium text-primary transition hover:bg-[#ffdd88]"
                type="button"
              >
                Shop now
              </button>
            </div>
          </div>
        </section>

        <section className="bg-surface-warm px-4 py-10 sm:px-6 lg:px-10 lg:py-12">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-6 text-3xl font-medium text-primary">Best Sellers</h2>
            <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.name} product={product} />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-primary text-white">
          <Marquee dark items={reviewTicker} />
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
            <div className="grid items-center gap-6 lg:grid-cols-[40px_1fr_40px]">
              <button
                aria-label="Previous review"
                className="hidden text-white/70 transition hover:text-secondary lg:inline-flex"
                type="button"
              >
                <Icon className="h-6 w-6" name="arrowLeft" />
              </button>

              <div className="space-y-6 text-center">
                <div
                  aria-label="5 star review"
                  className="flex items-center justify-center gap-1 text-3xl text-tertiary"
                >
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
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
                className="hidden justify-self-end text-white/70 transition hover:text-secondary lg:inline-flex"
                type="button"
              >
                <Icon className="h-6 w-6" name="arrowRight" />
              </button>
            </div>
          </div>
        </section>

        <section className="grid lg:grid-cols-2">
          <div className="bg-secondary/55">
            <img
              alt="Meet the Venusa founder"
              className="h-full min-h-[22rem] w-full object-cover"
              src={founderImage}
            />
          </div>
          <div className="bg-surface-warm px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
            <div className="mx-auto max-w-2xl space-y-5">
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
      </main>

      <footer className="bg-primary text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-10 lg:py-14">
          <div className="space-y-5">
            <h2 className="font-display text-5xl font-semibold italic">
              Corporate Orders &amp; Bulk Enquiries
            </h2>
            <p className="max-w-lg text-lg leading-8 text-white/88">
              Elevate your client gifts, events, or team rewards with Venusa
              chocolates.
            </p>
            <p className="text-lg leading-8 text-white/88">
              For bulk purchases please get in touch:
            </p>

            <div className="pt-8">
              <p className="mb-5 text-2xl font-semibold">Policies</p>
              <div className="space-y-4 text-lg text-white/92">
                {policies.map((policy) => (
                  <a className="block transition hover:text-secondary" href="#0" key={policy}>
                    {policy}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-10 lg:items-end">
            <div className="w-full pt-2 lg:pt-12">
              <div className="flex h-14 items-center rounded-full bg-white/88 px-6">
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
                  className="text-tertiary transition hover:text-secondary"
                  type="button"
                >
                  <Icon className="h-6 w-6" name="arrowRight" />
                </button>
              </div>
            </div>

            <div className="flex w-full flex-col gap-8 lg:items-end">
              <p className="text-base text-white/75">© 2026 Venusa</p>
              <div className="flex items-center gap-5 text-2xl text-white/82">
                <a aria-label="Facebook" href="#0">
                  <Icon name="facebook" />
                </a>
                <a aria-label="Instagram" href="#0">
                  <Icon name="instagram" />
                </a>
                <a aria-label="TikTok" href="#0">
                  <Icon name="tiktok" />
                </a>
                <a aria-label="X" href="#0">
                  <Icon name="x" />
                </a>
                <a aria-label="YouTube" href="#0">
                  <Icon name="youtube" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
