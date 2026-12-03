import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import logo from "../../../assets/img/logo.png";

const navLinks = [
  { label: "Home", href: "/", end: true },
  { label: "About", href: "/about" },
  { label: "Programmes", href: "/educational-services" },
  { label: "Admissions", href: "/admissions" },
  { label: "Yearbook", href: "/yearbook" },
  { label: "News", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const linkClass = ({ isActive }) =>
  `rounded-full px-3 py-2 text-[13px] font-semibold transition-colors ${
    isActive ? "text-[#702b70] bg-[#f7eef8]" : "text-slate-600 hover:text-[#702b70]"
  }`;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-[0_8px_24px_rgba(47,25,61,0.07)]">
      <div className="hidden bg-[#702b70] text-white sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-[11px] font-medium tracking-wide md:px-10">
          <p>IKORODU, LAGOS <span className="mx-2 text-white/40">|</span> ABUJA, FCT</p>
          <a className="text-white/85 transition hover:text-white" href="mailto:school.royalgem@gmail.com">
            school.royalgem@gmail.com
          </a>
        </div>
      </div>

      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 md:px-10">
        <Link to="/" onClick={closeMenu} className="flex shrink-0 items-center gap-3" aria-label="Royal Gem Schools home">
          <img src={logo} alt="" className="h-12 w-12 object-contain" />
          <span className="flex flex-col leading-tight">
            <span className="font-jost text-lg font-bold tracking-tight text-[#702b70] sm:text-xl">Royal Gem</span>
            <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500">Mathematical Schools</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map(({ label, href, end }) => (
            <NavLink key={href} to={href} end={end} className={linkClass}>
              {label}
            </NavLink>
          ))}
          <NavLink to="/portal" className={linkClass}>Portal</NavLink>
        </nav>

        <Link
          to="/admissions#apply"
          className="hidden items-center gap-2 rounded-full bg-[#f056f0] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#702b70] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#525fe1] lg:inline-flex"
        >
          Apply now <FiArrowUpRight aria-hidden="true" />
        </Link>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-[#702b70] transition hover:bg-[#f7eef8] lg:hidden"
        >
          {menuOpen ? <FiX size={21} /> : <FiMenu size={21} />}
        </button>
      </div>

      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`grid overflow-hidden border-t border-slate-100 bg-white transition-[grid-template-rows] duration-300 lg:hidden ${
          menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <nav aria-label="Mobile navigation" className="min-h-0">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 pb-5 pt-3 sm:px-6">
            {[...navLinks, { label: "Portal", href: "/portal" }].map(({ label, href, end }) => (
              <NavLink key={href} to={href} end={end} onClick={closeMenu} className={linkClass}>
                {label}
              </NavLink>
            ))}
            <Link
              to="/admissions#apply"
              onClick={closeMenu}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#f056f0] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#702b70]"
            >
              Apply now <FiArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
