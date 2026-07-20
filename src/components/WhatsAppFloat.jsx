import { FaWhatsapp } from "react-icons/fa";
import { SCHOOL } from "../data/content";

export default function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/${SCHOOL.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center text-2xl shadow-lg hover:scale-105 transition-transform duration-300"
    >
      <FaWhatsapp />
    </a>
  );
}
