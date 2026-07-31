import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin, FiDownload } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Get In <span className="text-neon">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-neon mx-auto rounded-full mb-8"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col justify-center space-y-8"
          >
            <a href="mailto:mousinaj@gmail.com" className="flex items-center group w-full">
              <div className="w-14 h-14 bg-white/10 group-hover:bg-neon group-hover:text-black rounded-full flex items-center justify-center text-neon transition-all duration-300 mr-6 shadow-lg">
                <FiMail size={24} />
              </div>
              <div>
                <h4 className="text-gray-400 text-sm font-medium">Email Me</h4>
                <p className="text-lg font-bold text-white group-hover:text-neon transition-colors">mousinaj@gmail.com</p>
              </div>
            </a>
            
            <a href="https://wa.me/917034111376" target="_blank" rel="noreferrer" className="flex items-center group w-full">
              <div className="w-14 h-14 bg-white/10 group-hover:bg-[#25D366] group-hover:text-white rounded-full flex items-center justify-center text-neon transition-all duration-300 mr-6 shadow-lg">
                <FaWhatsapp size={24} />
              </div>
              <div>
                <h4 className="text-gray-400 text-sm font-medium">WhatsApp</h4>
                <p className="text-lg font-bold text-white group-hover:text-[#25D366] transition-colors">+91 7034111376</p>
              </div>
            </a>

            <a href="https://github.com/Mujthab2772" target="_blank" rel="noreferrer" className="flex items-center group w-full">
              <div className="w-14 h-14 bg-white/10 group-hover:bg-neon group-hover:text-black rounded-full flex items-center justify-center text-neon transition-all duration-300 mr-6 shadow-lg">
                <FiGithub size={24} />
              </div>
              <div>
                <h4 className="text-gray-400 text-sm font-medium">GitHub</h4>
                <p className="text-lg font-bold text-white group-hover:text-neon transition-colors">Mujthab2772</p>
              </div>
            </a>

            <a href="https://www.linkedin.com/in/muhammedmujthab" target="_blank" rel="noreferrer" className="flex items-center group w-full">
              <div className="w-14 h-14 bg-white/10 group-hover:bg-neon group-hover:text-black rounded-full flex items-center justify-center text-neon transition-all duration-300 mr-6 shadow-lg">
                <FiLinkedin size={24} />
              </div>
              <div>
                <h4 className="text-gray-400 text-sm font-medium">LinkedIn</h4>
                <p className="text-lg font-bold text-white group-hover:text-neon transition-colors">muhammedmujthab</p>
              </div>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-neon p-8 rounded-3xl flex flex-col justify-center items-center text-center"
          >
            <h3 className="text-2xl font-bold text-white mb-4">Need a Developer?</h3>
            <p className="text-gray-400 mb-8">
              I am available for freelance work and full-time positions. Let's build something amazing together.
            </p>
            <a href="mailto:mousinaj@gmail.com" className="w-full py-4 bg-neon text-black font-bold rounded-xl hover:bg-white transition-colors duration-300 mb-4 flex items-center justify-center">
              <FiMail className="mr-2" /> Say Hello
            </a>
            <a href="/resume.pdf" download className="w-full py-4 bg-transparent border border-white/20 hover:border-neon text-white font-bold rounded-xl transition-colors duration-300 flex items-center justify-center">
              <FiDownload className="mr-2" /> Download Resume
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;