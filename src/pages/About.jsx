import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import Emblem from "../components/Emblem";

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About Abhinav Academy"
        title="A school built for Nohar, by people who know it well."
        description="We exist to give local families an education that's academically serious and genuinely caring — without asking them to leave home to find it."
      />

      <section className="bg-paper py-20 sm:py-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 grid md:grid-cols-2 gap-16">
          <Reveal>
            <p className="eyebrow text-navy/50 mb-4">Our Mission</p>
            <h2 className="font-display text-navy text-2xl sm:text-3xl mb-4">
              Strong fundamentals, for every student.
            </h2>
            <p className="text-slate-soft leading-relaxed">
              We focus on getting the basics right — reading, reasoning, and
              discipline — before layering on ambition. Every student
              progresses through Pre-Primary to Class 10, taught in both
              Hindi and English medium under the RBSE curriculum, with
              consistent attention from teachers who know their name, not
              just their roll number.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow text-navy/50 mb-4">Our Vision</p>
            <h2 className="font-display text-navy text-2xl sm:text-3xl mb-4">
              Nohar's students, competing anywhere.
            </h2>
            <p className="text-slate-soft leading-relaxed">
              We want a child who studies at Abhinav Academy to be as
              well-prepared for board exams, entrance tests, and life beyond
              school as a student from any city — without losing the
              community and values that make Nohar home.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-navy py-20 sm:py-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="flex items-center gap-3 mb-10 justify-center">
              <Emblem className="w-10 h-10" />
            </div>
            <h2 className="font-display text-paper text-2xl sm:text-3xl text-center mb-12">
              What we hold ourselves to
            </h2>
          </Reveal>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              { title: "Discipline", body: "Consistent routines and clear expectations, applied fairly to every student." },
              { title: "Curiosity", body: "Questions are welcomed, not just answers — in every subject, every grade." },
              { title: "Character", body: "Academic results matter, but so does how a student treats others." },
            ].map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="text-center">
                  <div className="hairline w-10 mx-auto mb-5" />
                  <h3 className="font-display text-gold text-xl mb-3">{v.title}</h3>
                  <p className="text-paper/60 text-sm leading-relaxed">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
