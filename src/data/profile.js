// =====================================================================
//  ALL personal content lives here. Edit this one file to update the site.
//  Items marked  // TODO  are things still waiting for your real info.
// =====================================================================
import {
  SiPython, SiMysql, SiPandas, SiNumpy, SiJavascript, SiReact, SiNodedotjs,
  SiExpress, SiMongodb, SiTailwindcss, SiHtml5, SiCss, SiGit, SiGithub,
  SiVercel, SiRazorpay,
} from "react-icons/si";
import { FaChartBar, FaFileExcel, FaDatabase, FaCut, FaStore, FaUserGraduate, FaChartLine, FaCode, FaShoppingCart, FaBriefcase, FaEye, FaBroadcastTower } from "react-icons/fa";

export const profile = {
  name: "Sumit Kumar",
  firstName: "Sumit",
  role: "Python Developer | SAP ABAP | Data Analytics",
  location: "Bengaluru, Karnataka, India",
  email: "sumitkumark776@gmail.com",
  phone: "+91 6299045830",
  // Set VITE_WEB3FORMS_ACCESS_KEY in .env.local or Vercel environment variables.
  // If empty, FormSubmit is used (requires one-time email activation).
  web3formsKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "",
  showPhone: true, // public contact number as requested
  linkedin: "https://www.linkedin.com/in/sumit-kumar-247914254",
  github: "https://github.com/sumit3318",
  instagram: "https://www.instagram.com/sumitgupta_2911/?hl=en",
  facebook: "https://www.facebook.com/sumitkumar.saw.927/",
  whatsapp: "https://wa.me/916299045830",

  heroText:
    "I am a 2026 Computer Science graduate based in Bengaluru. I build Python applications, work with SQL and SAP ABAP, analyze data with Pandas and Power BI, and develop full-stack web applications. Open to entry-level Python, SAP ABAP, software development and data analytics roles.",

  aboutText:
    "I'm a B.Tech Computer Science & Engineering graduate from Budge Budge Institute of Technology (MAKAUT), Kolkata, now based in Bengaluru. My hands-on work spans Python, SQL, SAP ABAP reports and module pool development, data analytics and full-stack applications. SalonEase is my final-year project; I am also developing ShuttleZone and CareerRadar AI. I enjoy solving practical problems and building reliable applications.",

  // The 3 numbers in the About section. Only real, countable things.
  stats: [
    { value: "2026", label: "Graduation Year" },
    { value: "3", label: "Internships & Simulations" },
    { value: "2nd", label: "Data Viz Hackathon" },
  ],
};

// ------------------------- SKILLS (grouped, no made-up % bars) -------------------------
export const skillGroups = [
  {
    title: "Data Analytics",
    items: [
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "SQL / MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "Power BI", icon: FaChartBar, color: "#F2C811" },
      { name: "Excel / VBA", icon: FaFileExcel, color: "#217346" },
      { name: "Pandas", icon: SiPandas, color: "#8A7CF0" },
      { name: "NumPy", icon: SiNumpy, color: "#4DABCF" },
      { name: "Matplotlib", icon: FaChartLine, color: "#3776AB" },
      { name: "Seaborn", icon: FaChartBar, color: "#4DABCF" },
      { name: "Tableau", icon: FaChartBar, color: "#E97627" },
    ],
  },
  {
    title: "Web Development",
    items: [
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", icon: SiExpress, color: "#9CA3AF" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "HTML", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", icon: SiCss, color: "#1572B6" },
    ],
  },
  {
    title: "SAP ABAP",
    items: [
      { name: "ABAP / Open SQL", icon: FaCode, color: "#0FAAFF" },
      { name: "Classical & ALV Reports", icon: FaChartBar, color: "#0FAAFF" },
      { name: "DDIC / Internal Tables", icon: FaDatabase, color: "#0FAAFF" },
      { name: "Module Pool / Dynpro", icon: FaCode, color: "#0FAAFF" },
      { name: "Function Modules / Debugging", icon: FaCode, color: "#0FAAFF" },
      { name: "Smart Forms / BAPI / RFC (basic)", icon: FaCode, color: "#0FAAFF" },
    ],
  },
  {
    title: "Tools & Practices",
    items: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#9CA3AF" },
      { name: "Vercel", icon: SiVercel, color: "#9CA3AF" },
      { name: "Razorpay", icon: SiRazorpay, color: "#3395FF" },
      { name: "Data Cleaning & EDA", icon: FaDatabase, color: "#f97316" },
      { name: "OOP (Python)", icon: SiPython, color: "#3776AB" },
    ],
  },
];

