import { BarChart3, Brain, Database, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import data from "../global.json";

const iconComponents: { [key: string]: React.ReactNode } = {
  Database: <Database className="w-8 h-8" />,
  BarChart3: <BarChart3 className="w-8 h-8" />,
  Brain: <Brain className="w-8 h-8" />,
  TrendingUp: <TrendingUp className="w-8 h-8" />,
};

export function About() {
  const { about } = data;

  if (!about || ((!about.description || about.description.trim() === '') && (!about.highlights || about.highlights.length === 0))) {
    return null; // Don't render if no data
  }

    return (

      <section id="about" className="py-20 px-4 bg-gray-100 dark:bg-background">

        <div className="max-w-6xl mx-auto">

          <motion.div 

            className="text-center mb-16"

            initial={{ opacity: 0, y: 30 }}

            whileInView={{ opacity: 1, y: 0 }}

            viewport={{ once: true }}

            transition={{ duration: 0.6 }}

          >

            <h2 className="text-4xl text-black dark:text-white mb-4">About Me</h2>

            <div className="w-20 h-1 bg-gradient-to-r from-indigo-600 to-blue-600 mx-auto"></div>

          </motion.div>

          

          <motion.div 

            className="mb-12 text-center max-w-3xl mx-auto"

            initial={{ opacity: 0 }}

            whileInView={{ opacity: 1 }}

            viewport={{ once: true }}

            transition={{ duration: 0.6, delay: 0.2 }}

          >

            {about.description && about.description.trim() !== '' && (

              <p className="text-muted-foreground text-lg mb-6">

                {about.description}

              </p>

            )}

          </motion.div>

          

          {about.highlights && about.highlights.length > 0 && (

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

              {about.highlights.map((item, index) => (

                <motion.div 

                  key={index} 

                  className="text-center p-6 rounded-xl border border-border hover:border-gradient-to-r from-indigo-600 to-blue-600 hover:shadow-lg transition-all"

                  initial={{ opacity: 0, y: 30 }}

                  whileInView={{ opacity: 1, y: 0 }}

                  viewport={{ once: true }}

                  transition={{ duration: 0.5, delay: index * 0.1 }}

                  whileHover={{ y: -5 }}

                >

                  {item.icon && (

                    <div className="text-primary flex justify-center mb-4">

                      {iconComponents[item.icon]}

                    </div>

                  )}

                  {item.title && <h3 className="text-black dark:text-white mb-2">{item.title}</h3>}

                  {item.description && <p className="text-muted-foreground text-sm">{item.description}</p>}

                </motion.div>

              ))}

            </div>

          )}

        </div>
      </section>
    );
}