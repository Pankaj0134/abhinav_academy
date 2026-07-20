import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Emblem from "./Emblem";

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] bg-navy-gradient flex items-center overflow-hidden pt-24">
      {/* Ambient texture: faint concentric rings, echoing the emblem, very low opacity */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.07]">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full border border-gold" />
        <div className="absolute -bottom-60 -left-40 w-[500px] h-[500px] rounded-full border border-gold" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center relative z-10">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 mb-7"
          >
            <span className="hairline w-12" />
            <span className="eyebrow text-gold">Nohar, Rajasthan · RBSE · Hindi &amp; English Medium</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-paper text-[2.6rem] sm:text-6xl lg:text-[4.2rem] leading-[1.05] mb-6"
          >
            Where Nohar's
            <br />
            students become
            <br />
            <span className="text-gold italic">tomorrow's leaders.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-paper/65 text-base sm:text-lg max-w-md mb-10 leading-relaxed"
          >
            From Pre-Primary to Class 10, Abhinav Academy builds strong
            fundamentals, real character, and a clear path to what comes
            after school — in both Hindi and English medium.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-4"
          >
            <Link
              to="/admissions"
              className="px-7 py-3.5 bg-gold text-navy font-semibold text-sm tracking-wide hover:bg-gold-light transition-colors duration-300"
            >
              Begin Admission
            </Link>
            <Link
              to="/about"
              className="px-7 py-3.5 border border-paper/30 text-paper text-sm tracking-wide hover:border-gold hover:text-gold transition-colors duration-300"
            >
              Explore the School
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:flex justify-center items-center"
        >
          <div className="relative w-[340px] h-[340px] flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-gold/25" />
            <div className="absolute inset-6 rounded-full border border-gold/15" />
            <Emblem className="w-44 h-44 drop-shadow-[0_0_40px_rgba(212,175,55,0.25)]" />
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 hairline" />
    </section>
  );
}
