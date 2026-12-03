import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhone,
  FaWhatsapp,
  FaEnvelope,
  FaYoutube,
} from "react-icons/fa";
import { FiArrowUp, FiArrowUpRight } from "react-icons/fi";
import logo from "../../../assets/img/logo.png";

const aboutLinks = [
  { label: "Our story", href: "/about" },
  { label: "Early Years and Primary", href: "/educational-services" },
  { label: "Secondary School", href: "/educational-services" },
  { label: "Teacher development", href: "/educational-services" },
];

const socialLinks = [
  { icon: <FaYoutube />, label: "YouTube", href: "https://youtube.com/@royalgemschoolseducationalserv?si=R48f2L6yQ4xFBXvJ" },
  { icon: <FaFacebookF />, label: "Facebook", href: "https://www.facebook.com/royalgemschools" },
  { icon: <FaInstagram />, label: "Instagram", href: "http://www.instagram.com/royalgemschools" },
];

const contactLinks = [
  {
    icon: <FaMapMarkerAlt />,
    label: "Ikorodu: 15, Royal Gem Avenue, Ayonnusi Estate, off Sagamu Road, Lagos State",
  },
  {
    icon: <FaMapMarkerAlt />,
    label: "Abuja: 6, Main Street, Suncity Estate, around Galadimawa, Abuja",
  },
  { icon: <FaPhone />, label: "+234 906 565 0959", href: "tel:+2349065650959" },
  { icon: <FaPhone />, label: "+234 703 719 9498", href: "tel:+2347037199498" },
  { icon: <FaEnvelope />, label: "school.royalgem@gmail.com", href: "mailto:school.royalgem@gmail.com" },
];

export default function Footer() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScroll(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <footer className="relative overflow-hidden bg-[#24152d] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full border border-white/10" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 md:grid-cols-2 md:py-16 lg:grid-cols-[1.25fr_0.85fr_1.2fr_0.9fr] lg:gap-10">
        <div>
          <Link to="/" className="inline-flex items-center gap-3">
            <img src={logo} alt="" className="h-12 w-12 rounded-xl bg-white p-1 object-contain" />
            <span className="font-jost text-2xl font-bold tracking-tight">Royal Gem</span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">
            Nurturing future leaders through quality education, strong moral values, and innovative learning experiences.
          </p>
          <div className="mt-6 flex items-center gap-2.5">
            {socialLinks.map(({ icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/75 transition hover:border-[#f056f0] hover:bg-[#f056f0] hover:text-white"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-jost text-lg font-bold">Explore Royal Gem</h2>
          <ul className="mt-5 space-y-3">
            {aboutLinks.map(({ label, href }) => (
              <li key={label}>
                <Link to={href} className="text-sm text-white/65 transition hover:text-white">{label}</Link>
              </li>
            ))}
            <li><Link to="/yearbook" className="text-sm text-white/65 transition hover:text-white">Student yearbook</Link></li>
            <li><Link to="/blog" className="text-sm text-white/65 transition hover:text-white">News and events</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="font-jost text-lg font-bold">Visit or get in touch</h2>
          <ul className="mt-5 space-y-4">
            {contactLinks.map(({ icon, label, href }) => (
              <li key={label} className="flex items-start gap-3 text-sm leading-6 text-white/65">
                <span className="mt-1 shrink-0 text-[#f056f0]">{icon}</span>
                {href ? <a href={href} className="transition hover:text-white">{label}</a> : <span>{label}</span>}
              </li>
            ))}
            <li className="flex items-start gap-3 text-sm text-white/65">
              <FaWhatsapp className="mt-1 shrink-0 text-[#f056f0]" />
              <a href="https://wa.me/2347037199498" target="_blank" rel="noreferrer" className="transition hover:text-white">
                Chat with us on WhatsApp
              </a>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#f7a5f2]">Your next chapter</p>
          <h2 className="mt-3 font-jost text-xl font-bold leading-snug">Give your child a place to learn, grow and flourish.</h2>
          <p className="mt-3 text-sm leading-6 text-white/60">Our admissions team can help you find the right programme and campus.</p>
          <Link to="/admissions#apply" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#f056f0] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white hover:text-[#702b70]">
            Explore admissions <FiArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-5 text-center text-xs text-white/50 sm:px-8 md:flex-row md:text-left">
          <p>© {new Date().getFullYear()} Royal Gem Schools. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="transition hover:text-white">Privacy</Link>
            <Link to="/safeguarding" className="transition hover:text-white">Safeguarding</Link>
          </div>
          <p>Built by <a href="https://wa.me/2348067215570" className="font-semibold text-white/70 hover:text-white">Vincent Web and App Development</a></p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
        className={`fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#f056f0] text-white shadow-lg transition-all duration-300 hover:bg-[#702b70] ${
          showScroll ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <FiArrowUp />
      </button>
    </footer>
  );
}
