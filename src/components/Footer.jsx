import { Link } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";
import Emblem from "./Emblem";
import { SCHOOL, NAV_LINKS } from "../data/content";

export default function Footer() {
  return (
    <footer className="bg-navy text-paper">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <Emblem className="w-9 h-9" />
              <span className="font-display text-xl">
                Abhinav <span className="text-gold">Academy</span>
              </span>
            </div>
            <p className="text-paper/60 text-sm leading-relaxed max-w-sm">
              {SCHOOL.address.line1}, {SCHOOL.address.line2}<br />
              {SCHOOL.address.line3}
            </p>
          </div>

          <div>
            <p className="eyebrow text-gold mb-4">Navigate</p>
            <ul className="space-y-3 text-sm text-paper/70">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-gold transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-gold mb-4">Reach Us</p>
            <ul className="space-y-3 text-sm text-paper/70">
              <li>
                <a href={`tel:${SCHOOL.phone}`} className="hover:text-gold transition-colors">
                  {SCHOOL.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SCHOOL.email}`} className="hover:text-gold transition-colors break-all">
                  {SCHOOL.email}
                </a>
              </li>
              <li className="flex gap-4 pt-2 text-base">
                <a href="#" aria-label="Instagram" className="hover:text-gold transition-colors"><FaInstagram /></a>
                <a href="#" aria-label="Facebook" className="hover:text-gold transition-colors"><FaFacebookF /></a>
                <a href="#" aria-label="YouTube" className="hover:text-gold transition-colors"><FaYoutube /></a>
              </li>
            </ul>
          </div>
        </div>

        <div className="hairline mb-6" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-paper/40">
          <p>© {new Date().getFullYear()} Abhinav Academy, Nohar. All rights reserved.</p>
          <p>Built with care for the next generation.</p>
        </div>
      </div>
    </footer>
  );
}
