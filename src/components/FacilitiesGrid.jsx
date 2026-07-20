import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { FACILITIES } from "../data/content";

export default function FacilitiesGrid() {
  return (
    <section className="bg-navy py-24 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="flex items-center gap-3 mb-4">
            <span className="hairline w-12" />
            <span className="eyebrow text-gold">On Campus</span>
          </div>
          <h2 className="font-display text-paper text-3xl sm:text-4xl lg:text-5xl max-w-xl mb-16">
            Everything a student needs, in one place.
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FACILITIES.map((f, i) => (
            <Reveal key={f.name} delay={i * 0.05}>
              <motion.div
                whileHover={{ borderColor: "rgba(212,175,55,0.6)" }}
                className="border border-paper/15 p-6 h-full flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 rounded-full overflow-hidden border border-gold/30 mb-4">
                  <img
                    src={f.image}
                    alt={f.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-display text-paper text-base mb-1.5">{f.name}</h3>
                <p className="text-paper/45 text-xs">{f.note}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
