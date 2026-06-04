import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";

import citULogo from "../assets/schools/Cit-U logo.png";
import usjrLogo from "../assets/schools/USJR logo.png";
import dbtcLogo from "../assets/schools/DBTC logo.png";

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Work Experience */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="flex items-center gap-3 mb-12">
            <Briefcase className="w-5 h-5 text-primary" />
            <h2 className="font-mono text-sm text-primary tracking-widest uppercase">
              Experience
            </h2>
          </div>

          <div className="relative pl-8 border-l border-primary/20">
            {/* Job 0 - Current OJT */}
            <div className="mb-12 relative">
              <div className="absolute -left-[41px] top-0 w-3 h-3 rounded-full bg-primary" />
              <div className="glass rounded-xl p-6 border-glow">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <h3 className="font-mono text-base font-semibold text-foreground">
                    Web Scraper & Python Scripting Intern / Scrum Master
                  </h3>
                  <span className="text-xs font-mono text-primary">
                    Jan 2026 – Apr 2026
                  </span>
                </div>
                <p className="text-xs font-mono text-muted-foreground mb-3">
                  MetaWatt
                </p>
                <ul className="space-y-2 text-sm text-secondary-foreground">
                  <li className="flex gap-2">
                    <span className="text-primary mt-1">▹</span>
                    <span>
                      Facilitated daily stand-ups and managed tasks as{" "}
                      <b>Scrum Master</b>, utilizing Kanban boards to ensure
                      clear communication and sprint alignment within the
                      technical team.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary mt-1">▹</span>
                    <span>
                      Developed and optimized Python-based web scrapers using{" "}
                      <b>Selenium and Playwright</b> to extract property data
                      and legal records across multiple US counties.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary mt-1">▹</span>
                    <span>
                      Built modular scraping pipelines with structured{" "}
                      <b>JSONL output</b>, implementing data enrichment layers
                      and automated scheduling via <b>n8n workflows</b>.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary mt-1">▹</span>
                    <span>
                      Implemented robust error handling, rate limiting, and
                      anti-detection strategies to ensure reliable large-scale
                      data collection and normalization.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            {/* Job 1 */}
            <div className="mb-12 relative">
              <div className="absolute -left-[41px] top-0 w-3 h-3 rounded-full bg-primary" />
              <div className="glass rounded-xl p-6 border-glow">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <h3 className="font-mono text-base font-semibold text-foreground">
                    Freelance Web Developer
                  </h3>
                  <span className="text-xs font-mono text-primary">
                    Feb 2022 – Dec 2025
                  </span>
                </div>
                <p className="text-xs font-mono text-muted-foreground mb-3">
                  School Projects / Freelance
                </p>
                <ul className="space-y-2 text-sm text-secondary-foreground">
                  <li className="flex gap-2">
                    <span className="text-primary mt-1">▹</span>
                    Designed and developed responsive web applications using
                    HTML, CSS, JavaScript, ReactJS, and TypeScript
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary mt-1">▹</span>
                    Built backend services using Spring Boot and Django with
                    REST APIs and database integration
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary mt-1">▹</span>
                    Worked with MySQL, PostgreSQL, MongoDB, and Supabase for
                    data storage
                  </li>
                </ul>
              </div>
            </div>

            {/* Job 2 */}
            <div className="relative">
              <div className="absolute -left-[41px] top-0 w-3 h-3 rounded-full bg-accent" />
              <div className="glass rounded-xl p-6 border-glow">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <h3 className="font-mono text-base font-semibold text-foreground">
                    Executive Assistant
                  </h3>
                  <span className="text-xs font-mono text-accent">
                    Feb 2022 – May 2024
                  </span>
                </div>
                <p className="text-xs font-mono text-muted-foreground mb-3">
                  ENA Commercial and Printing Services
                </p>
                <ul className="space-y-2 text-sm text-secondary-foreground">
                  <li className="flex gap-2">
                    <span className="text-accent mt-1">▹</span>
                    Managed customer inquiries, coordinated orders, and ensured
                    smooth workflow across departments
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent mt-1">▹</span>
                    Handled social media management for promotions and client
                    engagement
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent mt-1">▹</span>
                    Strengthened multitasking, time management, and
                    administrative coordination skills
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-12">
            <GraduationCap className="w-5 h-5 text-primary" />
            <h2 className="font-mono text-sm text-primary tracking-widest uppercase">
              Education
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                school: "Cebu Institute of Technology – University",
                degree: "Bachelor of Science in Information Technology",
                period: "Completed",
                active: true,
                logo: citULogo,
              },
              {
                school: "University of San Jose – Recoletos",
                degree: "Senior High School – STEM Strand (Grade 11–12)",
                period: "Completed",
                active: true,
                logo: usjrLogo,
              },
              {
                school: "Don Bosco Technical College – Cebu",
                degree: "Elementary to Junior High School (Grade 1–10)",
                period: "Completed",
                active: true,
                logo: dbtcLogo,
              },
            ].map((edu) => (
              <div
                key={edu.school}
                className="glass rounded-xl p-5 border-glow flex items-start gap-4"
              >
                <div
                  className={`w-2 h-2 rounded-full mt-2 ${edu.active ? "bg-primary animate-pulse-glow" : "bg-muted-foreground/30"}`}
                />
                <img
                  src={edu.logo}
                  alt={`${edu.school} logo`}
                  className="w-10 h-10 object-contain rounded-lg bg-white/5"
                />
                <div>
                  <h3 className="font-mono text-sm font-semibold text-foreground">
                    {edu.school}
                  </h3>
                  <p className="text-sm text-muted-foreground">{edu.degree}</p>
                  <p className="text-xs font-mono text-primary/70 mt-1">
                    {edu.period}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
