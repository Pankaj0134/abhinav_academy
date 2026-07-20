import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { DIRECTOR } from "../data/extras";

export default function DirectorMessage() {
  return (
    <section className="bg-navy py-20 sm:py-24 overflow-hidden relative">
      {/* ambient floating accents */}
      <motion.div
        aria-hidden="true"
        className="absolute -top-10 -left-10 w-56 h-56 rounded-full bg-gold/10 blur-3xl"
        animate={{ x: [0, 20, 0], y: [0, 15, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-gold/5 blur-3xl"
        animate={{ x: [0, -25, 0], y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-20 items-center">
          {/* Photo side */}
          <motion.div
            initial={{ opacity: 0, x: -40, rotate: -2 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto max-w-sm w-full"
          >
            {/* animated gold frame */}
            <motion.div
              aria-hidden="true"
              className="absolute -inset-3 border border-gold/40"
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.div
              className="aspect-[4/5] overflow-hidden"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <img
                src={DIRECTOR.image}
                alt={DIRECTOR.name}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* animated corner accents */}
            <motion.span
              aria-hidden="true"
              className="absolute -top-4 -right-4 w-10 h-10 border-t-2 border-r-2 border-gold"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
            />
            <motion.span
              aria-hidden="true"
              className="absolute -bottom-4 -left-4 w-10 h-10 border-b-2 border-l-2 border-gold"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.7 }}
            />
          </motion.div>

          {/* Text side */}
          <div>
            <Reveal>
              <div className="flex items-center gap-3 mb-4">
                <span className="hairline-solid w-12" />
                <span className="eyebrow text-gold-dim">A Message From Our Director</span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <motion.span
                aria-hidden="true"
                className="font-display text-gold/30 text-6xl sm:text-7xl leading-none block mb-2 select-none"
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                "
              </motion.span>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="font-display text-paper text-xl sm:text-2xl lg:text-[1.75rem] leading-relaxed mb-8 max-w-xl">
                {DIRECTOR.message}
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="flex items-center gap-4">
                <motion.span
                  className="hairline-solid w-10 bg-gold block h-px"
                  initial={{ width: 0 }}
                  whileInView={{ width: 40 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                />
                <div>
                  <p className="font-display text-paper text-lg">{DIRECTOR.name}</p>
                  <p className="text-paper/50 text-xs eyebrow">{DIRECTOR.title}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}