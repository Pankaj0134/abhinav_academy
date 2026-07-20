import { motion } from "framer-motion";
import { LuBookOpen, LuUsers, LuMonitor, LuCompass, LuTrophy, LuShieldCheck } from "react-icons/lu";
import Reveal from "./Reveal";
import { WHY_CHOOSE } from "../data/content";

const ICONS = {
  book: LuBookOpen,
  users: LuUsers,
  monitor: LuMonitor,
  compass: LuCompass,
  trophy: LuTrophy,
  shield: LuShieldCheck,
};

export default function WhyChoose() {
  return (
    <section className="bg-paper py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="flex items-center gap-3 mb-4">
            <span className="hairline-solid w-12" />
            <span className="eyebrow text-navy/60">Why Abhinav Academy</span>
          </div>
          <h2 className="font-display text-navy text-3xl sm:text-4xl lg:text-5xl max-w-xl mb-12">
            Built on fundamentals that hold up.
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-5">
          {WHY_CHOOSE.map((item, i) => {
            const Icon = ICONS[item.icon];
            return (
              <Reveal key={item.title} delay={i * 0.05}>
                <motion.div
                  whileHover={{ y: -6, borderColor: "rgba(212,175,55,0.6)" }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-white border border-navy/10 p-5 sm:p-6 h-full flex flex-col items-center text-center gap-3"
                >
                  <div className="w-11 h-11 rounded-full bg-navy flex items-center justify-center shrink-0">
                    {Icon && <Icon className="text-gold" size={20} />}
                  </div>
                  <h3 className="font-display text-navy text-sm sm:text-base leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-slate-soft text-xs leading-snug">{item.tagline}</p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
