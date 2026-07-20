import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import { HiPhone, HiMail, HiLocationMarker, HiClock } from "react-icons/hi";
import { FaWhatsapp } from "react-icons/fa";
import { SCHOOL } from "../data/content";

export default function Contact() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(SCHOOL.mapsQuery)}&output=embed`;

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="We're easy to reach."
        description="Call, message, or visit the campus — we're happy to answer any questions."
      />

      <section className="bg-paper py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[0.85fr_1.15fr] gap-12">
          <Reveal>
            <div className="space-y-7">
              <ContactRow icon={<HiLocationMarker />} label="Address">
                {SCHOOL.address.line1}<br />
                {SCHOOL.address.line2}<br />
                {SCHOOL.address.line3}
              </ContactRow>
              <ContactRow icon={<HiPhone />} label="Phone">
                <a href={`tel:${SCHOOL.phone}`} className="hover:text-gold-dim transition-colors">
                  {SCHOOL.phone}
                </a>
              </ContactRow>
              <ContactRow icon={<HiMail />} label="Email">
                <a href={`mailto:${SCHOOL.email}`} className="hover:text-gold-dim transition-colors break-all">
                  {SCHOOL.email}
                </a>
              </ContactRow>
              <ContactRow icon={<HiClock />} label="Office Hours">
                {SCHOOL.officeHours}
              </ContactRow>

              <a
                href={`https://wa.me/${SCHOOL.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#25D366] text-white font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                <FaWhatsapp className="text-lg" />
                Chat on WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="w-full h-[420px] lg:h-full min-h-[420px] border border-navy/10 overflow-hidden">
              <iframe
                title="Abhinav Academy location"
                src={mapSrc}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function ContactRow({ icon, label, children }) {
  return (
    <div className="flex gap-4">
      <div className="w-11 h-11 rounded-full bg-navy/5 border border-navy/10 flex items-center justify-center text-navy flex-shrink-0 text-lg">
        {icon}
      </div>
      <div>
        <p className="eyebrow text-navy/40 mb-1">{label}</p>
        <p className="text-navy/85 text-sm leading-relaxed">{children}</p>
      </div>
    </div>
  );
}
