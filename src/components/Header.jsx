import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import Emblem from "./Emblem";
import { NAV_LINKS, SCHOOL } from "../data/content";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-navy/80 backdrop-blur-md shadow-[0_4px_30px_-10px_rgba(4,30,66,0.5)] border-b border-gold/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[76px] flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group" onClick={() => setOpen(false)}>
          <Emblem className="w-9 h-9 transition-transform duration-500 group-hover:rotate-[8deg]" />
          <span className="font-display text-paper text-lg sm:text-xl tracking-wide leading-none">
            Abhinav <span className="text-gold">Academy</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-9">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `eyebrow text-paper/80 hover:text-gold transition-colors duration-300 relative ${
                  isActive ? "text-gold" : ""
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-5">
          <a
            href={`tel:${SCHOOL.phone}`}
            className="eyebrow text-paper/70 hover:text-gold transition-colors"
          >
            {SCHOOL.phone}
          </a>
          <Link
            to="/admissions"
            className="eyebrow px-5 py-2.5 border border-gold text-gold hover:bg-gold hover:text-navy transition-all duration-300"
          >
            Apply Now
          </Link>
        </div>

        <button
          className="lg:hidden text-paper text-2xl"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <HiX /> : <HiMenu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-navy/95 backdrop-blur-md border-t border-gold/20 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="eyebrow text-paper/85 hover:text-gold"
                >
                  {link.label}
                </NavLink>
              ))}
              <a href={`tel:${SCHOOL.phone}`} className="eyebrow text-paper/70">
                {SCHOOL.phone}
              </a>
              <Link
                to="/admissions"
                onClick={() => setOpen(false)}
                className="eyebrow text-center px-5 py-3 border border-gold text-gold"
              >
                Apply Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
