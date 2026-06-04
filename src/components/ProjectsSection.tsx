import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FolderOpen,
  ExternalLink,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import purfectMatch1 from "@/assets/projects/purfect-match-1.png";
import purfectMatch2 from "@/assets/projects/purfect-match-2.png";
import purfectMatch3 from "@/assets/projects/purfect-match-3.png";
import laptopBorrowing1 from "@/assets/projects/laptop-borrowing-1.png";
import laptopBorrowing2 from "@/assets/projects/laptop-borrowing-2.png";
import laptopBorrowing3 from "@/assets/projects/laptop-borrowing-3.png";
import parkingSystem1 from "@/assets/projects/parking-system-1.png";
import parkingSystem2 from "@/assets/projects/parking-system-2.png";
import webScraping1 from "@/assets/projects/web-scraping-1.png";
import webScraping2 from "@/assets/projects/web-scraping-2.png";
import ieeeEval1 from "@/assets/projects/ieeeEval1.png";
import ieeeEval2 from "@/assets/projects/ieeeEval2.png";
import ieeeEval3 from "@/assets/projects/ieeeEval3.png";
import ieeeEval4 from "@/assets/projects/ieeeEval4.png";
import ieeeEval5 from "@/assets/projects/ieeeEval5.png";
import ieeeEval6 from "@/assets/projects/ieeeEval6.png";
import ieeeEval7 from "@/assets/projects/ieeeEval7.png";
import ieeeEval8 from "@/assets/projects/ieeeEval8.png";
import ieeeEval9 from "@/assets/projects/ieeeEval9.png";
import ieeeEval10 from "@/assets/projects/ieeeEval10.png";
import corePrompt1 from "@/assets/projects/corePrompt1.png";
import corePrompt2 from "@/assets/projects/corePrompt2.png";

const projects = [
  {
    title: "Purfect Match",
    description:
      "A pet-matching platform for pet owners who want to connect with others for responsible pet breeding. Users can create pet profiles, browse potential matches, and interact — like a social app for pets.",
    longDescription:
      "Purfect Match is a full-stack social platform designed for pet owners seeking responsible breeding connections. The app features a rich dashboard with a pet feed, user authentication with Google sign-in, messaging, notifications, and booking systems. Users can create detailed pet profiles, browse potential matches, and interact with other pet owners in a Tinder-like experience tailored for pets.",
    tags: ["React", "TypeScript", "UI/UX", "Full-Stack"],
    number: "01",
    images: [purfectMatch1, purfectMatch2, purfectMatch3],
    captions: [
      "Landing page with hero section and call-to-action",
      "Login page with email/password and Google OAuth",
      "Pet Feed dashboard with search and pet cards",
    ],
  },
  {
    title: "CIT-U Laptop Borrowing System",
    description:
      "A system to streamline the College of Computer Studies' laptop borrowing process. Tracks borrowed units, automates records, and makes borrowing and returning devices faster for staff and students.",
    longDescription:
      "Built for CIT University's College of Computer Studies, this system digitizes the entire laptop borrowing workflow. It features a step-by-step borrowing process, automated record tracking, user registration/login, and an admin panel for managing inventory. The system replaces manual logbooks with a modern web interface that handles requests, approvals, and return tracking.",
    tags: ["Spring Boot", "MySQL", "REST API", "React"],
    number: "02",
    images: [laptopBorrowing1, laptopBorrowing2, laptopBorrowing3],
    captions: [
      "About page with system overview",
      "Hero section with CTA for borrowing",
      "Step-by-step borrowing process flow",
    ],
  },
  {
    title: "CIT-U Car Parking System",
    description:
      "A web system helping students and teachers check available parking slots on campus. Tracks vehicle entry and exit using digital sticker identification for organized, efficient parking.",
    longDescription:
      "A campus parking management system for CIT University that provides real-time parking availability, digital sticker-based vehicle identification, and comprehensive entry/exit tracking. Features include user registration, login, an about page explaining the system, and a home dashboard showing parked cars, available slots, motorcycle parking, and recent entry logs with timestamps.",
    tags: ["Web App", "Database", "Real-time", "UI Design"],
    number: "03",
    images: [parkingSystem1, parkingSystem2],
    captions: [
      "Registration page and Home dashboard with parking availability",
      "Login page and About Us page",
    ],
  },
  {
    title: "County Web Scrapers",
    description:
      "Automated web scraping tools built to extract and process data efficiently. Demonstrates skills in automation, data handling, and backend scripting.",
    longDescription:
      "A suite of Python-based web scrapers designed for extracting county property and legal data across multiple US states including Arkansas, California, Florida, and Ohio. The project features a modular architecture with separate parsers, scrapers, and data enrichment pipelines. Data is output in structured JSONL format with thousands of records processed per run. Built with VS Code and automated via scheduling tools.",
    tags: ["Python", "Web Scraping", "Automation", "n8n"],
    number: "04",
    images: [webScraping1, webScraping2],
    captions: [
      "VS Code showing scraped property data in JSONL format",
      "CourtVIEW legal case data being extracted",
    ],
  },
  {
    title: "IEEE Docs Evaluator",
    description:
      "An AI-powered capstone system that automates the validation of SRS documents against IEEE 830-1998 and ISO/IEC 29148 standards, providing real-time feedback and completeness scoring.",
    longDescription:
      "The IEEE Docs Evaluator is a specialized tool designed to replace manual review processes for technical documentation. Built with a robust backend using Java and Apache Tika/PDFBox for parsing, it utilizes an AI Orchestration module integrated with Google Gemini to analyze document structure, traceability, and requirement numbering. The system features a multimodal evaluation engine that generates rubric-based grading and actionable feedback for student submissions.",
    tags: ["Java", "AI Orchestration", "Gemini API", "IEEE Standards"],
    number: "05",
    images: [
      ieeeEval1,
      ieeeEval2,
      ieeeEval3,
      ieeeEval4,
      ieeeEval5,
      ieeeEval6,
      ieeeEval7,
      ieeeEval8,
      ieeeEval9,
      ieeeEval10,
    ],
    captions: [
      "Login Page of the IEEE Docs Evaluator System no need for registration, just sign in with Google",
      "Admin Page's main dashboard",
      "AI Evaluation running and generating feedback for a student submission",
      "Student Page's main dashboard",
      "Professor's Evaluation submitted to the student from the teacher side",
      "Professor's Evaluation scrolled down to missing sections and weaknesses identified by the AI",
      "Google Docs synchronized with the Submission, Supabase Db and our system",
      "Google Docs providing email addresses with Teacher role access",
      "Google Docs providing email addresses with Student role access",
      "Students Google forms submission link linked to the system and synchronized with the database",
    ],
  },
  {
    title: "CorePrompt AI",
    description:
      "A privacy-first, local AI fitness architect designed to generate biometric-scaled workout regimens entirely on-device using an optimized Mistral-7B model.",
    longDescription:
      "CorePrompt AI functions as a localized hybrid fitness intelligence platform built for the Midterm Project. By eliminating external cloud dependencies, the system processes sensitive personal biometric data with absolute privacy. It utilizes a locally deployed Mistral-7B model to evaluate user physical metrics, fitness baselines, and scheduling goals, dynamically structuring tailored training architectures without compromising performance on consumer hardware.",
    tags: [
      "Local LLM",
      "Mistral-7B",
      "AI Prompt Engineering",
      "Fitness Architecture",
    ],
    number: "06",
    images: [corePrompt1, corePrompt2],
    captions: [
      "CorePrompt AI local inference engine parsing user biometric profiles",
      "Tailored workout generation screen running via localized Mistral-7B",
    ],
  },
];

