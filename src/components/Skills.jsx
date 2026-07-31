import React from 'react';
import { motion } from 'framer-motion';

const skillsCategories = [
  {
    title: 'Frontend',
    skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React', 'Tailwind CSS', 'Redux Toolkit', 'React Router']
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'REST API']
  },
  {
    title: 'Database',
    skills: ['MongoDB', 'SQL']
  },
  {
    title: 'Authentication',
    skills: ['JWT', 'Role Based Authentication']
  },
  {
    title: 'Other Skills',
    skills: ['Git', 'GitHub', 'Cloudinary', 'Payment Gateway Integration', 'API Integration', 'Responsive Design', 'MVC Architecture']
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative bg-black/20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Technical <span className="text-neon">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-neon mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {skillsCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass p-6 rounded-2xl hover:glass-neon transition-all duration-300 group"
            >
              <h3 className="text-xl font-bold mb-6 text-white group-hover:text-neon transition-colors">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-3 py-1 bg-white/5 rounded-md text-sm text-gray-300 border border-transparent group-hover:border-neon/30 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;