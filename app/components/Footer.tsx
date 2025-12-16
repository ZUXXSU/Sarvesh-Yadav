import { Github, Instagram, Linkedin, Mail, Twitter } from "lucide-react";
import { motion } from "motion/react";
import data from "../global.json";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { hero } = data; // Assuming hero contains the name and social links

  return (
    <footer className="bg-background text-foreground py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xl mb-4">{hero.name}</h3>
            <p className="text-muted-foreground text-sm">
              Data Analyst passionate about transforming data into actionable insights
              and driving business growth through analytics.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">About</a></li>
              <li><a href="#skills" className="text-muted-foreground hover:text-foreground transition-colors">Skills</a></li>
              <li><a href="#projects" className="text-muted-foreground hover:text-foreground transition-colors">Projects</a></li>
              <li><a href="#achievements" className="text-muted-foreground hover:text-foreground transition-colors">Achievements</a></li>
              <li><a href="#experience" className="text-muted-foreground hover:text-foreground transition-colors">Experience</a></li>
              <li><a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">Contact</a></li>
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="mb-4">Connect With Me</h4>
            <div className="flex gap-4">
              {hero.social.github && (
                <motion.a 
                  href={hero.social.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-accent p-3 rounded-lg hover:bg-gradient-to-r from-indigo-600 to-blue-600 transition-colors"
                  whileHover={{ scale: 1.1, y: -3 }}
                >
                  <Github className="w-5 h-5 text-black dark:text-white" />
                </motion.a>
              )}
              {hero.social.linkedin && (
                <motion.a 
                  href={hero.social.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-accent p-3 rounded-lg hover:bg-gradient-to-r from-indigo-600 to-blue-600 transition-colors"
                  whileHover={{ scale: 1.1, y: -3 }}
                >
                  <Linkedin className="w-5 h-5 text-black dark:text-white" />
                </motion.a>
              )}
              {hero.social.instagram && (
                <motion.a 
                  href={hero.social.instagram} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-accent p-3 rounded-lg hover:bg-gradient-to-r from-indigo-600 to-blue-600 transition-colors"
                  whileHover={{ scale: 1.1, y: -3 }}
                >
                  <Instagram className="w-5 h-5 text-black dark:text-white" />
                </motion.a>
              )}
              {hero.social.email && (
                <motion.a 
                  href={`mailto:${hero.social.email}`}
                  className="bg-accent p-3 rounded-lg hover:bg-gradient-to-r from-indigo-600 to-blue-600 transition-colors"
                  whileHover={{ scale: 1.1, y: -3 }}
                >
                  <Mail className="w-5 h-5 text-black dark:text-white" />
                </motion.a>
              )}
            </div>
          </motion.div>
        </div>
        
        <motion.div 
          className="border-t border-border pt-8 text-center text-muted-foreground text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p>&copy; {currentYear} {hero.name}. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
}