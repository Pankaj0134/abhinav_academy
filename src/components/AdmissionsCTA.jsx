import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import Emblem from "./Emblem";

export default function AdmissionsCTA() {
  return (
    <section className="bg-paper py-24 sm:py-28 border-t border-navy/10">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <Reveal>
          <Emblem className="w-12 h-12 mx-auto mb-8" tone="navy" />
          <h2 className="font-display text-navy text-3xl sm:text-4xl lg:text-5xl mb-5">
            Admissions for the new session are open.
          </h2>
          <p className="text-slate-soft text-base sm:text-lg max-w-lg mx-auto mb-10 leading-relaxed">
            Seats are limited at every stage, from Pre-Primary through Class 10.
            Start your child's application today.
          </p>
          <Link
            to="/admissions"
            className="inline-block px-9 py-4 bg-navy text-paper font-semibold text-sm tracking-wide hover:bg-navy-light transition-colors duration-300"
          >
            Start Application
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
