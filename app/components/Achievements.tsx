import { Award, TrendingUp, Users, Zap } from "lucide-react";
import { Card } from "./ui/card";
import { motion } from "motion/react";
import data from "../global.json";

const iconComponents: { [key: string]: React.ReactNode } = {
  TrendingUp: <TrendingUp className="w-8 h-8" />,
  Users: <Users className="w-8 h-8" />,
  Zap: <Zap className="w-8 h-8" />,
  Award: <Award className="w-8 h-8" />,
};

export function Achievements() {
  const { achievements } = data;
  const { stats, awards, certifications } = achievements;

  if (!achievements || ((!stats || stats.length === 0) && (!awards || awards.length === 0) && (!certifications || certifications.length === 0))) {
    return null; // Don't render if no data
  }

  return (
    <section id="achievements" className="py-20 px-4 bg-accent">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl text-gray-900 dark:text-white mb-4">Achievements & Recognition</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-600 to-blue-600 mx-auto"></div>
        </motion.div>
        
        {/* Stats Grid */}
        {stats && stats.length > 0 && (
          <div className="grid md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => (
              (stat.value || stat.label || stat.description) && (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <Card className="p-6 text-center bg-card hover:shadow-lg transition-shadow">
                    {stat.icon && (
                      <div className="text-primary flex justify-center mb-3">
                        {iconComponents[stat.icon]}
                      </div>
                    )}
                    {stat.value && <div className="text-3xl text-black dark:text-white mb-1">{stat.value}</div>}
                    {stat.label && <div className="text-black dark:text-white mb-2">{stat.label}</div>}
                    {stat.description && <div className="text-muted-foreground text-sm">{stat.description}</div>}
                  </Card>
                </motion.div>
              )
            ))}
          </div>
        )}
        
        {/* Awards and Certifications */}
        {(awards && awards.length > 0 || certifications && certifications.length > 0) && (
          <div className="grid md:grid-cols-2 gap-8">
            {awards && awards.length > 0 && (
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h3 className="text-2xl text-black dark:text-white mb-6">Awards & Honors</h3>
                <div className="space-y-4">
                  {awards.map((award, index) => (
                    (award.year || award.title || award.organization || award.description) && (
                      <motion.div 
                        key={index} 
                        className="bg-card p-6 rounded-xl border border-border hover:border-gradient-to-r from-indigo-600 to-blue-600 transition-colors"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ x: 5 }}
                      >
                        <div className="flex items-start gap-4">
                          {award.year && (
                            <div className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-3 py-1 rounded-lg text-sm shrink-0">
                              {award.year}
                            </div>
                          )}
                          <div>
                            {award.title && <h4 className="text-black dark:text-white mb-1">{award.title}</h4>}
                            {award.organization && <p className="text-black dark:text-white text-sm mb-2">{award.organization}</p>}
                            {award.description && <p className="text-muted-foreground text-sm">{award.description}</p>}
                          </div>
                        </div>
                      </motion.div>
                    )
                  ))}
                </div>
              </motion.div>
            )}
            
            {certifications && certifications.length > 0 && (
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h3 className="text-2xl text-black dark:text-white mb-6">Certifications</h3>
                <div className="bg-card p-6 rounded-xl border border-border">
                  <ul className="space-y-4">
                    {certifications.map((cert, index) => (
                      cert && (
                        <motion.li 
                          key={index} 
                          className="flex items-start gap-3"
                          initial={{ opacity: 0, x: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: index * 0.1 }}
                        >
                          <Award className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{cert}</span>
                        </motion.li>
                      )
                    ))}
                  </ul>
                </div>
                
                <motion.div 
                  className="mt-6 bg-gradient-to-r from-indigo-600 to-blue-600 text-white p-6 rounded-xl"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <h4 className="text-lg mb-2">Continuous Learning</h4>
                  <p className="text-sm opacity-90">
                    Currently pursuing advanced certifications in Machine Learning and Cloud Data Engineering
                    to stay at the forefront of data analytics innovation.
                  </p>
                </motion.div>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}