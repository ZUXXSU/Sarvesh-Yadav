import { Progress } from "./ui/progress";
import { motion } from "motion/react";
import data from "../global.json";

export function Skills() {
  const { skills } = data;
  const { technical: technicalSkills, soft: softSkills, tools } = skills;

  if (!skills || ((!technicalSkills || technicalSkills.length === 0) && (!softSkills || softSkills.length === 0) && (!tools || tools.length === 0))) {
    return null; // Don't render if no data
  }

  return (
    <section id="skills" className="py-20 px-4 bg-accent">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl text-gray-900 dark:text-white mb-4">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-600 to-blue-600 mx-auto"></div>
        </motion.div>
        
        {((technicalSkills && technicalSkills.length > 0) || (softSkills && softSkills.length > 0) || (tools && tools.length > 0)) ? (
          <div className="grid md:grid-cols-2 gap-12">
            {technicalSkills && technicalSkills.length > 0 && (
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h3 className="text-2xl text-black dark:text-white mb-8">Technical Skills</h3>
                <div className="space-y-6">
                  {technicalSkills.map((skill, index) => (
                    (skill.name && skill.level !== undefined) ? (
                      <motion.div 
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                      >
                        <div className="flex justify-between mb-2">
                          <span className="text-muted-foreground">{skill.name}</span>
                          <span className="text-primary">{skill.level}%</span>
                        </div>
                        <Progress value={skill.level} className="h-2" />
                      </motion.div>
                    ) : null
                  ))}
                </div>
              </motion.div>
            )}
            
{(softSkills && softSkills.length > 0 || tools && tools.length > 0) && (
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl text-black dark:text-white mb-8">Soft Skills</h3>
              <div className="space-y-6">
                {softSkills.map((skill, index) => (
                  (skill.name && skill.level !== undefined) ? (
                    <motion.div 
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <div className="flex justify-between mb-2">
                        <span className="text-muted-foreground">{skill.name}</span>
                        <span className="text-primary">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} className="h-2" />
                    </motion.div>
                  ) : null
                ))}
              </div>
              
              {tools && tools.length > 0 && (
                <motion.div 
                  className="mt-12 p-6 bg-accent rounded-xl border border-border"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <h4 className="text-black dark:text-white mb-4">Tools & Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {tools.map((tool, index) => (
                      tool ? (
                        <motion.span 
                          key={index} 
                          className="px-3 py-1 bg-card text-primary rounded-full text-sm border border-border"
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          whileHover={{ scale: 1.1 }}
                        >
                          {tool}
                        </motion.span>
                      ) : null
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
          </div>
        ) : null}
      </div>
    </section>
  );
}