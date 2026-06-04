import { motion } from "framer-motion";
import { User } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <User className="w-5 h-5 text-primary" />
            <h2 className="font-mono text-sm text-primary tracking-widest uppercase">
              About Me
            </h2>
          </div>

          <div className="glass rounded-xl p-8 border-glow">
            <p className="text-foreground text-lg leading-relaxed mb-4">
              A totally happy-go-lucky person. 😄
            </p>
            <p className="text-foreground text-lg leading-relaxed mb-4">
              Software Engineer and BSIT graduate specialized in bridging the
              gap between
              <span className="text-primary"> Human Workflows</span> and{" "}
              <span className="text-accent"> Computer Automation</span>.
            </p>
            <p className="text-secondary-foreground leading-relaxed mb-4">
              With a background as an Executive Assistant turned Full-Stack
              Developer, I bring a unique perspective to building functional,
              high-impact applications. I specialize in
              <span className="text-primary"> Python-based automation</span>,
              <span className="text-primary">
                {" "}
                Cloud Architecture (AWS Certified)
              </span>
              , and modern web frameworks.
            </p>
            <p className="text-secondary-foreground leading-relaxed mb-6">
              Also experienced in backend development using{" "}
              <span className="text-accent">Spring Boot</span> and{" "}
              <span className="text-accent">Django</span>, including building
              RESTful APIs and working with relational and NoSQL databases.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-border">
              {[
                { label: "Focus", value: "Frontend" },
                { label: "Location", value: "Cebu 🇵🇭" },
                { label: "Status", value: "Open to Work" },
                { label: "Education", value: "BS IT" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                    {label}
                  </p>
                  <p className="text-sm font-semibold text-foreground mt-1">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
