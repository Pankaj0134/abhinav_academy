import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import { FACULTY } from "../data/extras";

export default function Facilities() {
  return (
    <>
      <PageHeader
        eyebrow="Our Faculty"
        title="Teachers who know every student by name."
        description="A qualified, experienced faculty across every subject — the foundation of everything else this school does. Photos and final list to be updated."
      />

      <section className="bg-paper py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FACULTY.map((t, i) => (
              <Reveal key={t.id} delay={i * 0.05}>
                <div className="border border-navy/10 bg-white p-6 text-center h-full flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full overflow-hidden mb-4 border border-gold/30">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="font-display text-navy text-base mb-1">{t.name}</h3>
                  <p className="eyebrow text-gold-dim text-[0.65rem] mb-2">{t.subject}</p>
                  <p className="text-slate-soft text-xs leading-relaxed">{t.qualification}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
