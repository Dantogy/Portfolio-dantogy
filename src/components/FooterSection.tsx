import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Facebook } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="py-16 px-6 border-t border-border">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-mono text-2xl font-bold gradient-text mb-4">Let's Connect</h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto text-sm">
            Open to freelance work in web development, automation, and web scraping. Let's build something great together.
          </p>

          <a
            href="mailto:dantogy70@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-mono text-sm font-semibold hover:opacity-90 transition-opacity box-glow mb-8"
          >
            <Mail className="w-4 h-4" />
            dantogy70@gmail.com
          </a>

          <div className="flex items-center justify-center gap-6 mt-8">
            {[
              { icon: Github, href: "https://github.com/Dantogy", label: "GitHub" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/dante-ygot-1a7203369/", label: "LinkedIn" },
              { icon: Facebook, href: "https://www.facebook.com/danTogy/", label: "Facebook" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label={label}
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>

          <p className="font-mono text-xs text-muted-foreground mt-10">
            © 2025 Dante Ygot. Built with React & TypeScript.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default FooterSection;
