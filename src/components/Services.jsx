import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiLayout, FiServer, FiShoppingCart, FiCalendar, FiGlobe, FiDatabase, FiTool, FiCheckCircle, FiArrowRight } from 'react-icons/fi';

const servicesList = [
  {
    title: 'Full Stack Web Development',
    description: 'Build complete web applications using React, Node.js, Express.js, MongoDB, SQL, and REST APIs with secure authentication and responsive UI.',
    icon: <FiCode size={32} />
  },
  {
    title: 'Frontend Development',
    description: 'Create modern, responsive, fast, and interactive user interfaces using React, JavaScript, TypeScript, Tailwind CSS, and modern UI practices.',
    icon: <FiLayout size={32} />
  },
  {
    title: 'Backend Development',
    description: 'Develop scalable REST APIs, authentication systems, database architecture, file uploads, payment gateway integration, and secure server-side applications.',
    icon: <FiServer size={32} />
  },
  {
    title: 'E-Commerce Development',
    description: 'Build complete online stores with user authentication, product management, shopping cart, orders, payments, admin dashboard, coupons, offers, and inventory management.',
    icon: <FiShoppingCart size={32} />
  },
  {
    title: 'Event Management Systems',
    description: 'Develop event booking and management platforms with registrations, scheduling, ticket management, notifications, and admin controls.',
    icon: <FiCalendar size={32} />
  },
  {
    title: 'Static & Business Websites',
    description: 'Design fast, SEO-friendly websites for businesses, portfolios, agencies, restaurants, educational institutions, and personal brands.',
    icon: <FiGlobe size={32} />
  },
  {
    title: 'Database Design',
    description: 'Design and optimize MongoDB and SQL databases with efficient schemas, relationships, indexing, and clean data structures.',
    icon: <FiDatabase size={32} />
  },
  {
    title: 'Website Maintenance & Improvements',
    description: 'Fix bugs, improve performance, add new features, modernize existing websites, and optimize security and user experience.',
    icon: <FiTool size={32} />
  }
];

const features = [
  'Clean & Maintainable Code',
  'Responsive on All Devices',
  'Fast Performance',
  'Secure Authentication',
  'REST API Development',
  'Modern UI/UX',
  'Scalable Architecture',
  'Continuous Support'
];

const Services = () => {
  return (
    <section id="services" className="py-24 relative bg-black/40">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Building Digital <span className="text-neon">Solutions</span>
          </h2>
          <div className="w-24 h-1 bg-neon mx-auto rounded-full mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            I help individuals, startups, and businesses transform ideas into fast, scalable, and modern web applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-24">
          {servicesList.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass p-6 rounded-2xl hover:glass-neon group transition-all duration-300 hover:-translate-y-2 relative overflow-hidden flex flex-col h-full"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-neon/10 rounded-full blur-2xl group-hover:bg-neon/30 transition-colors"></div>
              <div className="text-neon mb-6 p-3 bg-white/5 inline-flex rounded-xl w-fit">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-white group-hover:text-neon transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed flex-grow">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl md:text-4xl font-bold mb-8">
              Why Work With <span className="text-neon">Me</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.1 }}
                  className="flex items-center space-x-3 bg-white/5 p-4 rounded-xl border border-white/5 hover:border-neon/30 transition-colors"
                >
                  <FiCheckCircle className="text-neon flex-shrink-0" size={20} />
                  <span className="text-gray-300 font-medium">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-neon p-10 rounded-3xl text-center relative overflow-hidden"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-neon/20 to-blue-500/20 blur-2xl z-0 rounded-[40px]"></div>
            <div className="relative z-10">
              <h3 className="text-3xl font-bold text-white mb-6">Let's Build Something Amazing</h3>
              <p className="text-gray-300 mb-10 leading-relaxed text-lg">
                Whether you need a business website, a custom web application, or a complete full-stack solution, I'm ready to help turn your ideas into reality.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center w-full">
                <a href="#contact" className="w-full sm:w-auto px-8 py-4 bg-neon text-black font-bold rounded-xl hover:bg-white transition-colors duration-300 flex items-center justify-center group shadow-[0_0_15px_rgba(0,240,255,0.4)]">
                  Hire Me <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="#contact" className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-white/20 hover:border-neon text-white font-bold rounded-xl transition-colors duration-300 flex items-center justify-center">
                  Contact Me
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Services;