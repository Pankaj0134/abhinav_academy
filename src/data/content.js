// Central content store. Anything marked TODO is a placeholder the school
// must replace with verified information before launch — see build notes.

export const SCHOOL = {
  name: "Abhinav Academy",
  tagline: "Nohar's school for the next generation of doers",
  address: {
    line1: "Ward No. 21, New Anajmandi",
    line2: "Saini Marg, Nohar",
    line3: "Rajasthan 335523, India",
  },
  phone: "+91 99824 01010", // TODO: replace with real number
  email: "info@abhinavacademy.edu.in", // TODO: confirm real email
  whatsapp: "919982401010", // TODO: replace, digits only with country code
  mapsQuery: "Abhinav Academy, Ward 21, New Anajmandi, Saini Marg, Nohar, Rajasthan 335523",
  officeHours: "Mon–Sat, timings to be confirmed", // TODO: replace with real office hours
  medium: "Hindi & English Medium",
  classesOffered: "Nursery to Class 10",
};

export const NAV_LINKS = [
  { label: "About", to: "/about" },
  { label: "Academics", to: "/#academics" },
  { label: "Facilities", to: "/facilities" },
  { label: "Gallery", to: "/gallery" },
  { label: "Achievements", to: "/achievements" },
  { label: "Admissions", to: "/admissions" },
  { label: "Contact", to: "/contact" },
];

export const STAGES = [
  {
    id: "pre-primary",
    name: "Pre-Primary",
    range: "Nursery – UKG",
    description: "Play-led learning, curiosity first.",
  },
  {
    id: "primary",
    name: "Primary",
    range: "Class 1 – 5",
    description: "Strong basics in language & maths.",
  },
  {
    id: "middle",
    name: "Middle School",
    range: "Class 6 – 8",
    description: "Wider subjects, growing independence.",
  },
  {
    id: "high",
    name: "High School",
    range: "Class 9 – 10",
    description: "Focused RBSE board preparation.",
  },
];


export const FACILITIES = [
  { name: "Hostel", note: "Best hostel ", image: "/images/hostel.png" },
  { name: "Library", note: "Curated reading for every age group", image: "/images/library.png" },
  { name: "Sports Ground", note: "Athletics & team sports", image: "/images/football.png" },
  { name: "Smart Classrooms", note: "Digital-first teaching", image: "/images/course.png" },
  { name: "Transport", note: "Routes across Nohar", image: "/images/bus.png" },
  { name: "Security", note: "CCTV-monitored campus", image: "/images/cctv-camera.png" },
];

export const WHY_CHOOSE = [
  { title: "Academic Rigour", tagline: "RBSE-aligned curriculum", icon: "book" },
  { title: "Experienced Faculty", tagline: "Teachers who track every student", icon: "users" },
  { title: "Smart Classrooms", tagline: "Digital tools, strong basics", icon: "monitor" },
  { title: "Career Guidance", tagline: "Counselling from Class 9", icon: "compass" },
  { title: "Sports & Activities", tagline: "Athletics, clubs, events", icon: "trophy" },
  { title: "Safe Campus", tagline: "CCTV-monitored premises", icon: "shield" },
];

export const ADMISSION_STEPS = [
  { step: "01", title: "Enquire", description: "Submit the admissions form with your child's details." },
  { step: "02", title: "Document Review", description: "Our team verifies prior academic records and eligibility." },
  { step: "03", title: "Meet the School", description: "A campus visit and conversation with academic staff." },
  { step: "04", title: "Confirmation", description: "Seat confirmation and fee payment to complete enrolment." },
];
