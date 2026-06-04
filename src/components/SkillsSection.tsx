import { motion } from "framer-motion";
import { Zap } from "lucide-react";

const skillCategories = [
  {
    title: "🎨 Frontend & UI",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "ReactJS",
      "TypeScript",
      "Tailwind CSS",
    ],
    color: "primary" as const,
  },
  {
    title: "⚙️ Backend & Database",
    skills: [
      "Spring Boot (Java)",
      "Django (Python)",
      "REST APIs",
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Supabase",
    ],
    color: "accent" as const,
  },
  {
    title: "🤖 Automation & Tools",
    skills: [
      "n8n Workflows",
      "Web Scraping",
      "Playwright",
      "BeautifulSoup",
      "Selenium",
      "GHL",
      "Postman",
      "Render",
      "Git & GitHub",
    ],
    color: "primary" as const,
  },
  {
    title: "☁️ Cloud & DevOps",
    skills: [
      "AWS (Certified)",
      "Render",
      "Git/GitHub",
      "Agile/Scrum",
      "CI/CD Basics",
    ],
    color: "accent" as const,
  },
  {
    title: "🤖 AI & Automation",
    skills: [
      "LLM Optimization",
      "n8n",
      "Playwright",
      "Selenium",
      "Web Scraping",
      "Python Scripts",
    ],
    color: "primary" as const,
  },
  {
    title: "🧠 Languages",
    skills: ["Java", "JavaScript / TypeScript", "Python", "C", "Kotlin"],
    color: "accent" as const,
  },
  {
    title: "💡 Soft Skills",
    skills: [
      "Fast Learner",
      "Detail-oriented",
      "Team Player",
      "Adaptable",
      "Self-motivated",
    ],
    color: "primary" as const,
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-12">
            <Zap className="w-5 h-5 text-primary" />
            <h2 className="font-mono text-sm text-primary tracking-widest uppercase">
              The Arsenal
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, idx) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass glass-hover rounded-xl p-6 border-glow"
              >
                <h3 className="font-mono text-sm font-semibold mb-4 text-foreground">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`text-xs font-mono px-3 py-1.5 rounded-full ${
                        category.color === "primary"
                          ? "bg-primary/10 text-primary border border-primary/20"
                          : "bg-accent/10 text-accent border border-accent/20"
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
