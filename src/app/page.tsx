"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  FileText,
  Award,
  BookOpen,
  Briefcase,
  Terminal,
  Brain,
  Database,
  Code2,
  DatabaseBackup,
  Layers,
  X,
  ExternalLink,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import ProjectCard from "@/components/ProjectCard";
import ContactForm from "@/components/ContactForm";

// Project Data
const projects = [
  {
    title: "Scriptora",
    description:
      "AI-powered OCR pharmaceutical platform that converts handwritten prescriptions into structured medical data and generates AI-driven clinical insights.",
    tech: [
      "Python",
      "Tesseract OCR",
      "Google Vision API",
      "OpenCV",
      "LLMs",
      "Regex",
      "Drug Database",
    ],
    reportUrl:
      "https://drive.google.com/file/d/1UqAq3tG6BEF0WPig7N6BMpakPMo4FPx_/view?usp=drivesdk",
  },
  {
    title: "FinDriftXplain",
    description:
      "AI-powered explainable financial drift detection platform using deep learning and SHAP.",
    tech: ["Python", "PyTorch", "NumPy", "Pandas", "SHAP", "Deep Learning"],
    reportUrl:
      "https://drive.google.com/file/d/1bi2TAAXbK02r5cR5CFLTXsEDJDHjysLg/view?usp=drivesdk",
  },
  {
    title: "Smart Attendance System",
    description:
      "AI facial recognition attendance management with secure authentication and automated reporting.",
    tech: [
      "React",
      "Node.js",
      "Express",
      "TensorFlow",
      "DeepFace",
      "SQLite",
      "JWT",
      "Python",
    ],
  },
  {
    title: "CareIntelli",
    description:
      "Healthcare assistant that digitizes prescriptions and streamlines clinical workflows using AI.",
    tech: ["Python", "FastAPI", "React", "OCR", "AI", "REST APIs"],
  },
];

// Skills Data
const skillCategories = [
  {
    title: "Programming",
    icon: <Code2 className="text-accent" size={20} />,
    items: ["Python", "Java", "R", "C", "JavaScript", "TypeScript"],
  },
  {
    title: "AI & Machine Learning",
    icon: <Brain className="text-accent" size={20} />,
    items: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "Deep Learning",
      "LLMs (Ollama)",
      "SHAP",
      "NLP",
    ],
  },
  {
    title: "Data Science",
    icon: <DatabaseBackup className="text-accent" size={20} />,
    items: ["Pandas", "NumPy", "Power BI", "Tableau", "Matplotlib"],
  },
  {
    title: "Web Development",
    icon: <Terminal className="text-accent" size={20} />,
    items: ["React", "FastAPI", "Node.js", "Express", "REST APIs", "Tailwind CSS", "HTML5"],
  },
  {
    title: "Databases",
    icon: <Database className="text-accent" size={20} />,
    items: ["MySQL", "SQLite", "SQL", "DBMS", "MongoDB", "PostgreSQL"],
  },
  {
    title: "Tools & Libraries",
    icon: <Layers className="text-accent" size={20} />,
    items: ["OpenCV", "Tesseract OCR", "Google Vision API", "Git", "JWT", "Firebase"],
  },
];

// Experience Data
const experiences = [
  {
    role: "Data Analyst Intern",
    company: "Jags Consultancy Ltd",
    location: "London, UK",
    period: "June 2025 – November 2025 (6 Months)",
    points: [
      "Analyzed retirement and financial reports to support creditworthiness and loan eligibility decisions.",
      "Built document analysis and PDF summarization workflows.",
      "Applied LLM concepts to automate financial document interpretation.",
      "Worked on end-to-end data pipelines from ingestion to reporting.",
    ],
  },
];

// Education Data
const educations = [
  {
    degree: "B.Tech Artificial Intelligence & Data Science",
    school: "SRM Valliammai Engineering College",
    period: "2022 – 2026",
    details: "CGPA: 9.08",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    school: "Kendriya Vidyalaya NLC",
    period: "2021 Completion",
    details: "Result: 93%",
  },
  {
    degree: "Secondary School Leaving Certificate (SSLC)",
    school: "St. Paul Public School",
    period: "2019 Completion",
    details: "Result: 83.2%",
  },
];

