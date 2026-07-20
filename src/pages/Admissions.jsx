import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import AdmissionForm from "../components/AdmissionForm";
import { ADMISSION_STEPS } from "../data/content";

export default function Admissions() {
  return (
    <>
      <PageHeader
        eyebrow="Admissions"
        title="Start your child's application."
        description="Admissions are open across Pre-Primary through Class 10, in both Hindi and English medium. The process is four steps, outlined below."
      />

      <section className="bg-paper py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[0.9fr_1.1fr] gap-16">
          <div>
            <Reveal>
              <p className="eyebrow text-navy/50 mb-8">How It Works</p>
            </Reveal>
            <div className="space-y-8">
              {ADMISSION_STEPS.map((s, i) => (
                <Reveal key={s.step} delay={i * 0.08}>
                  <div className="flex gap-5">
                    <span className="font-display text-gold text-2xl flex-shrink-0">{s.step}</span>
                    <div>
                      <h3 className="font-display text-navy text-lg mb-1">{s.title}</h3>
                      <p className="text-slate-soft text-sm leading-relaxed">{s.description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.15}>
            <AdmissionForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
