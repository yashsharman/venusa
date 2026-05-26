import { NavLink } from "react-router-dom";
import { heroTicker, logoImage, navLinks } from "../data/siteData";
import Icon from "./Icon";
import Marquee from "./Marquee";

const linkClassName = ({ isActive }) =>
  `transition hover:text-secondary ${isActive ? "text-secondary" : ""}`;

function Header() {
  return (
    <header className="bg-primary text-white">
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-10 fade-up">
        <div className="hidden items-center justify-between lg:flex">
          <div className="flex items-center gap-8">
            <NavLink className="flex items-center gap-3 interactive-lift" to="/">
              <img
                alt="Venusa logo"
                className="h-8 w-8 rounded-full object-cover"
                src={logoImage}
              />
              <span className="text-2xl font-semibold">Venusa</span>
            </NavLink>
            <nav aria-label="Primary" className="flex items-center gap-8 text-sm">
              {navLinks.map((link) => (
                <NavLink className={linkClassName} key={link.label} to={link.to}>
                  {link.label.toUpperCase()}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-5">
            <button aria-label="Search" className="interactive-lift" type="button">
              <Icon className="h-5 w-5" name="search" />
            </button>
            <button aria-label="Account" className="interactive-lift" type="button">
              <Icon className="h-5 w-5" name="user" />
            </button>
            <button aria-label="Shopping bag" className="interactive-lift" type="button">
              <Icon className="h-5 w-5" name="bag" />
            </button>
          </div>
        </div>

        <div className="space-y-4 lg:hidden">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center">
            <div className="flex items-center gap-4">
              <button aria-label="Menu" className="interactive-lift" type="button">
                <Icon className="h-5 w-5" name="menu" />
              </button>
              <button aria-label="Search" className="interactive-lift" type="button">
                <Icon className="h-5 w-5" name="search" />
              </button>
            </div>
            <NavLink className="flex items-center justify-center gap-2 interactive-lift" to="/">
              <img
                alt="Venusa logo"
                className="h-8 w-8 rounded-full object-cover"
                src={logoImage}
              />
              <span className="text-2xl font-semibold">Venusa</span>
            </NavLink>
            <div className="flex items-center justify-end gap-4">
              <button aria-label="Account" className="interactive-lift" type="button">
                <Icon className="h-5 w-5" name="user" />
              </button>
              <button aria-label="Shopping bag" className="interactive-lift" type="button">
                <Icon className="h-5 w-5" name="bag" />
              </button>
            </div>
          </div>

          <nav
            aria-label="Primary mobile"
            className="flex items-center justify-center gap-5 text-sm"
          >
            {navLinks.map((link) => (
              <NavLink className={linkClassName} key={link.label} to={link.to}>
                {link.label.toUpperCase()}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      <Marquee items={heroTicker} />
    </header>
  );
}

export default Header;
