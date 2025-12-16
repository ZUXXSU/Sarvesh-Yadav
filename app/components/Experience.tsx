import { Briefcase, Calendar } from "lucide-react";
import { motion } from "motion/react";
import data from "../global.json";

export function Experience() {
  const { experience: experiences } = data;

  if (!experiences || experiences.length === 0) {
    return null; // Don't render if no data
  }

  return (
    <section id="experience" className="py-20 px-4 bg-gray-100 dark:bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl text-black dark:text-white mb-4">Work Experience</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-600 to-blue-600 mx-auto"></div>
        </motion.div>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-border"></div>
          
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              (exp.period || exp.role || exp.company || exp.description || (exp.achievements && exp.achievements.length > 0)) && (
                <motion.div 
                  key={index} 
                  className={`relative grid md:grid-cols-2 gap-8`}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  {/* Timeline dot */}
                  <motion.div 
                    className="hidden md:block absolute left-1/2 top-0 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-full shadow-lg"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.3, type: "spring", stiffness: 200 }}
                  ></motion.div>
                  
                  {/* Content */}
                  <div className={`${index % 2 === 0 ? 'md:pr-12' : 'md:col-start-2 md:pl-12'}`}>
                    <motion.div 
                      className="bg-card p-6 rounded-xl border border-border hover:shadow-lg transition-shadow"
                      whileHover={{ scale: 1.02 }}
                    >
                      {(exp.period) && (
                        <div className={`flex items-center gap-2 text-primary mb-3`}>
                          <Calendar className="w-4 h-4" />
                          <span className="text-sm">{exp.period}</span>
                        </div>
                      )}
                      
                      {exp.role && <h3 className="text-2xl text-black dark:text-white mb-1">{exp.role}</h3>}
                      {(exp.company || exp.location) && (
                        <div className={`flex items-center gap-2 text-muted-foreground mb-4`}>
                          <Briefcase className="w-4 h-4" />
                          <span>{exp.company}{exp.company && exp.location && " • "}{exp.location}</span>
                        </div>
                      )}
                      
                      {exp.description && <p className="text-muted-foreground mb-4">{exp.description}</p>}
                      
                      {exp.achievements && exp.achievements.length > 0 && (
                        <div className="space-y-2">
                          <p className="text-sm text-black dark:text-white">Key Achievements:</p>
                          <ul className={`space-y-1`}>
                            {exp.achievements.map((achievement, achIndex) => (
                              achievement && (
                                <li key={achIndex} className="text-muted-foreground text-sm flex items-start gap-2">
                                  <span className={`text-primary`}>•</span>
                                  <span>{achievement}</span>
                                </li>
                              )
                            ))}
                          </ul>
                        </div>
                      )}
                    </motion.div>
                  </div>
                </motion.div>
              )
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}