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
            {index !== 0 ? "\u2022 " : ""}
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default Marquee;
