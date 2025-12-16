import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArrowDown, Github, Instagram, Linkedin, Mail } from "lucide-react";
import { Button } from "./ui/button";
import { motion } from "motion/react";
import data from "../global.json";

export function Hero() {
  const { hero } = data;

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 px-4">
      {(hero.name || hero.title) && (
        <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-2">
              <motion.p 
                className="text-primary"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                Hello, I'm
              </motion.p>
              {hero.name && (
                <motion.h1 
                  className="text-5xl md:text-6xl text-gray-900 dark:text-white"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                >
                  {hero.name}
                </motion.h1>
              )}
              {hero.title && (
                <motion.h2 
                  className="text-2xl md:text-3xl text-muted-foreground"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  {hero.title}
                </motion.h2>
              )}
            </div>
            
            {hero.description && (
              <motion.p 
                className="text-muted-foreground text-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                {hero.description}
              </motion.p>
            )}
            
            <motion.div 
              className="flex gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <Button className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white hover:from-indigo-700 hover:to-blue-700">
                <a href="#contact" className="flex items-center gap-2">
                  Get In Touch
                </a>
              </Button>
              <Button variant="outline">
                <a href="#projects" className="flex items-center gap-2">
                  View Projects
                </a>
              </Button>
            </motion.div>
            
            {(hero.social.linkedin || hero.social.github || hero.social.instagram || hero.social.email) && (
              <motion.div 
                className="flex gap-4 pt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                {hero.social.linkedin && (
                  <a href={hero.social.linkedin} target="_blank" rel="noopener noreferrer"
                     className="text-muted-foreground hover:text-primary transition-colors">
                    <Linkedin className="w-6 h-6" />
                  </a>
                )}
                {hero.social.github && (
                  <a href={hero.social.github} target="_blank" rel="noopener noreferrer" 
                     className="text-muted-foreground hover:text-primary transition-colors">
                    <Github className="w-6 h-6" />
                  </a>
                )}
                {hero.social.instagram && (
                  <a href={hero.social.instagram} target="_blank" rel="noopener noreferrer"
                     className="text-muted-foreground hover:text-primary transition-colors">
                    <Instagram className="w-6 h-6" />
                  </a>
                )}
                {hero.social.email && (
                  <a href={`mailto:${hero.social.email}`}
                     className="text-muted-foreground hover:text-primary transition-colors">
                    <Mail className="w-6 h-6" />
                  </a>
                )}
              </motion.div>
            )}
          </motion.div>
          
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1758876203326-016526a303a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkYXRhJTIwYW5hbHlzdHxlbnwxfHx8fDE3NjU2MjI2OTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Professional Data Analyst"
                className="w-full h-full object-cover"
              />
            </div>
            {hero.experience && hero.experience.value && (
              <motion.div 
                className="absolute -bottom-6 -right-6 bg-gradient-to-r from-indigo-600 to-blue-600 text-white p-6 rounded-xl shadow-xl"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
              >
                <p className="text-4xl">{hero.experience.value}</p>
                <p className="text-sm">{hero.experience.unit}</p>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
      
      <motion.a 
        href="#about" 
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <ArrowDown className="w-6 h-6 text-primary" />
      </motion.a>
    </section>
  );
}