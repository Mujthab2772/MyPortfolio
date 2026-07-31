import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            About <span className="text-neon">Me</span>
          </h2>
          <div className="w-24 h-1 bg-neon mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass p-8 md:p-12 rounded-3xl"
          >
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              I love solving real-world problems, learning new technologies, writing clean code, and creating beautiful user experiences. My journey in web development started in 2024, and since then, I've built multiple Full Stack MERN projects.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-mono text-gray-400 mt-8">
              <div><span className="text-neon">Name:</span> Muhammed Mujthab</div>
              <div><span className="text-neon">Age:</span> 20</div>
              <div><span className="text-neon">Location:</span> Kerala, India</div>
              <div><span className="text-neon">Education:</span> Higher Secondary</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-2xl font-bold mb-6 text-white">Currently improving my knowledge in:</h3>
            <div className="flex flex-wrap gap-3">
              {[
                'System Design', 'Data Structures & Algorithms', 'TypeScript',
                'PostgreSQL', 'React Performance', 'Backend Architecture', 'Security Best Practices'
              ].map((skill, index) => (
                <span key={index} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-gray-300 hover:border-neon hover:text-neon transition-colors cursor-default">
                  • {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;