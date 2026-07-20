import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import { GALLERY } from "../data/extras";

export default function HomeGalleryPreview() {
  const photos = GALLERY.slice(0, 6);

  return (
    <section className="bg-paper py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="flex items-end justify-between gap-4 mb-8 flex-wrap">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="hairline-solid w-12" />
                <span className="eyebrow text-navy/60">Life at Abhinav Academy</span>
              </div>
              <h2 className="font-display text-navy text-3xl sm:text-4xl">
                A glimpse inside campus.
              </h2>
            </div>
            <Link
              to="/gallery"
              className="text-navy text-sm font-semibold border-b border-gold pb-0.5 hover:text-gold transition-colors duration-300 shrink-0"
            >
              View Full Gallery →
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          {photos.map((g, i) => (
            <motion.div
              key={g.id}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.03 }}
              className={`overflow-hidden ${i === 0 ? "col-span-2 row-span-2" : ""}`}
            >
              <img
                src={g.image}
                alt={g.caption}
                className="w-full h-full object-cover aspect-square"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
