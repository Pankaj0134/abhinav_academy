import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import { GALLERY } from "../data/extras";

export default function Gallery() {
  return (
    <>
      <PageHeader
        eyebrow="School Gallery"
        title="Moments from campus life."
        description="Placeholder tiles for now — real photographs from school events will replace these shortly."
      />

      <section className="bg-paper py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {GALLERY.map((g, i) => (
              <Reveal key={g.id} delay={i * 0.05}>
                <figure className="border border-navy/10 bg-white overflow-hidden group">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={g.image}
                      alt={g.caption}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-slate-soft text-xs">
                    {g.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
