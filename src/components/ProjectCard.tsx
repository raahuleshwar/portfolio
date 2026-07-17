"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

interface Project {
  title: string;
  description: string;
  tech: string[];
  reportUrl?: string;
  githubUrl?: string;
}

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  // Render custom SVG diagrams for each project to give a product-studio feel
  const renderVisualizer = (title: string) => {
    switch (title.toLowerCase()) {
      case "scriptora":
        return (
          <svg
            className="w-full h-full text-slate-400 group-hover:text-accent transition-colors duration-500"
            viewBox="0 0 400 240"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Background Grid */}
            <rect width="400" height="240" rx="24" fill="#f8fafc" />
            <path d="M0 40H400M0 80H400M0 120H400M0 160H400M0 200H400" stroke="#f1f5f9" strokeWidth="1" />
            <path d="M40 0V240M80 0V240M120 0V240M160 0V240M200 0V240M240 0V240M280 0V240M320 0V240M360 0V240" stroke="#f1f5f9" strokeWidth="1" />

            {/* Paper Sheet */}
            <rect x="60" y="30" width="280" height="180" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />

            {/* Handwritten script simulator */}
            <path d="M80 60 C 110 58, 120 70, 150 62 C 170 56, 190 64, 210 60" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M80 95 C 100 90, 120 100, 140 92 C 160 88, 180 94, 200 92 C 220 90, 230 96, 250 92" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M80 130 C 110 125, 130 135, 170 128 C 190 122, 210 130, 230 127" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

            {/* Scanning line and digitization */}
            <motion.line
              x1="50"
              y1="40"
              x2="350"
              y2="40"
              stroke="#2563eb"
              strokeWidth="2"
              initial={{ y: 0 }}
              animate={{ y: 150 }}
              transition={{
                repeat: Infinity,
                repeatType: "reverse",
                duration: 4,
                ease: "easeInOut",
              }}
            />

            {/* Digitized text labels overlays */}
            <rect x="220" y="52" width="100" height="18" rx="4" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
            <text x="226" y="65" fill="#2563eb" fontFamily="monospace" fontSize="9" fontWeight="bold">RX: AMOXICILLIN</text>

            <rect x="260" y="85" width="60" height="18" rx="4" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
            <text x="266" y="98" fill="#2563eb" fontFamily="monospace" fontSize="9" fontWeight="bold">QTY: 30</text>

            <rect x="240" y="120" width="80" height="18" rx="4" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1" />
            <text x="246" y="133" fill="#16a34a" fontFamily="monospace" fontSize="9" fontWeight="bold">CONF: 99.4%</text>

            {/* AI insight popup panel */}
            <rect x="80" y="165" width="240" height="35" rx="6" fill="#0f172a" />
            <circle cx="100" cy="182.5" r="4" fill="#2563eb" />
            <text x="114" y="186" fill="#f8fafc" fontSize="9" fontFamily="sans-serif">Drug-drug interaction scan complete: Safe.</text>
          </svg>
        );
      case "findriftxplain":
        return (
          <svg
            className="w-full h-full text-slate-400 group-hover:text-accent transition-colors duration-500"
            viewBox="0 0 400 240"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="400" height="240" rx="24" fill="#f8fafc" />
            <path d="M0 40H400M0 80H400M0 120H400M0 160H400M0 200H400" stroke="#f1f5f9" strokeWidth="1" />
            <path d="M40 0V240M80 0V240M120 0V240M160 0V240M200 0V240M240 0V240M280 0V240M320 0V240M360 0V240" stroke="#f1f5f9" strokeWidth="1" />

            {/* Chart Area */}
            {/* Axis */}
            <line x1="200" y1="40" x2="200" y2="200" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="3 3" />

            {/* SHAP Bars - positive features */}
            <motion.rect
              x="200"
              y="55"
              height="18"
              rx="3"
              fill="#2563eb"
              initial={{ width: 0 }}
              whileInView={{ width: 90 }}
              transition={{ duration: 1, delay: 0.2 }}
            />
            <text x="75" y="68" fill="#475569" fontSize="10" fontWeight="500">Transaction Amt</text>
            <text x="296" y="68" fill="#2563eb" fontSize="9" fontWeight="bold">+2.45</text>

            <motion.rect
              x="200"
              y="90"
              height="18"
              rx="3"
              fill="#3b82f6"
              initial={{ width: 0 }}
              whileInView={{ width: 55 }}
              transition={{ duration: 1, delay: 0.4 }}
            />
            <text x="100" y="103" fill="#475569" fontSize="10" fontWeight="500">Ip Velocity</text>
            <text x="261" y="103" fill="#3b82f6" fontSize="9" fontWeight="bold">+1.20</text>

            {/* SHAP Bars - negative features */}
            <motion.rect
              x="130"
              y="125"
              height="18"
              rx="3"
              fill="#64748b"
              initial={{ width: 0, x: 200 }}
              whileInView={{ width: 70, x: 130 }}
              transition={{ duration: 1, delay: 0.6 }}
            />
            <text x="210" y="138" fill="#475569" fontSize="10" fontWeight="500">User Age</text>
            <text x="110" y="138" fill="#64748b" fontSize="9" fontWeight="bold">-1.80</text>

            <motion.rect
              x="160"
              y="160"
              height="18"
              rx="3"
              fill="#94a3b8"
              initial={{ width: 0, x: 200 }}
              whileInView={{ width: 40, x: 160 }}
              transition={{ duration: 1, delay: 0.8 }}
            />
            <text x="210" y="173" fill="#475569" fontSize="10" fontWeight="500">Credit Score</text>
            <text x="140" y="173" fill="#94a3b8" fontSize="9" fontWeight="bold">-0.90</text>

            {/* Drift Alerts */}
            <rect x="250" y="195" width="130" height="30" rx="6" fill="#fef2f2" stroke="#fee2e2" strokeWidth="1" />
            <circle cx="262" cy="210" r="3" fill="#ef4444" />
            <text x="272" y="213" fill="#991b1b" fontSize="9" fontWeight="bold">DRIFT DETECTED</text>
          </svg>
        );
      case "smart attendance system":
        return (
          <svg
            className="w-full h-full text-slate-400 group-hover:text-accent transition-colors duration-500"
            viewBox="0 0 400 240"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="400" height="240" rx="24" fill="#f8fafc" />
            <path d="M0 40H400M0 80H400M0 120H400M0 160H400M0 200H400" stroke="#f1f5f9" strokeWidth="1" />
            <path d="M40 0V240M80 0V240M120 0V240M160 0V240M200 0V240M240 0V240M280 0V240M320 0V240M360 0V240" stroke="#f1f5f9" strokeWidth="1" />

            {/* Scanning Box */}
            <rect x="130" y="40" width="140" height="140" rx="16" stroke="#2563eb" strokeWidth="2" strokeDasharray="8 4" fill="none" />
            <path d="M125 50V35H140M255 35H275V50M125 170V185H140M255 185H275V170" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />

            {/* Stylized Face Outline */}
            <path d="M200 65 C 180 65, 165 80, 165 105 C 165 135, 185 155, 200 155 C 215 155, 235 135, 235 105 C 235 80, 220 65, 200 65 Z" stroke="#64748b" strokeWidth="2.5" fill="none" />

            {/* Landmark recognition lines */}
            <line x1="185" y1="95" x2="195" y2="95" stroke="#2563eb" strokeWidth="1.5" />
            <line x1="205" y1="95" x2="215" y2="95" stroke="#2563eb" strokeWidth="1.5" />
            <circle cx="190" cy="95" r="2.5" fill="#2563eb" />
            <circle cx="210" cy="95" r="2.5" fill="#2563eb" />
            <circle cx="200" cy="115" r="2" fill="#2563eb" />
            <path d="M190 135 Q 200 142, 210 135" stroke="#2563eb" strokeWidth="2" fill="none" />

            {/* Floating verification HUD */}
            <rect x="145" y="148" width="110" height="22" rx="4" fill="#0f172a" />
            <text x="153" y="162" fill="#34d399" fontFamily="monospace" fontSize="8" fontWeight="bold">MATCH: RAAHUL (98%)</text>

            <rect x="135" y="195" width="130" height="28" rx="14" fill="#d1fae5" stroke="#a7f3d0" strokeWidth="1.5" />
            <text x="160" y="212" fill="#065f46" fontSize="10" fontWeight="bold">ACCESS GRANTED</text>
          </svg>
        );
      case "careintelli":
        return (
          <svg
            className="w-full h-full text-slate-400 group-hover:text-accent transition-colors duration-500"
            viewBox="0 0 400 240"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="400" height="240" rx="24" fill="#f8fafc" />
            <path d="M0 40H400M0 80H400M0 120H400M0 160H400M0 200H400" stroke="#f1f5f9" strokeWidth="1" />
            <path d="M40 0V240M80 0V240M120 0V240M160 0V240M200 0V240M240 0V240M280 0V240M320 0V240M360 0V240" stroke="#f1f5f9" strokeWidth="1" />

            {/* Medical UI Simulation */}
            <rect x="40" y="30" width="320" height="180" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />

            {/* Dashboard top header */}
            <rect x="40" y="30" width="320" height="35" rx="12" fill="#f8fafc" />
            <path d="M40 65 H 360" stroke="#cbd5e1" strokeWidth="1" />
            <circle cx="55" cy="48" r="6" fill="#e11d48" />
            <text x="68" y="52" fill="#0f172a" fontSize="10" fontWeight="bold">CareIntelli Dashboard</text>

            {/* Activity Sparkline chart */}
            <rect x="55" y="80" width="140" height="55" rx="6" stroke="#f1f5f9" strokeWidth="1" fill="#fcfdfe" />
            <path d="M60 115 L 75 112 L 90 98 L 105 125 L 120 85 L 135 110 L 150 95 L 165 105 L 180 90 L 190 95" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <text x="62" y="93" fill="#64748b" fontSize="8">Patient Pulse Rate</text>

            {/* Stats block */}
            <rect x="210" y="80" width="135" height="55" rx="6" stroke="#f1f5f9" strokeWidth="1" fill="#fcfdfe" />
            <text x="218" y="93" fill="#64748b" fontSize="8">Clinical Extraction Rate</text>
            <text x="218" y="118" fill="#0f172a" fontSize="20" fontWeight="bold">99.8%</text>

            {/* OCR Transcription log */}
            <rect x="55" y="148" width="290" height="50" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
            <text x="65" y="165" fill="#2563eb" fontFamily="monospace" fontSize="8" fontWeight="bold">SYSTEM ANALYZING PRESCRIPTION SHEET...</text>
            <text x="65" y="180" fill="#475569" fontFamily="monospace" fontSize="8">PARSED: 1x Ibuprofen 200mg [Pill ID: IBU-09]</text>
            <circle cx="330" cy="172" r="6" fill="#16a34a" />
            <path d="M327 172 L 329 174 L 333 170" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        );
      default:
        return (
          <div className="w-full h-full bg-slate-100 flex items-center justify-center rounded-3xl">
            <span className="text-slate-400 font-medium">Visualizer Preview</span>
          </div>
        );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{ y: -8 }}
      className="group bg-white rounded-3xl border border-slate-200 hover:border-slate-300 p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-xl relative overflow-hidden"
    >
      <div>
        {/* Render interactive vector diagram */}
        <div className="aspect-[4/2.5] w-full overflow-hidden rounded-2xl mb-8 border border-slate-100 bg-slate-50 relative">
          <div className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500 ease-out">
            {renderVisualizer(project.title)}
          </div>
        </div>

        {/* Project Header */}
        <h3 className="text-xl font-bold font-sans text-primary mb-3 group-hover:text-accent transition-colors duration-300">
          {project.title}
        </h3>

        {/* Project Description */}
        <p className="text-secondary text-sm leading-relaxed mb-6 font-sans">
          {project.description}
        </p>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.tech.map((t) => (
            <span
              key={t}
              className="bg-slate-50 border border-slate-100 hover:border-accent/30 text-secondary hover:text-accent px-3 py-1 rounded-full text-xs font-semibold tracking-wide transition-colors duration-300"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-4 border-t border-slate-100 pt-5 mt-auto">
        {project.reportUrl && (
          <a
            href={project.reportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-bold text-accent hover:text-primary transition-colors py-1.5"
          >
            <ExternalLink size={14} />
            Report
          </a>
        )}
        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-primary transition-colors py-1.5 ml-auto"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
            </svg>
            GitHub
          </a>
        ) : (
          <a
            href="https://github.com/raahuleshwar"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-primary transition-colors py-1.5 ml-auto"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
            </svg>
            GitHub
          </a>
        )}
      </div>
    </motion.div>
  );
}
