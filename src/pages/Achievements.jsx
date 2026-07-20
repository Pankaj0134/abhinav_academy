import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import { TOPPERS } from "../data/extras";

export default function Achievements() {
  return (
    <>
      <PageHeader
        eyebrow="Achievements"
        title="Results our students have earned."
        description="Board exam toppers from recent sessions. Final names and scores to be confirmed once results are officially declared."
      />

      <section className="bg-paper py-20 sm:py-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="grid sm:grid-cols-2 gap-6">
            {TOPPERS.map((t, i) => (
              <Reveal key={t.id} delay={i * 0.05}>
                <div className="border border-navy/10 bg-white p-7 flex items-center justify-between gap-5 h-full">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full overflow-hidden border border-gold/30 shrink-0">
                      <img
                        src={t.image}
                        alt={t.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-display text-navy text-xl mb-1">{t.name}</h3>
                      <p className="text-slate-soft text-sm mb-1">{t.className} · {t.board}</p>
                      <p className="eyebrow text-gold-dim text-[0.65rem]">{t.year}</p>
                    </div>
                  </div>
                  <div className="font-display text-navy text-3xl shrink-0">{t.score}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