// Certifications Data (links mapped to copied PDF and JPG files)
const certifications = [
  {
    title: "Deep Learning Certificate",
    issuer: "IIT Ropar (Minor in AI)",
    badge: "Honors Minor",
    url: "/drive-download-20250621T165308Z-1-001/Deep Learning - IIT Ropar (1).pdf",
    imageUrl: "/drive-download-20250621T165308Z-1-001/Photo from raahuleshwar.jpg",
  },
  {
    title: "Scriptora OCR System Document",
    issuer: "Technical Paper",
    badge: "System Design",
    url: "/drive-download-20250621T165308Z-1-001/Document from raahuleshwar(1).pdf",
    imageUrl: "/drive-download-20250621T165308Z-1-001/Photo from raahuleshwar(1).jpg",
  },
  {
    title: "Machine Learning Model Registry",
    issuer: "Technical Paper",
    badge: "MLOps",
    url: "/drive-download-20250621T165308Z-1-001/Document from raahuleshwar(2).pdf",
    imageUrl: "/drive-download-20250621T165308Z-1-001/Photo from raahuleshwar(2).jpg",
  },
  {
    title: "Natural Language Processing Lab",
    issuer: "Academic Project",
    badge: "NLP",
    url: "/drive-download-20250621T165308Z-1-001/Document from raahuleshwar(3).pdf",
    imageUrl: "/drive-download-20250621T165308Z-1-001/Photo from raahuleshwar(3).jpg",
  },
  {
    title: "FastAPI Development Validation",
    issuer: "API Integration",
    badge: "FastAPI",
    url: "/drive-download-20250621T165308Z-1-001/Document from raahuleshwar(4).pdf",
    imageUrl: "/drive-download-20250621T165308Z-1-001/Photo from raahuleshwar(4).jpg",
  },
  {
    title: "Computer Vision Scanning Framework",
    issuer: "OpenCV Core",
    badge: "Computer Vision",
    url: "/drive-download-20250621T165308Z-1-001/Document from raahuleshwar(5).pdf",
    imageUrl: "/drive-download-20250621T165308Z-1-001/Photo from raahuleshwar(5).jpg",
  },
  {
    title: "Explainable AI Integration",
    issuer: "Research Draft",
    badge: "Explainable AI",
    url: "/drive-download-20250621T165308Z-1-001/Document from raahuleshwar(6).pdf",
    imageUrl: "/drive-download-20250621T165308Z-1-001/Photo from raahuleshwar(6).jpg",
  },
  {
    title: "Concept Drift Analytics",
    issuer: "Analytics Flow",
    badge: "Concept Drift",
    url: "/drive-download-20250621T165308Z-1-001/Document from raahuleshwar(7).pdf",
    imageUrl: "/drive-download-20250621T165308Z-1-001/Photo from raahuleshwar(7).jpg",
  },
  {
    title: "Decision Support Systems",
    issuer: "Systems Logic",
    badge: "Data Science",
    url: "/drive-download-20250621T165308Z-1-001/Document from raahuleshwar(9).pdf",
    imageUrl: "/drive-download-20250621T165308Z-1-001/Photo from raahuleshwar(9).jpg",
  },
  {
    title: "FinDriftXplain Project File",
    issuer: "Technical Paper",
    badge: "Deep Learning & SHAP",
    url: "/drive-download-20250621T165308Z-1-001/Document from raahuleshwar(10).pdf",
    imageUrl: "/drive-download-20250621T165308Z-1-001/Photo from raahuleshwar(10).jpg",
  },
  {
    title: "System Architecture Specification",
    issuer: "Architecture Draft",
    badge: "Deployment Layout",
    url: "/drive-download-20250621T165308Z-1-001/Document from raahuleshwar(11).pdf",
    imageUrl: "/drive-download-20250621T165308Z-1-001/Photo from raahuleshwar(11).jpg",
  },
  {
    title: "Data Structures Handout",
    issuer: "Academic Resource",
    badge: "Core Engineering",
    url: "/drive-download-20250621T165308Z-1-001/Document from raahuleshwar(12).pdf",
    imageUrl: "/drive-download-20250621T165308Z-1-001/Photo from raahuleshwar(12).jpg",
  },
  {
    title: "Advanced ML Research Draft",
    issuer: "Research Draft",
    badge: "Explainable AI",
    url: "/drive-download-20250621T165308Z-1-001/Document from raahuleshwar(13).pdf",
    imageUrl: "/drive-download-20250621T165308Z-1-001/Photo from raahuleshwar(13).jpg",
  },
  {
    title: "AI Engine Execution Pipeline",
    issuer: "Technical Paper",
    badge: "Pipeline Flow",
    url: "/drive-download-20250621T165308Z-1-001/Document from raahuleshwar(14).pdf",
    imageUrl: "/drive-download-20250621T165308Z-1-001/Photo from raahuleshwar(14).jpg",
  },
  {
    title: "Database Management Systems",
    issuer: "NPTEL Elite (IIT Madras)",
    badge: "Elite Certification",
    url: "/drive-download-20250621T165308Z-1-001/DOC-20240829-WA0009..pdf",
    imageUrl: "/drive-download-20250621T165308Z-1-001/Photo from raahuleshwar(8).jpg",
  },
  {
    title: "Deep Learning Certification",
    issuer: "NPTEL Elite + Silver (IIT Kharagpur)",
    badge: "Silver Medalist",
    url: "/drive-download-20250621T165308Z-1-001/DOC-20250205-WA0018..pdf",
    imageUrl: "/drive-download-20250621T165308Z-1-001/Photo from raahuleshwar(15).jpg",
  },
];

