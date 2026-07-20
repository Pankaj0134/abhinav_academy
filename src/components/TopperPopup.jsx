import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { TOPPERS } from "../data/extras";

const SESSION_KEY = "abhinav_topper_popup_shown";

export default function TopperPopup() {
  const [open, setOpen] = useState(false);
  const topper = TOPPERS[0];

  useEffect(() => {
    const alreadyShown = sessionStorage.getItem(SESSION_KEY);
    if (!alreadyShown && topper) {
      setOpen(true);
      sessionStorage.setItem(SESSION_KEY, "1");
    }
  }, []);

  if (!topper) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] bg-navy/70 backdrop-blur-sm flex items-center justify-center px-5"
          role="dialog"
          aria-modal="true"
          aria-label="Topper result announcement"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative bg-paper border border-gold/40 max-w-md w-full p-8 sm:p-9 text-center"
          >
            <button
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute top-4 right-4 text-navy/40 hover:text-navy transition-colors text-xl leading-none"
            >
              ×
            </button>

            <div className="flex items-center gap-3 justify-center mb-5">
              <span className="hairline-solid w-8" />
              <span className="eyebrow text-gold-dim">Result Announced</span>
              <span className="hairline-solid w-8" />
            </div>

            <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gold/50 mx-auto mb-5">
              <img
                src={topper.image}
                alt={topper.name}
                className="w-full h-full object-cover"
              />
            </div>

            <h2 className="font-display text-navy text-2xl sm:text-3xl mb-3">
              School Topper
            </h2>
            <p className="font-display text-navy text-xl mb-1">{topper.name}</p>
            <p className="text-slate-soft text-sm mb-5">
              {topper.className} · {topper.board}
            </p>
            <p className="font-display text-gold-dim text-4xl mb-7">{topper.score}</p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/achievements"
                onClick={() => setOpen(false)}
                className="eyebrow px-5 py-2.5 bg-navy text-paper hover:bg-navy-light transition-colors"
              >
                See All Results
              </Link>
              <button
                onClick={() => setOpen(false)}
                className="eyebrow px-5 py-2.5 border border-navy/20 text-navy/70 hover:border-navy/40 transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
