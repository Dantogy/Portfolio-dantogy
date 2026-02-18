import { motion } from "framer-motion";
import { FolderOpen, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Purfect Match",
    description:
      "A pet-matching platform for pet owners who want to connect with others for responsible pet breeding. Users can create pet profiles, browse potential matches, and interact — like a social app for pets.",
    tags: ["React", "TypeScript", "UI/UX", "Full-Stack"],
    number: "01",
  },
  {
    title: "CIT-U Laptop Borrowing System",
    description:
      "A system to streamline the College of Computer Studies' laptop borrowing process. Tracks borrowed units, automates records, and makes borrowing and returning devices faster for staff and students.",
    tags: ["Spring Boot", "MySQL", "REST API", "React"],
    number: "02",
  },
  {
    title: "CIT-U Car Parking System",
    description:
      "A web system helping students and teachers check available parking slots on campus. Tracks vehicle entry and exit using digital sticker identification for organized, efficient parking.",
    tags: ["Web App", "Database", "Real-time", "UI Design"],
    number: "03",
  },
  {
    title: "County Web Scrapers",
    description:
      "Automated web scraping tools built to extract and process data efficiently. Demonstrates skills in automation, data handling, and backend scripting.",
    tags: ["Python", "Web Scraping", "Automation", "n8n"],
    number: "04",
  },
];

const ProjectsSection = () => {
  return (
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
            <h2 className="font-mono text-sm text-primary tracking-widest uppercase">Projects</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, idx) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass glass-hover rounded-xl p-6 border-glow group relative overflow-hidden"
              >
                {/* Project number watermark */}
                <span className="absolute top-4 right-4 font-mono text-6xl font-bold text-primary/5 group-hover:text-primary/10 transition-colors">
                  {project.number}
                </span>

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-mono text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors mt-1" />
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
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
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