interface ProjectModalProps {
  project: (typeof projects)[0];
  onClose: () => void;
}

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = () =>
    setCurrentImage((prev) => (prev + 1) % project.images.length);
  const prevImage = () =>
    setCurrentImage(
      (prev) => (prev - 1 + project.images.length) % project.images.length,
    );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", damping: 25 }}
        className="glass rounded-2xl border-glow max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-primary/10">
          <div>
            <span className="font-mono text-xs text-primary">
              Project {project.number}
            </span>
            <h2 className="font-mono text-xl font-bold text-foreground">
              {project.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Image Carousel */}
        <div className="relative group">
          <div className="aspect-video overflow-hidden bg-secondary/50">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentImage}
                src={project.images[currentImage]}
                alt={project.captions[currentImage]}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full object-contain"
              />
            </AnimatePresence>
          </div>

          {project.images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full glass opacity-0 group-hover:opacity-100 transition-opacity text-foreground hover:text-primary"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full glass opacity-0 group-hover:opacity-100 transition-opacity text-foreground hover:text-primary"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Caption */}
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-background/90 to-transparent">
            <p className="text-xs font-mono text-muted-foreground text-center">
              {project.captions[currentImage]}
            </p>
          </div>
        </div>

        {/* Dots */}
        {project.images.length > 1 && (
          <div className="flex justify-center gap-2 py-3">
            {project.images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImage(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === currentImage
                    ? "bg-primary w-6"
                    : "bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
        )}

        {/* Content */}
        <div className="p-6">
          <p className="text-sm text-secondary-foreground leading-relaxed mb-4">
            {project.longDescription}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-mono px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Thumbnails */}
        <div className="px-6 pb-6 grid grid-cols-3 gap-2">
          {project.images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentImage(idx)}
              className={`rounded-lg overflow-hidden border-2 transition-all ${
                idx === currentImage
                  ? "border-primary"
                  : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <img
                src={img}
                alt={project.captions[idx]}
                className="w-full h-20 object-cover"
              />
            </button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[0] | null
  >(null);

  return (
    <>
      <section id="projects" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-12">
              <FolderOpen className="w-5 h-5 text-primary" />
              <h2 className="font-mono text-sm text-primary tracking-widest uppercase">
                Projects
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {projects.map((project, idx) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass glass-hover rounded-xl overflow-hidden border-glow group relative cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                >
                  {/* Thumbnail */}
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={project.images[0]}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                  </div>

                  {/* Project number watermark */}
                  <span className="absolute top-4 right-4 font-mono text-4xl font-bold text-primary/20 group-hover:text-primary/40 transition-colors">
                    {project.number}
                  </span>

                  <div className="relative z-10 p-6 -mt-12">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-mono text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors mt-1" />
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-3 line-clamp-2">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-mono px-2 py-1 rounded bg-secondary text-secondary-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <p className="text-xs font-mono text-primary/60 mt-3">
                      Click to view {project.images.length} screenshot
                      {project.images.length > 1 ? "s" : ""} →
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default ProjectsSection;