// ------------------------- PROJECTS -------------------------
// To add a screenshot: save it as  src/assets/projects/<imageFile>.png|jpg|webp
// To show buttons: fill in github / demo (empty string = button hidden).
export const projects = [
  {
    title: "SalonEase",
    status: "Final-year project",
    desc: "Full-stack salon booking web app: discover salons, choose services and book appointments, with user accounts and Razorpay payments. My B.Tech final-year project.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Razorpay", "Vercel"],
    imageFile: "salonease",
    visual: FaCut,
    github: "", // TODO: repo link
    demo: "https://salonease7.vercel.app/",
  },
  {
    title: "Restaurant Analytics Dashboard",
    desc: "Analysed 200+ Zomato restaurant records: cleaned data, handled duplicates and missing values, and explored location, pricing, votes, online ordering and table booking trends.",
    tags: ["Python", "Pandas", "Matplotlib", "Seaborn", "SQL", "Power BI"],
    imageFile: "restaurant-analytics",
    imageCaption: "Illustrative project preview",
    visual: FaStore,
    github: "", // TODO
    demo: "",
  },
  {
    title: "Vendor Performance Tracker",
    desc: "Analysed vendor sales, purchasing, profitability, inventory and delivery performance, and used Pareto analysis to separate high and low performing vendors.",
    tags: ["Python", "SQL", "Power BI"],
    imageFile: "vendor-performance",
    imageCaption: "Illustrative project preview",
    visual: FaChartLine,
    github: "", // TODO
    demo: "",
  },
  {
    title: "Customer Behavior Analysis",
    desc: "Power BI dashboard on customer purchasing patterns. Data cleaned and transformed in Power Query, with KPIs built as DAX measures.",
    tags: ["Power BI", "Power Query", "DAX"],
    imageFile: "customer-behavior",
    visual: FaChartBar,
    github: "", // TODO
    demo: "",
  },
  {
    title: "Face Clustering System",
    desc: "Python system that groups photos by person using InsightFace face embeddings and DBSCAN clustering. Built for a computer vision assessment.",
    tags: ["Python", "InsightFace", "DBSCAN"],
    imageFile: "face-clustering",
    visual: FaUserGraduate,
    github: "", // TODO
    demo: "",
  },
  {
    title: "Student Management System (Python)",
    desc: "Object-oriented Python application backed by MySQL for managing student records.",
    tags: ["Python", "MySQL", "OOP"],
    imageFile: "student-management",
    imageCaption: "Illustrative project preview",
    visual: FaDatabase,
    github: "", // TODO
    demo: "",
  },
  {
    title: "Student Management System (SAP ABAP)",
    desc: "Module pool application with Dynpro screens for managing student records and ranking students. Modular include files separate program logic.",
    tags: ["SAP ABAP", "Module Pool", "Dynpro"],
    imageFile: "abap-student-management",
    imageCaption: "Illustrative project preview",
    visual: FaUserGraduate,
    status: "Completed",
    github: "",
    demo: "",
  },
  {
    title: "ShuttleZone 2.0",
    desc: "Badminton e-commerce platform under development with a MySQL database, role-based access, warehouse inventory and order management.",
    tags: ["React", "Node.js", "Express", "MySQL", "Prisma"],
    imageFile: "shuttlezone",
    imageCaption: "Illustrative project preview",
    visual: FaShoppingCart,
    status: "In development",
    github: "",
    demo: "",
  },
  {
    title: "CareerRadar AI",
    desc: "Job search and application-management platform under development, designed for job aggregation, resume analysis and user-approved applications.",
    tags: ["React", "Node.js", "MySQL", "Prisma", "Python"],
    imageFile: "careerradar",
    visual: FaBriefcase,
    status: "In development",
    github: "",
    demo: "",
  },
  {
    title: "Smart Attendance System",
    desc: "Planned college attendance system using face verification, attendance tracking and student/parent notifications.",
    tags: ["Python", "Computer Vision", "MySQL"],
    imageFile: "smart-attendance",
    visual: FaEye,
    status: "Planned",
    github: "",
    demo: "",
  },
  {
    title: "Multimodal Communication System",
    desc: "Planned assistive communication concept for translating light, sound, eye movement and radio signals into text.",
    tags: ["Python", "Signal Processing", "Computer Vision"],
    imageFile: "multimodal-communication",
    visual: FaBroadcastTower,
    status: "Planned",
    github: "",
    demo: "",
  },
];

// ------------------------- EXPERIENCE / EDUCATION -------------------------
export const experience = [
  {
    title: "Data Analytics Intern",
    org: "Cognifyz Technologies",
    period: "", // TODO: dates
    points: ["Data cleaning, exploration and visualization using Python."],
  },
  {
    title: "Data Analytics Intern",
    org: "Labmentix",
    period: "", // TODO: dates
    points: [], // TODO: what you worked on
  },
  {
    title: "Data Analytics Job Simulation",
    org: "Deloitte Australia (via Forage)",
    period: "Virtual program",
    points: [],
  },
];

export const education = [
  {
    title: "B.Tech, Computer Science & Engineering",
    org: "Budge Budge Institute of Technology (MAKAUT), Kolkata",
    period: "July 2022 – June 2026",
    points: ["CGPA: 6.65/10"],
  },
];

export const highlights = [
  { text: "2nd Place, University Data Visualization Hackathon" },
  { text: "Certification: Data Analytics with Python" },
  { text: "Member, Computer Society of India (CSI), Kolkata Chapter" },
  { text: "Volunteer, Habitat for Humanity" },
];
