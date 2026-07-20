import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiCheck } from "react-icons/hi";

const CLASSES = [
  "Nursery", "LKG", "UKG",
  "Class 1", "Class 2", "Class 3", "Class 4", "Class 5",
  "Class 6", "Class 7", "Class 8", "Class 9", "Class 10",
];

const MEDIUMS = ["Hindi Medium", "English Medium"];

export default function AdmissionForm() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    studentName: "",
    parentName: "",
    className: "",
    medium: "",
    mobile: "",
    email: "",
    message: "",
  });

  const update = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validateStep1 = () => {
    const e = {};
    if (!form.studentName.trim()) e.studentName = "Enter the student's full name.";
    if (!form.parentName.trim()) e.parentName = "Enter a parent or guardian's name.";
    if (!form.className) e.className = "Select a class.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = () => {
    const e = {};
    const mobileDigits = form.mobile.replace(/\D/g, "");
    if (mobileDigits.length !== 10) e.mobile = "Enter a valid 10-digit mobile number.";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email address.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (step === 1 && !validateStep1()) return;
    setStep((s) => Math.min(s + 1, 2));
  };
  const back = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validateStep2()) return;
    // No backend wired yet — this captures the data shape for whenever
    // the school connects a form endpoint or email service.
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="bg-white border border-navy/10 p-10 sm:p-14 text-center"
      >
        <div className="w-14 h-14 rounded-full bg-gold/15 border border-gold flex items-center justify-center mx-auto mb-6">
          <HiCheck className="text-gold text-2xl" />
        </div>
        <h3 className="font-display text-navy text-2xl sm:text-3xl mb-3">
          Enquiry received.
        </h3>
        <p className="text-slate-soft max-w-md mx-auto leading-relaxed">
          Thank you, {form.parentName.split(" ")[0] || "there"}. This is a
          demo form — no submissions are sent yet. Once a form endpoint or
          email service is connected, this confirmation will reflect a real
          callback commitment for {form.studentName.split(" ")[0] || "your child"}'s
          application.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="bg-white border border-navy/10 p-7 sm:p-10">
      {/* Progress */}
      <div className="flex items-center gap-3 mb-9">
        {[1, 2].map((n) => (
          <div key={n} className="flex items-center gap-3 flex-1">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0 border ${
                step >= n ? "bg-navy text-paper border-navy" : "border-navy/20 text-navy/40"
              }`}
            >
              {n}
            </div>
            <span className={`eyebrow ${step >= n ? "text-navy" : "text-navy/30"}`}>
              {n === 1 ? "Student Details" : "Contact Info"}
            </span>
            {n === 1 && <div className="flex-1 hairline-solid" />}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-5"
            >
              <Field label="Student's Full Name" error={errors.studentName}>
                <input
                  type="text"
                  value={form.studentName}
                  onChange={(e) => update("studentName", e.target.value)}
                  className="form-input"
                  placeholder="e.g. Riya Sharma"
                />
              </Field>
              <Field label="Parent / Guardian Name" error={errors.parentName}>
                <input
                  type="text"
                  value={form.parentName}
                  onChange={(e) => update("parentName", e.target.value)}
                  className="form-input"
                  placeholder="e.g. Suresh Sharma"
                />
              </Field>
              <Field label="Class Applying For" error={errors.className}>
                <select
                  value={form.className}
                  onChange={(e) => update("className", e.target.value)}
                  className="form-input"
                >
                  <option value="">Select a class</option>
                  {CLASSES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </Field>
              <Field label="Preferred Medium">
                <select
                  value={form.medium}
                  onChange={(e) => update("medium", e.target.value)}
                  className="form-input"
                >
                  <option value="">Select a medium</option>
                  {MEDIUMS.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </Field>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-5"
            >
              <Field label="Mobile Number" error={errors.mobile}>
                <input
                  type="tel"
                  value={form.mobile}
                  onChange={(e) => update("mobile", e.target.value)}
                  className="form-input"
                  placeholder="10-digit mobile number"
                />
              </Field>
              <Field label="Email (optional)" error={errors.email}>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  className="form-input"
                  placeholder="you@example.com"
                />
              </Field>
              <Field label="Message (optional)">
                <textarea
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  className="form-input min-h-[100px] resize-none"
                  placeholder="Anything you'd like us to know"
                />
              </Field>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center justify-between mt-9 pt-6 border-t border-navy/10">
          {step === 2 ? (
            <button
              type="button"
              onClick={back}
              className="eyebrow text-navy/60 hover:text-navy transition-colors"
            >
              ← Back
            </button>
          ) : (
            <span />
          )}

          {step === 1 ? (
            <button
              type="button"
              onClick={next}
              className="px-7 py-3 bg-navy text-paper text-sm font-semibold tracking-wide hover:bg-navy-light transition-colors"
            >
              Continue
            </button>
          ) : (
            <button
              type="submit"
              className="px-7 py-3 bg-gold text-navy text-sm font-semibold tracking-wide hover:bg-gold-light transition-colors"
            >
              Submit Enquiry
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-navy/80 mb-1.5">{label}</span>
      {children}
      {error && <span className="block text-xs text-red-600 mt-1.5">{error}</span>}
    </label>
  );
}
