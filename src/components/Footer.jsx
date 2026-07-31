import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="py-8 bg-[#050505] border-t border-white/10 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon to-transparent opacity-50"></div>
      
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 md:mb-0 text-center md:text-left"
        >
          <a href="#home" className="text-xl font-bold font-mono text-white tracking-tighter">
            {"<M.M />"}
          </a>
          <p className="text-gray-500 text-sm mt-2">
            Designed and Developed by <span className="text-neon font-medium">Muhammed Mujthab</span>
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-500 text-sm"
        >
          &copy; {new Date().getFullYear()} All Rights Reserved.
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;