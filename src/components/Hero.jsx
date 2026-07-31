import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiArrowRight } from 'react-icons/fi';

const roles = [
  'Full Stack Developer',
  'React Developer',
  'Backend Developer',
  'Node.js Developer',
  'Problem Solver'
];

const Hero = () => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-neon/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-blue-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/2 w-72 h-72 bg-purple-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-6 z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-lg sm:text-xl md:text-2xl font-mono text-neon mb-4">Hi, I'm</h2>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 tracking-tight leading-tight">
            Muhammed <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon to-blue-500">
              Mujthab
            </span>
          </h1>
          
          <div className="text-2xl md:text-3xl font-medium mb-8 h-10 flex items-center">
            <span className="mr-2 text-gray-400">I am a</span>
            <motion.span
              key={currentRoleIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-white font-bold"
            >
              {roles[currentRoleIndex]}
            </motion.span>
          </div>
          
          <p className="text-gray-400 max-w-lg mb-10 text-lg leading-relaxed">
            A passionate Full Stack MERN Developer who enjoys building scalable web applications with modern technologies and beautiful user experiences.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap gap-4 w-full">
            <a href="#contact" className="w-full sm:w-auto px-8 py-3 bg-neon text-black font-semibold rounded-full hover:bg-white transition-colors duration-300 shadow-[0_0_15px_rgba(0,240,255,0.4)] hover:shadow-[0_0_25px_rgba(255,255,255,0.6)] flex items-center justify-center">
              Hire Me
            </a>
            <a href="#projects" className="w-full sm:w-auto px-8 py-3 bg-transparent border-2 border-white/20 hover:border-neon rounded-full font-semibold flex items-center justify-center group transition-all duration-300">
              View Projects
              <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="/resume.pdf" download className="w-full sm:w-auto px-8 py-3 bg-transparent border-2 border-white/20 hover:border-white rounded-full font-semibold flex items-center justify-center transition-all duration-300">
              <FiDownload className="mr-2" /> Resume
            </a>
          </div>
        </motion.div>

        {/* Floating Code Snippets */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden lg:block h-[500px]"
        >
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 right-10 glass p-4 rounded-xl font-mono text-sm shadow-xl"
          >
            <span className="text-pink-500">const</span> developer = {'{'} <br/>
            &nbsp;&nbsp;name: <span className="text-green-400">'Mujthab'</span>, <br/>
            &nbsp;&nbsp;role: <span className="text-green-400">'Full Stack'</span> <br/>
            {'}'};
          </motion.div>

          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-20 left-10 glass-neon p-4 rounded-xl font-mono text-sm shadow-xl border-neon/50"
          >
            <span className="text-purple-400">import</span> React <span className="text-purple-400">from</span> <span className="text-green-400">'react'</span>;<br/>
            <span className="text-blue-400">{'<'}</span><span className="text-red-400">App</span> <span className="text-yellow-400">awesome</span>={'{true}'} <span className="text-blue-400">{'/>'}</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;