import React from 'react';
import { motion } from 'framer-motion';

const timeline = [
  {
    year: '2024',
    title: 'Started learning Web Development',
    description: 'Began the journey into web development, focusing on HTML, CSS, and JavaScript basics.',
  },
  {
    year: '2025',
    title: 'Built Full Stack MERN Projects',
    description: 'Developed scalable applications using MongoDB, Express, React, and Node.js.',
  },
  {
    year: '2026',
    title: 'Advanced Backend & System Design',
    description: 'Currently learning Advanced Backend architecture, System Design, TypeScript, SQL, and DSA.',
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative bg-black/20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            My <span className="text-neon">Journey</span>
          </h2>
          <div className="w-24 h-1 bg-neon mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-3xl mx-auto relative px-2 sm:px-0">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 bg-gray-800 md:-translate-x-1/2 rounded-full"></div>
          
          {timeline.map((item, idx) => (
            <div key={idx} className={`relative flex flex-col md:flex-row items-start md:items-center justify-between md:justify-normal w-full mb-8 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className="absolute left-6 md:left-1/2 top-6 md:top-auto w-4 h-4 rounded-full bg-neon shadow-[0_0_10px_#00F0FF] -translate-x-1/2 z-10"></div>

              <motion.div
                initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className="w-[calc(100%-3rem)] ml-12 md:ml-0 md:w-5/12 glass p-6 rounded-2xl hover:glass-neon transition-all duration-300"
              >
                <div className="text-neon font-mono text-lg sm:text-xl mb-2">{item.year}</div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm sm:text-base">{item.description}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;