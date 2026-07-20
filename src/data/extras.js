// Placeholder content for Facilities, Gallery, and Achievements.
// Everything here is fake — names, qualifications, scores, photo colors —
// so it's safe to ship before real data exists.
//
// TO REPLACE WITH REAL DATA LATER:
// 1. Faculty: edit the `name` and `qualification` fields below.
// 2. Gallery: swap `color` for a real `image: "/images/your-photo.jpg"` field
//    (drop real files into /public/images/ first), and the GalleryGrid
//    component will use the image automatically.
// 3. Toppers: edit name / score / class. The first entry in TOPPERS is the
//    one shown in the homepage popup.
export const DIRECTOR = {
  name: "Mr. Yogesh Dherd", // apna real naam yahan daal dena
  title: "Director, Abhinav Academy",
  image: "/images/director.png",
  message:
    "हर बच्चा अपनी अनूठी गति से सीखता है। हमारा उद्देश्य उसकी सीखने की गति को पहचानना और उसे उसके सर्वश्रेष्ठ रूप तक पहुँचाने में मार्गदर्शन करना है",
};
export const FACULTY = [
  { id: "f1", name: "Dr. Ramesh Kulkarni", qualification: "M.Sc. Physics, Ph.D., B.Ed.", subject: "Physics", initials: "RK", image: "/images/faculty-f1.jpg" },
  { id: "f2", name: "Mrs. Sunita Rathore", qualification: "M.A. English Literature, B.Ed.", subject: "English", initials: "SR", image: "/images/faculty-f2.jpg" },
  { id: "f3", name: "Mr. Vikram Choudhary", qualification: "M.Sc. Mathematics, B.Ed.", subject: "Mathematics", initials: "VC", image: "/images/faculty-f3.jpg" },
  { id: "f4", name: "Ms. Anjali Mehta", qualification: "M.Sc. Chemistry, B.Ed.", subject: "Chemistry", initials: "AM", image: "/images/faculty-f4.jpg" },
  { id: "f5", name: "Mr. Suresh Pillai", qualification: "M.A. History, B.Ed.", subject: "Social Science", initials: "SP", image: "/images/faculty-f5.jpg" },
  { id: "f6", name: "Mrs. Kavita Joshi", qualification: "M.Sc. Biology, B.Ed.", subject: "Biology", initials: "KJ", image: "/images/faculty-f6.jpg" },
  { id: "f7", name: "Mr. Arvind Nair", qualification: "M.C.A., B.Ed.", subject: "Computer Science", initials: "AN", image: "/images/faculty-f7.jpg" },
  { id: "f8", name: "Mrs. Deepa Iyer", qualification: "M.A. Hindi, B.Ed.", subject: "Hindi", initials: "DI", image: "/images/faculty-f8.jpg" },
];
export const STAFF = [
  { id: "s1", name: "Ram Lal", role: "Office Assistant", image: "/images/staff-s1.jpg" },
  { id: "s2", name: "Suman Devi", role: "Accountant", image: "/images/staff-s2.jpg" },
  { id: "s3", name: "Mohan Singh", role: "Peon", image: "/images/staff-s3.jpg" },
   { id: "s3", name: "Mohan Singh", role: "Peon", image: "/images/staff-s3.jpg" },
];

// `image` points to a placeholder photo in /public/images — swap these files
// with real photos later (keep the same filenames, or update the path here).
export const GALLERY = [
 {  image: "/images/image (10).jpeg", hue: 215 },
  {  image: "/images/image (2).jpeg", hue: 45 },
  {  image: "/images/image (3).jpeg", hue: 120 },
  {  image: "/images/image (4).jpeg", hue: 300 },
  {  image: "/images/image (5).jpeg", hue: 30 },
  {  image: "/images/image (6).jpeg", hue: 200 },
  {  image: "/images/image (7).jpeg", hue: 60 },
  {  image: "/images/image (8).jpeg", hue: 180 },
  {  image: "/images/image (9).jpeg", hue: 270 },
  {  image: "/images/image (1).jpeg", hue: 215 },

];

export const TOPPERS = [
  { id: "t1", name: "Atika", className: "Class X", board: "RBSE Board", score: "97.33%", year: "2026", image: "/images/1.png" },
  { id: "t2", name: "Mahakdeep Kaur", className: "Class X", board: "RBSE Board", score: "97.00%", year: "2026", image: "/images/2.png" },
  { id: "t3", name: "Yash Beniwal", className: "Class X", board: "RBSE Board", score: "96.33%", year: "2026", image: "/images/3.png" },
  { id: "t4", name: "Apeksha", className: "Class X", board: "RBSE Board", score: "96.17%", year: "2026", image: "/images/4.png" },
  { id: "t5", name: "Gurpreet Insan", className: "Class X", board: "RBSE Board", score: "96.00%", year: "2026", image: "/images/5.png" },
  { id: "t6", name: "Manish Kumar", className: "Class X", board: "RBSE Board", score: "96.00%", year: "2026", image: "/images/6.png" },
  { id: "t7", name: "Sakshya Kandoi", className: "Class X", board: "RBSE Board", score: "95.85%", year: "2026", image: "/images/7.png" },
  { id: "t8", name: "Vinay", className: "Class X", board: "RBSE Board", score: "95.67%", year: "2026", image: "/images/8.png" },
  { id: "t9", name: "Rohit Kumar", className: "Class X", board: "RBSE Board", score: "95.50%", year: "2026", image: "/images/9.png" },
];
