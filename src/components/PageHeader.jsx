import { motion } from "framer-motion";

export default function PageHeader({ eyebrow, title, description }) {
  return (
    <section className="bg-navy-gradient pt-40 pb-20 sm:pt-44 sm:pb-24 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none">
        <div className="absolute -top-32 -right-32 w-[400px] h-[400px] rounded-full border border-gold" />
      </div>
      <div className="max-w-5xl mx-auto px-5 sm:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="hairline w-12" />
            <span className="eyebrow text-gold">{eyebrow}</span>
          </div>
          <h1 className="font-display text-paper text-4xl sm:text-5xl lg:text-6xl mb-5 max-w-2xl">
            {title}
          </h1>
          {description && (
            <p className="text-paper/65 text-base sm:text-lg max-w-xl leading-relaxed">
              {description}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
