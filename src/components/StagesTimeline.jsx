import Reveal from "./Reveal";
import { STAFF } from "../data/extras";

export default function StagesTimeline() {
  return (
    <section className="bg-navy py-20 sm:py-24 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
        <div className="absolute top-1/2 left-0 right-0 h-px bg-gold" />
      </div>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <Reveal>
          <div className="flex items-center gap-3 mb-4">
            <span className="hairline w-12" />
            <span className="eyebrow text-gold">Our Team</span>
          </div>
          <h2 className="font-display text-paper text-3xl sm:text-4xl lg:text-5xl max-w-2xl mb-12">
            The people who keep this school running.
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-paper/10">
          {STAFF.map((person, i) => (
            <Reveal key={person.id} delay={i * 0.07} className="bg-navy">
              <div className="bg-navy p-7 h-full flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full overflow-hidden border border-gold/30 mb-4">
                  <img
                    src={person.image}
                    alt={person.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-display text-paper text-lg mb-1">{person.name}</h3>
                <p className="eyebrow text-paper/40">{person.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}