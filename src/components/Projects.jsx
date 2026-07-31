import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const projects = [
  {
    title: 'User Management API',
    description: 'Backend REST API using Node.js, TypeScript, PostgreSQL and MongoDB with JWT Authentication, Repository Pattern, Clean Architecture and Role-Based Authorization.',
    technologies: ['Node.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'JWT'],
    github: 'https://github.com/Mujthab2772/User-Management-RestFullApi-Clean_Architecture',
    demo: '#',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&q=80',
  },
  {
    title: 'Smart Advisor Transactions',
    description: 'A professional static website built for a client, offering services like company formation, legal drafting, translation, and visa support.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/Mujthab2772/adviser',
    demo: 'https://smartadvisortrans.com/',
    image: '/smartadvisor.png',
  },
  {
    title: 'Casen',
    description: 'A robust e-commerce web application for selling custom phone case covers. Built with Node.js, Express, EJS, and MongoDB, featuring user authentication, cart management, and MVC architecture.',
    technologies: ['Node.js', 'Express', 'MongoDB', 'EJS'],
    github: 'https://github.com/Mujthab2772/Casen',
    demo: '#',
    image: '/casen_mockup.png',
  },
  {
    title: 'OLX Clone (Full Stack)',
    description: 'A complete full-stack marketplace application allowing users to buy and sell products, featuring user authentication and product management.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/Mujthab2772/OLX-full-stack',
    demo: '#',
    image: '/olx_mockup.png',
  },
  {
    title: 'SantaVerse AI Event App',
    description: 'An AI-powered Christmas event application built for a Brototype Hackathon. Features a Gemini AI chat persona, Secret Santa generator, and gift management.',
    technologies: ['React', 'Gemini AI', 'Tailwind CSS', 'Framer Motion'],
    github: 'https://github.com/Mujthab2772/santak-oru-app',
    demo: '#',
    image: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=500&q=80',
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Featured <span className="text-neon">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-neon mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass rounded-2xl overflow-hidden group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6">
                  <a href={project.github} className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-neon hover:text-black transition-colors backdrop-blur-sm" aria-label="GitHub Repository">
                    <FiGithub size={24} />
                  </a>
                  <a href={project.demo} className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-neon hover:text-black transition-colors backdrop-blur-sm" aria-label="Live Demo">
                    <FiExternalLink size={24} />
                  </a>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-white group-hover:text-neon transition-colors">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-3">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, tIdx) => (
                    <span key={tIdx} className="text-xs font-mono text-neon bg-neon/10 px-2 py-1 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;