import { motion } from "framer-motion";
import { TOPPERS, FACULTY } from "../data/extras";
import { STAGES } from "../data/content";

const topScore = TOPPERS.reduce((max, t) => {
  const val = parseFloat(t.score);
  return val > max ? val : max;
}, 0);

const STATS = [
  { value: `${topScore}%`, label: "Highest Score, RBSE 2026" },
  { value: `${TOPPERS.length}`, label: "Board Toppers This Year" },
  { value: `${FACULTY.length}+`, label: "Expert Faculty" },
  { value: `${STAGES.length}`, label: "Stages, Nursery to Class 10" },
];

export default function StatsBar() {
  return (
    <section className="bg-navy border-t border-b border-gold/15 py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-center lg:text-left lg:border-l lg:first:border-l-0 lg:border-paper/10 lg:pl-8 lg:first:pl-0"
            >
              <p className="font-display text-gold text-3xl sm:text-4xl mb-1">{stat.value}</p>
              <p className="text-paper/50 text-xs sm:text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