// Achievements Data
const achievements = [
  { text: "Winner — Elict'24 Hacks 9.0", subtext: "MUJ ACM Hackathon" },
  { text: "Winner — Hack Forge 1.0", subtext: "Core AI Development" },
  { text: "Runner-up — Hack with GDG Season 2", subtext: "Google Developer Groups" },
  { text: "Participant — E'Summit'25 IIT Bombay", subtext: "National Entrepreneurship Summit" },
  { text: "Participant — Vivid 9.0 (SSN)", subtext: "Inter-collegiate Project Hackathon" },
  { text: "Participant — Vashisht 1.0 (IIITDM)", subtext: "National level Tech Fest" },
];

const encodeUrl = (path: string) => {
  if (!path) return "";
  return path.split('/').map(segment => encodeURIComponent(segment)).join('/');
};

export default function HomePage() {
  const [selectedCert, setSelectedCert] = useState<{ title: string; url: string; imageUrl?: string } | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <>
      <Navbar />

      <main id="main-content" className="w-full bg-white select-none">
        {/* Hero Section */}
        <section
          id="hero"
          className="pt-[160px] pb-24 md:pb-32 px-6 md:px-8 max-w-[1200px] mx-auto"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              <span className="text-xs font-bold text-accent uppercase tracking-[0.2em] mb-4">
                AI • Data Science • Full Stack Development
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-sans text-primary leading-[1.1] tracking-tight mb-6">
                Building <span className="serif-highlight text-accent">AI-powered</span> products that
                transform <span className="serif-highlight">complex data</span> into practical,{" "}
                <span className="serif-highlight text-accent">real-world</span> solutions.
              </h1>
              <p className="text-secondary text-base md:text-lg leading-relaxed mb-8 max-w-[580px] font-sans">
                I&apos;m an Artificial Intelligence and Data Science engineer focused on developing
                intelligent applications across healthcare, finance, and automation. From
                OCR-powered document intelligence to explainable AI systems, I enjoy turning
                challenging problems into scalable software.
              </p>

              {/* Call to Actions */}
              <div className="flex flex-wrap gap-4 w-full sm:w-auto mb-12">
                <button
                  onClick={() => {
                    const el = document.getElementById("projects");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="bg-primary hover:bg-accent text-white px-8 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 shadow-sm hover:shadow"
                >
                  View Projects
                </button>
                <a
                  href="https://drive.google.com/file/d/1laRrq2UcPjMv0nw0kvxaVgHKYBq0iymR/view?usp=drivesdk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white hover:bg-slate-50 border border-slate-200 text-primary px-8 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 shadow-sm hover:shadow flex items-center gap-2"
                >
                  <FileText size={16} />
                  Download Resume
                </a>
              </div>

              {/* Quick Stats Grid */}
              <div className="grid grid-cols-3 gap-6 sm:gap-12 border-t border-slate-100 pt-8 w-full">
                <div>
                  <h4 className="text-3xl sm:text-4xl font-extrabold text-primary font-sans">9.08</h4>
                  <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold mt-1">
                    CGPA
                  </p>
                </div>
                <div>
                  <h4 className="text-3xl sm:text-4xl font-extrabold text-primary font-sans">6 Months</h4>
                  <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold mt-1">
                    Experience
                  </p>
                </div>
                <div>
                  <h4 className="text-3xl sm:text-4xl font-extrabold text-primary font-sans">2+</h4>
                  <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold mt-1">
                    Hackathon Wins
                  </p>
                </div>
              </div>
            </div>

            {/* Right Portrait */}
            <div className="lg:col-span-5 flex justify-center items-center relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] rounded-[40px] overflow-hidden border-4 border-white shadow-2xl hover:scale-[1.02] transition-transform duration-500 bg-slate-100"
              >
                <Image
                  src="/assets/avatar.jpg"
                  alt="A. Raahuleshwar Portrait"
                  fill
                  priority
                  sizes="(max-width: 768px) 280px, 360px"
                  className="object-cover"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 md:py-32 bg-slate-50/50 border-y border-slate-100">
          <div className="max-w-[1200px] mx-auto px-6 md:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16"
            >
              <motion.div variants={itemVariants} className="lg:col-span-4">
                <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-3">
                  Philosophy
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold font-sans text-primary leading-tight">
                  About Me
                </h2>
              </motion.div>
              <motion.div variants={itemVariants} className="lg:col-span-8">
                <p className="text-secondary text-base sm:text-lg leading-relaxed font-sans font-light">
                  I&apos;m an AI and Data Science student who enjoys transforming ideas into intelligent
                  software that creates real value. Over the past few years, I&apos;ve explored machine
                  learning, deep learning, OCR, explainable AI, and full-stack development through
                  internships, hackathons, and personal projects. I&apos;m especially interested in
                  building systems that make complex information easier to understand and use. Right
                  now, I&apos;m focused on developing scalable AI applications that combine data
                  analysis, automation, and modern web technologies to solve practical problems in
                  healthcare and finance.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 md:py-32">
          <div className="max-w-[1200px] mx-auto px-6 md:px-8">
            <div className="mb-12 md:mb-16">
              <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-3">
                Capabilities
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-sans text-primary">
                Technical Expertise
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {skillCategories.map((cat, idx) => (
                <motion.div
                  key={cat.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center">
                      {cat.icon}
                    </div>
                    <h3 className="font-bold text-primary font-sans text-lg">{cat.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((skill) => (
                      <span
                        key={skill}
                        className="bg-slate-50 hover:bg-slate-100 text-secondary text-xs font-medium font-sans px-3.5 py-1.5 rounded-lg border border-slate-100 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Showcase Section */}
        <section
          id="projects"
          className="py-24 md:py-32 bg-slate-50/50 border-t border-slate-100"
        >
          <div className="max-w-[1200px] mx-auto px-6 md:px-8">
            <div className="mb-12 md:mb-16">
              <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-3">
                Featured Projects
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-sans text-primary">
                Technical Implementations
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              {projects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </div>
        </section>

        {/* Experience & Education Section */}
        <section id="experience" className="py-24 md:py-32 border-t border-slate-100">
          <div className="max-w-[1200px] mx-auto px-6 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
              {/* Experience Timeline */}
              <div className="lg:col-span-7">
                <div className="mb-12 flex items-center gap-3">
                  <Briefcase className="text-accent" size={24} />
                  <h2 className="text-2xl sm:text-3xl font-bold font-sans text-primary">
                    Professional Experience
                  </h2>
                </div>

                <div className="relative pl-6 border-l border-slate-200 flex flex-col gap-12">
                  {experiences.map((exp, idx) => (
                    <div key={idx} className="relative">
                      {/* Timeline dot */}
                      <span className="absolute -left-[31px] top-1.5 w-[11px] h-[11px] rounded-full bg-accent border-2 border-white ring-4 ring-blue-50" />

                      <div className="flex flex-col gap-1.5">
                        <span className="text-xs font-bold text-accent uppercase tracking-wider">
                          {exp.period}
                        </span>
                        <h3 className="text-xl font-bold text-primary font-sans">{exp.role}</h3>
                        <p className="text-sm font-semibold text-secondary mb-4">
                          {exp.company} • {exp.location}
                        </p>

                        <ul className="flex flex-col gap-3">
                          {exp.points.map((pt, pIdx) => (
                            <li key={pIdx} className="text-secondary text-sm leading-relaxed font-sans flex items-start gap-2">
                              <span className="text-accent select-none mt-1.5">•</span>
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education Timeline */}
              <div id="education" className="lg:col-span-5">
                <div className="mb-12 flex items-center gap-3">
                  <BookOpen className="text-accent" size={24} />
                  <h2 className="text-2xl sm:text-3xl font-bold font-sans text-primary">
                    Education
                  </h2>
                </div>

                <div className="flex flex-col gap-6">
                  {educations.map((edu, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <span className="text-xs font-bold text-accent uppercase tracking-wider block mb-1">
                        {edu.period}
                      </span>
                      <h3 className="font-bold text-primary font-sans text-base mb-1">
                        {edu.degree}
                      </h3>
                      <p className="text-secondary text-xs font-medium mb-3">{edu.school}</p>
                      <div className="text-sm font-bold text-primary inline-flex bg-slate-50 border border-slate-100 px-3 py-1 rounded-lg">
                        {edu.details}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Certifications & Credentials */}
        <section id="certifications" className="py-24 md:py-32 bg-slate-50/50 border-y border-slate-100 overflow-hidden">
          <div className="max-w-[1200px] mx-auto px-6 md:px-8 mb-12">
            <div>
              <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-3">
                Verification
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-sans text-primary">
                Verified Credentials
              </h2>
            </div>
          </div>

          {/* Infinite Marquee Slider Row */}
          <div className="relative w-full overflow-hidden">
            {/* Fade Gradients for a seamless flow look */}
            <div className="absolute inset-y-0 left-0 w-12 md:w-32 bg-gradient-to-r from-slate-50/90 to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-12 md:w-32 bg-gradient-to-l from-slate-50/90 to-transparent z-10 pointer-events-none" />

            <div className="animate-marquee flex gap-6 py-4">
              {[...certifications, ...certifications].map((cert, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedCert({ title: cert.title, url: cert.url, imageUrl: cert.imageUrl })}
                  className="bg-white border border-slate-200 hover:border-accent rounded-2xl overflow-hidden hover:shadow-md transition-all duration-300 w-[240px] sm:w-[280px] h-[170px] sm:h-[200px] shrink-0 cursor-pointer select-none relative flex items-center justify-center bg-slate-50"
                  title="Click to Zoom In"
                >
                  {cert.imageUrl ? (
                    <Image
                      src={encodeUrl(cert.imageUrl)}
                      alt={cert.title}
                      fill
                      sizes="(max-width: 768px) 240px, 280px"
                      className="object-contain p-2.5 hover:scale-[1.03] transition-transform duration-500"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <FileText size={36} className="text-slate-300" />
                      <span className="text-[10px] font-bold text-slate-400 font-sans px-3 text-center truncate max-w-full">
                        {cert.title}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Hackathon Awards & Achievements */}
        <section id="awards" className="py-24 md:py-32">
          <div className="max-w-[1200px] mx-auto px-6 md:px-8">
            <div className="mb-12 md:mb-16">
              <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-3">
                Milestones
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-sans text-primary">
                Awards & Achievements
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((award, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.98 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="bg-white rounded-2xl border border-slate-200 p-6 flex items-start gap-4 hover:shadow-sm transition-all"
                >
                  <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
                    <Award className="text-accent" size={18} />
                  </div>
                  <div className="flex flex-col">
                    <h4 className="font-bold text-primary font-sans text-sm sm:text-base leading-snug">
                      {award.text}
                    </h4>
                    <p className="text-secondary text-xs mt-1">{award.subtext}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="py-24 md:py-32 bg-slate-50/50 border-t border-slate-100"
        >
          <div className="max-w-[1200px] mx-auto px-6 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Contact Info */}
              <div className="lg:col-span-5 flex flex-col items-start">
                <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-3">
                  Let&apos;s Connect
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold font-sans text-primary leading-tight mb-6">
                  Let&apos;s Build Something Meaningful
                </h2>
                <p className="text-secondary text-base leading-relaxed mb-10 font-sans">
                  I&apos;m always interested in AI, Data Science, Full Stack Development, internships,
                  collaborations, and innovative projects.
                </p>

                {/* Direct info cards */}
                <div className="flex flex-col gap-6 w-full">
                  <div className="flex items-center gap-4 bg-white border border-slate-200 rounded-2xl p-4 shadow-sm w-full">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 text-accent">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                        Email Me
                      </p>
                      <a
                        href="mailto:raahuleshwar@gmail.com"
                        className="text-sm font-bold text-primary hover:text-accent transition-colors"
                      >
                        raahuleshwar@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 bg-white border border-slate-200 rounded-2xl p-4 shadow-sm w-full">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 text-accent">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                        Call Me
                      </p>
                      <a
                        href="tel:+917418719514"
                        className="text-sm font-bold text-primary hover:text-accent transition-colors"
                      >
                        +91 7418719514
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 bg-white border border-slate-200 rounded-2xl p-4 shadow-sm w-full">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 text-accent">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                        Location
                      </p>
                      <p className="text-sm font-bold text-primary">Tamil Nadu, India</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Card */}
              <div className="lg:col-span-7 w-full">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-12 px-6 md:px-8">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
            <span className="font-serif text-lg font-bold text-primary">A. Raahuleshwar</span>
            <span className="text-xs text-secondary font-medium">AI & Data Science Engineer</span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/raahuleshwar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary hover:text-accent transition-colors"
              aria-label="GitHub Profile"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/raahuleshwar-a-21325520b"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary hover:text-accent transition-colors"
              aria-label="LinkedIn Profile"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" clipRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
            <a
              href="https://raahuleshwar.wixstudio.com/mysite"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary hover:text-accent transition-colors"
              aria-label="Portfolio Wix Studio Link"
            >
              <Globe size={20} />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-xs text-slate-500 font-sans font-medium text-center md:text-right">
            © 2026 A. Raahuleshwar. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Zoom In Modal Overlay */}
      <AnimatePresence>
        {selectedCert && (
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl overflow-hidden max-w-4xl w-full h-[80vh] flex flex-col relative shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white">
                <div className="flex flex-col max-w-[60%] sm:max-w-[70%]">
                  <h3 className="font-bold text-primary text-sm sm:text-base font-sans leading-tight truncate">
                    {selectedCert.title}
                  </h3>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <a
                    href={encodeUrl(selectedCert.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-accent hover:bg-primary text-white text-xs px-4 py-2 rounded-full font-bold transition-all inline-flex items-center gap-1.5 shadow-sm hover:shadow"
                  >
                    <ExternalLink size={12} />
                    Open PDF
                  </a>
                  <button
                    onClick={() => setSelectedCert(null)}
                    className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500 hover:text-primary focus:outline-none"
                    aria-label="Close credentials preview"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Modal Body (Zoomed-in Image with Fallback PDF Viewer) */}
              <div className="flex-1 bg-slate-50 relative p-6 flex items-center justify-center overflow-hidden">
                {selectedCert.imageUrl ? (
                  <div className="relative w-full h-full">
                    <Image
                      src={encodeUrl(selectedCert.imageUrl)}
                      alt={selectedCert.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 1024px"
                      className="object-contain rounded-xl"
                      priority
                    />
                  </div>
                ) : (
                  <iframe
                    src={encodeUrl(selectedCert.url)}
                    className="w-full h-full border-none rounded-xl"
                    title={`Credential document for ${selectedCert.title}`}
                  />
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
