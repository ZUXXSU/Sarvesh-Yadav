import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ExternalLink, Github } from "lucide-react";
import { Badge } from "./ui/badge";
import { motion } from "motion/react";
import data from "../global.json";

export function Projects() {
  const { projects } = data;

  if (!projects || projects.length === 0) {
    return null; // Don't render if no data
  }

  return (
    <section id="projects" className="py-20 px-4 bg-gray-100 dark:bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl text-black dark:text-white mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-600 to-blue-600 mx-auto"></div>
          <p className="text-muted-foreground mt-4">A selection of my recent data analysis projects</p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={index} 
              className="group bg-card rounded-xl overflow-hidden border border-border hover:shadow-2xl transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="relative overflow-hidden h-56">
                <ImageWithFallback 
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>
              
              <div className="p-6">
                {project.title && <h3 className="text-xl text-black dark:text-white mb-3">{project.title}</h3>}
                {project.description && <p className="text-muted-foreground mb-4">{project.description}</p>}
                
                {project.tags && project.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, tagIndex) => (
                      tag && (
                        <Badge key={tagIndex} variant="secondary" className="bg-accent text-black dark:text-white">
                          {tag}
                        </Badge>
                      )
                    ))}
                  </div>
                )}
                
                {(project.link || project.github) && (
                  <div className="flex gap-4">
                    {project.link && (
                      <a href={project.link} className="text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 flex items-center gap-2 rounded-md px-3 py-1">
                        <ExternalLink className="w-4 h-4" />
                        View Project
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} className="text-muted-foreground hover:text-foreground flex items-center gap-2">
                        <Github className="w-4 h-4" />
                        Code
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}