const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');
const componentsDir = path.join(srcDir, 'components');
const contextDir = path.join(srcDir, 'context');

[srcDir, componentsDir, contextDir].forEach(dir => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

const files = {
  'src/index.css': `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer utilities {
  .glass {
    @apply bg-white/5 backdrop-blur-md border border-white/10 shadow-lg;
  }
  .glass-neon {
    @apply bg-black/40 backdrop-blur-md border border-neon/30 shadow-[0_0_15px_rgba(0,240,255,0.1)];
  }
  .text-gradient {
    @apply bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400;
  }
  .text-neon-gradient {
    @apply bg-clip-text text-transparent bg-gradient-to-r from-neon to-blue-500;
  }
}

::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: #050505;
}
::-webkit-scrollbar-thumb {
  background: #222;
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: #00F0FF;
}

.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

body {
  font-family: 'Outfit', sans-serif;
}

code, pre, .terminal-text {
  font-family: 'Fira Code', monospace;
}`,

  'src/main.jsx': `import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import { ThemeProvider } from './context/ThemeContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>,
)`,

  'src/context/ThemeContext.jsx': `import React, { createContext, useState, useEffect, useContext } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);`,

  'src/components/Preloader.jsx': `import React from 'react';
import { motion } from 'framer-motion';

const Preloader = () => {
  return (
    <div className="fixed inset-0 z-[9999] bg-dark flex flex-col items-center justify-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, yoyo: Infinity }}
        className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon to-blue-500 tracking-widest"
      >
        {"<M.M />"}
      </motion.div>
      <div className="mt-8 w-48 h-1 bg-grayDark rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="h-full bg-neon shadow-[0_0_10px_#00F0FF]"
        />
      </div>
    </div>
  );
};

export default Preloader;`,

  'src/components/MouseFollower.jsx': `import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const MouseFollower = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      if (['A', 'BUTTON'].includes(e.target.tagName) || e.target.closest('button') || e.target.closest('a')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-neon pointer-events-none z-[100] mix-blend-difference hidden md:block"
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.5 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-neon rounded-full pointer-events-none z-[100] hidden md:block shadow-[0_0_10px_#00F0FF]"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
        }}
        transition={{ type: 'tween', ease: 'backOut', duration: 0.1 }}
      />
    </>
  );
};

export default MouseFollower;`,

  'src/components/ThemeSwitcher.jsx': `import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { FiSun, FiMoon } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const ThemeSwitcher = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative w-10 h-10 rounded-full flex items-center justify-center bg-gray-200 dark:bg-grayDark text-darker dark:text-neon shadow-md hover:scale-110 transition-transform duration-300 focus:outline-none"
      aria-label="Toggle Theme"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={theme}
          initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
          transition={{ duration: 0.3 }}
        >
          {theme === 'dark' ? <FiMoon size={20} /> : <FiSun size={20} />}
        </motion.div>
      </AnimatePresence>
    </button>
  );
};

export default ThemeSwitcher;`,

  'src/components/ScrollToTop.jsx': `import React, { useState, useEffect } from 'react';
import { FiArrowUp } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = \`\${totalScroll / windowHeight}\`;
      
      setScrollProgress(scroll);

      if (totalScroll > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-8 right-8 z-50 flex items-center justify-center cursor-pointer group"
          onClick={scrollToTop}
        >
          <div className="absolute inset-0 rounded-full border-2 border-gray-300 dark:border-grayDark" />
          <svg className="absolute inset-0 w-12 h-12 -rotate-90 transform">
            <circle
              cx="24"
              cy="24"
              r="22"
              fill="none"
              stroke="#00F0FF"
              strokeWidth="2"
              strokeDasharray="138"
              strokeDashoffset={138 - (138 * scrollProgress)}
              className="transition-all duration-300 ease-out"
            />
          </svg>
          <div className="w-12 h-12 bg-white dark:bg-grayDark rounded-full flex items-center justify-center text-darker dark:text-neon shadow-lg group-hover:bg-neon group-hover:text-black transition-colors duration-300">
            <FiArrowUp size={24} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTop;`,

  'src/components/Navbar.jsx': `import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import ThemeSwitcher from './ThemeSwitcher';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Playground', href: '#playground' },
  { name: 'GitHub', href: '#github' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={\`fixed top-0 left-0 w-full z-40 transition-all duration-300 \${
        isScrolled ? 'py-3 glass-neon' : 'py-5 bg-transparent'
      }\`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#home" className="text-2xl font-bold font-mono text-neon tracking-tighter relative group">
          {"<M.M />"}
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon transition-all duration-300 group-hover:w-full"></span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-8">
          <ul className="flex space-x-4 xl:space-x-6">
            {navLinks.map((link, index) => (
              <li key={index}>
                <a
                  href={link.href}
                  className="text-sm font-medium hover:text-neon transition-colors duration-300 relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon transition-all duration-300 group-hover:w-full"></span>
                </a>
              </li>
            ))}
          </ul>
          <ThemeSwitcher />
        </nav>

        {/* Mobile Nav Toggle */}
        <div className="lg:hidden flex items-center space-x-4">
          <ThemeSwitcher />
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-2xl focus:outline-none hover:text-neon transition-colors"
          >
            {isMobileMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass-neon border-t border-white/10"
          >
            <ul className="flex flex-col py-4 px-6 space-y-4">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-lg font-medium hover:text-neon transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;`,

  'src/components/Hero.jsx': `import React, { useState, useEffect } from 'react';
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
          <h2 className="text-xl md:text-2xl font-mono text-neon mb-4">Hi, I'm</h2>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight leading-tight">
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

          <div className="flex flex-wrap gap-4">
            <a href="#contact" className="px-8 py-3 bg-neon text-black font-semibold rounded-full hover:bg-white transition-colors duration-300 shadow-[0_0_15px_rgba(0,240,255,0.4)] hover:shadow-[0_0_25px_rgba(255,255,255,0.6)]">
              Hire Me
            </a>
            <a href="#projects" className="px-8 py-3 bg-transparent border-2 border-white/20 hover:border-neon rounded-full font-semibold flex items-center group transition-all duration-300">
              View Projects
              <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="/resume.pdf" download className="px-8 py-3 bg-transparent border-2 border-white/20 hover:border-white rounded-full font-semibold flex items-center transition-all duration-300">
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

export default Hero;`,

  'src/components/About.jsx': `import React from 'react';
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
            <div className="grid grid-cols-2 gap-4 text-sm font-mono text-gray-400 mt-8">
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

export default About;`,

  'src/components/Services.jsx': `import React from 'react';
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

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-24">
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
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#contact" className="px-8 py-4 bg-neon text-black font-bold rounded-xl hover:bg-white transition-colors duration-300 flex items-center justify-center group shadow-[0_0_15px_rgba(0,240,255,0.4)]">
                  Hire Me <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="#contact" className="px-8 py-4 bg-transparent border-2 border-white/20 hover:border-neon text-white font-bold rounded-xl transition-colors duration-300 flex items-center justify-center">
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

export default Services;`,

  'src/components/Skills.jsx': `import React from 'react';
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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

export default Skills;`,

  'src/components/Projects.jsx': `import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const projects = [
  {
    title: 'MentorHub',
    description: 'Backend REST API using Node.js, TypeScript, PostgreSQL and MongoDB with JWT Authentication, Repository Pattern, Clean Architecture and Role-Based Authorization.',
    technologies: ['Node.js', 'TypeScript', 'PostgreSQL', 'MongoDB', 'JWT'],
    github: '#',
    demo: '#',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&q=80',
  },
  {
    title: 'E-Commerce Admin Panel',
    description: 'Admin dashboard with Product Management, Category Management, Coupons, Wallet, Offers and Image Upload.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
    github: '#',
    demo: '#',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&q=80',
  },
  {
    title: 'Personal Portfolio',
    description: 'A premium, modern, highly interactive personal portfolio website built with React and Framer Motion.',
    technologies: ['React', 'Tailwind CSS', 'Framer Motion'],
    github: '#',
    demo: '#',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80',
  },
  {
    title: 'Authentication System',
    description: 'A robust authentication system with JWT and Role Based Access Control.',
    technologies: ['Node.js', 'Express', 'JWT', 'MongoDB'],
    github: '#',
    demo: '#',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500&q=80',
  },
  {
    title: 'Payment Gateway Integration',
    description: 'Integration of Stripe and Razorpay payment gateways for secure transactions.',
    technologies: ['Stripe', 'Razorpay', 'Node.js', 'React'],
    github: '#',
    demo: '#',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=500&q=80',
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <a href={project.github} className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-neon hover:text-black transition-colors backdrop-blur-sm">
                    <FiGithub size={20} />
                  </a>
                  <a href={project.demo} className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-neon hover:text-black transition-colors backdrop-blur-sm">
                    <FiExternalLink size={20} />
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

export default Projects;`,

  'src/components/Experience.jsx': `import React from 'react';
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

        <div className="max-w-3xl mx-auto relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gray-800 -translate-x-1/2 rounded-full hidden md:block"></div>
          
          {timeline.map((item, idx) => (
            <div key={idx} className={\`relative flex items-center justify-between md:justify-normal w-full mb-8 \${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}\`}>
              <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-neon shadow-[0_0_10px_#00F0FF] -translate-x-1/2 z-10 hidden md:block"></div>

              <motion.div
                initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className="w-full md:w-5/12 ml-6 md:ml-0 glass p-6 rounded-2xl hover:glass-neon transition-all duration-300"
              >
                <div className="text-neon font-mono text-xl mb-2">{item.year}</div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;`,

  'src/components/Statistics.jsx': `import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { label: 'Projects Completed', value: 15 },
  { label: 'Technologies Learned', value: 20 },
  { label: 'GitHub Repositories', value: 25 },
  { label: 'Lines of Code', value: 50000, suffix: '+' },
  { label: 'Coffee Cups', value: 365 },
  { label: 'Coding Hours', value: 1200, suffix: '+' },
];

const Counter = ({ value, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-bold text-neon mb-2">
      {count}{suffix}
    </span>
  );
};

const Statistics = () => {
  return (
    <section className="py-20 relative border-y border-white/10 glass-neon overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#00F0FF 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col items-center p-4 hover:-translate-y-2 transition-transform duration-300"
            >
              <Counter value={stat.value} suffix={stat.suffix} />
              <span className="text-gray-300 font-medium text-sm md:text-base">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;`,

  'src/components/Playground.jsx': `import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Terminal from './Terminal';
import MiniGames from './MiniGames';
import { FiMonitor, FiPlayCircle, FiX } from 'react-icons/fi';

const Playground = () => {
  const [activeTab, setActiveTab] = useState('terminal');
  const [activeGame, setActiveGame] = useState(null);

  return (
    <section id="playground" className="py-24 relative bg-black/40">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Developer <span className="text-neon">Playground</span>
          </h2>
          <div className="w-24 h-1 bg-neon mx-auto rounded-full mb-8"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Interactive area! Play some mini-games or type commands in my virtual terminal.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center space-x-4 mb-8">
            <button
              onClick={() => setActiveTab('terminal')}
              className={\`flex items-center px-6 py-2 rounded-full font-semibold transition-all duration-300 \${
                activeTab === 'terminal' ? 'bg-neon text-black shadow-[0_0_15px_rgba(0,240,255,0.4)]' : 'glass text-gray-300 hover:text-white'
              }\`}
            >
              <FiMonitor className="mr-2" /> Terminal
            </button>
            <button
              onClick={() => setActiveTab('games')}
              className={\`flex items-center px-6 py-2 rounded-full font-semibold transition-all duration-300 \${
                activeTab === 'games' ? 'bg-neon text-black shadow-[0_0_15px_rgba(0,240,255,0.4)]' : 'glass text-gray-300 hover:text-white'
              }\`}
            >
              <FiPlayCircle className="mr-2" /> Mini Games
            </button>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'terminal' ? (
              <motion.div
                key="terminal"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Terminal />
              </motion.div>
            ) : (
              <motion.div
                key="games"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid sm:grid-cols-3 gap-6"
              >
                {['Memory Match', 'Rock Paper Scissors', 'Catch the Ball'].map((game, idx) => (
                  <div key={idx} className="glass p-6 rounded-2xl text-center hover:glass-neon transition-all duration-300 group">
                    <h3 className="text-xl font-bold text-white mb-4">{game}</h3>
                    <button
                      onClick={() => setActiveGame(game)}
                      className="px-6 py-2 bg-white/10 hover:bg-neon hover:text-black rounded-full text-sm font-semibold transition-colors"
                    >
                      Play Now
                    </button>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {activeGame && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="bg-grayDark w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl border border-white/10 relative"
            >
              <div className="flex justify-between items-center p-6 border-b border-white/10 bg-black/50">
                <h3 className="text-2xl font-bold text-neon">{activeGame}</h3>
                <button onClick={() => setActiveGame(null)} className="text-gray-400 hover:text-white transition-colors">
                  <FiX size={24} />
                </button>
              </div>
              <div className="p-6 h-[500px] overflow-y-auto no-scrollbar relative flex items-center justify-center">
                <MiniGames gameType={activeGame} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Playground;`,

  'src/components/Terminal.jsx': `import React, { useState, useRef, useEffect } from 'react';

const commandsInfo = {
  help: 'Available commands: about, services, skills, projects, github, contact, resume, clear',
  about: 'I am Muhammed Mujthab, a Full Stack MERN Developer from Kerala, India.',
  services: 'I build Full Stack Web Apps, E-Commerce platforms, and more. Check out the Services section!',
  skills: 'React, Node.js, Express, MongoDB, Tailwind CSS, TypeScript, PostgreSQL',
  projects: 'Check out the Projects section above to see my work!',
  github: 'https://github.com/Mujthab2772',
  contact: 'Email me at: mousinaj@gmail.com',
  resume: 'Downloading resume... (simulated)',
};

const Terminal = () => {
  const [history, setHistory] = useState([
    { type: 'output', text: 'Welcome to Mujthab\\'s terminal.' },
    { type: 'output', text: 'Type "help" to see available commands.' }
  ]);
  const [input, setInput] = useState('');
  const terminalRef = useRef(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (e) => {
    if (e.key === 'Enter') {
      const cmd = input.trim().toLowerCase();
      let response = '';

      if (cmd === 'clear') {
        setHistory([]);
        setInput('');
        return;
      }

      if (commandsInfo[cmd]) {
        response = commandsInfo[cmd];
      } else if (cmd === '') {
        response = '';
      } else {
        response = \`Command not found: \${cmd}. Type "help" for a list of commands.\`;
      }

      setHistory(prev => [
        ...prev,
        { type: 'input', text: input },
        ...(response ? [{ type: 'output', text: response }] : [])
      ]);
      setInput('');
    }
  };

  return (
    <div className="bg-[#1e1e1e] rounded-xl overflow-hidden shadow-2xl border border-gray-700 font-mono text-sm">
      <div className="bg-[#323233] px-4 py-2 flex items-center">
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <div className="mx-auto text-gray-400 text-xs">mujthab@portfolio:~</div>
      </div>
      
      <div ref={terminalRef} className="p-4 h-80 overflow-y-auto bg-opacity-90 scroll-smooth">
        {history.map((line, idx) => (
          <div key={idx} className="mb-2">
            {line.type === 'input' ? (
              <div>
                <span className="text-green-400">mujthab@portfolio</span>
                <span className="text-white">:</span>
                <span className="text-blue-400">~</span>
                <span className="text-white">$ {line.text}</span>
              </div>
            ) : (
              <div className="text-gray-300 whitespace-pre-wrap">{line.text}</div>
            )}
          </div>
        ))}
        
        <div className="flex">
          <span className="text-green-400">mujthab@portfolio</span>
          <span className="text-white">:</span>
          <span className="text-blue-400">~</span>
          <span className="text-white mr-2">$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleCommand}
            className="flex-1 bg-transparent outline-none text-white font-mono"
            autoFocus
          />
        </div>
      </div>
    </div>
  );
};

export default Terminal;`,

  'src/components/MiniGames.jsx': `import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const MemoryMatch = () => {
  const initialCards = ['A', 'B', 'C', 'D', 'A', 'B', 'C', 'D'];
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);

  useEffect(() => {
    setCards(initialCards.sort(() => Math.random() - 0.5));
  }, []);

  const handleCardClick = (index) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(index)) return;
    
    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      if (cards[newFlipped[0]] === cards[newFlipped[1]]) {
        setMatched([...matched, newFlipped[0], newFlipped[1]]);
      }
      setTimeout(() => setFlipped([]), 1000);
    }
  };

  return (
    <div className="text-center w-full">
      <div className="grid grid-cols-4 gap-4 w-64 mx-auto mb-6">
        {cards.map((card, idx) => {
          const isFlipped = flipped.includes(idx) || matched.includes(idx);
          return (
            <motion.div
              key={idx}
              onClick={() => handleCardClick(idx)}
              className={\`h-16 w-16 flex items-center justify-center text-2xl font-bold rounded-xl cursor-pointer \${
                isFlipped ? 'bg-neon text-black' : 'bg-white/10 text-transparent'
              } transition-colors\`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isFlipped ? card : '?'}
            </motion.div>
          );
        })}
      </div>
      {matched.length === cards.length && matched.length > 0 && (
        <div className="text-neon font-bold text-xl">You Won!</div>
      )}
    </div>
  );
};

const RockPaperScissors = () => {
  const choices = ['Rock', 'Paper', 'Scissors'];
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState('');

  const play = (choice) => {
    const compChoice = choices[Math.floor(Math.random() * choices.length)];
    setPlayerChoice(choice);
    setComputerChoice(compChoice);

    if (choice === compChoice) setResult('Tie!');
    else if (
      (choice === 'Rock' && compChoice === 'Scissors') ||
      (choice === 'Paper' && compChoice === 'Rock') ||
      (choice === 'Scissors' && compChoice === 'Paper')
    ) setResult('You Win!');
    else setResult('You Lose!');
  };

  return (
    <div className="text-center w-full">
      <div className="flex justify-center gap-4 mb-8">
        {choices.map(choice => (
          <button
            key={choice}
            onClick={() => play(choice)}
            className="px-6 py-3 glass hover:glass-neon hover:text-neon rounded-xl font-bold transition-all"
          >
            {choice}
          </button>
        ))}
      </div>
      {playerChoice && (
        <div className="glass p-6 rounded-xl inline-block">
          <p className="text-gray-300">You chose: <span className="text-white font-bold">{playerChoice}</span></p>
          <p className="text-gray-300 mb-4">Computer chose: <span className="text-white font-bold">{computerChoice}</span></p>
          <p className={\`text-2xl font-bold \${result.includes('Win') ? 'text-neon' : result.includes('Lose') ? 'text-red-400' : 'text-yellow-400'}\`}>
            {result}
          </p>
        </div>
      )}
    </div>
  );
};

const CatchTheBall = () => {
  const [score, setScore] = useState(0);
  const [position, setPosition] = useState({ top: '50%', left: '50%' });

  const moveBall = () => {
    setScore(score + 1);
    setPosition({
      top: \`\${Math.random() * 80 + 10}%\`,
      left: \`\${Math.random() * 80 + 10}%\`,
    });
  };

  return (
    <div className="w-full h-full relative">
      <div className="absolute top-4 left-4 text-xl font-bold text-gray-300">Score: <span className="text-neon">{score}</span></div>
      <motion.button
        animate={{ top: position.top, left: position.left }}
        transition={{ type: "spring", stiffness: 100 }}
        onClick={moveBall}
        className="absolute w-12 h-12 rounded-full bg-gradient-to-r from-neon to-purple-500 shadow-[0_0_15px_#00F0FF] transform -translate-x-1/2 -translate-y-1/2 focus:outline-none"
      />
    </div>
  );
};

const MiniGames = ({ gameType }) => {
  if (gameType === 'Memory Match') return <MemoryMatch />;
  if (gameType === 'Rock Paper Scissors') return <RockPaperScissors />;
  if (gameType === 'Catch the Ball') return <CatchTheBall />;
  return <div>Select a game</div>;
};

export default MiniGames;`,

  'src/components/GithubSection.jsx': `import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiStar, FiGitBranch, FiBookOpen } from 'react-icons/fi';

const GithubSection = () => {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGithubData = async () => {
      try {
        const userRes = await fetch('https://api.github.com/users/Mujthab2772');
        const userData = await userRes.json();
        
        const reposRes = await fetch('https://api.github.com/users/Mujthab2772/repos?sort=updated&per_page=4');
        const reposData = await reposRes.json();

        setProfile(userData);
        setRepos(reposData);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching GitHub data:", error);
        setLoading(false);
      }
    };

    fetchGithubData();
  }, []);

  return (
    <section id="github" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            My <span className="text-neon">GitHub</span>
          </h2>
          <div className="w-24 h-1 bg-neon mx-auto rounded-full"></div>
        </motion.div>

        {!loading && profile && (
          <div className="grid lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass p-8 rounded-3xl text-center lg:col-span-1 flex flex-col items-center justify-center"
            >
              <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-neon to-purple-500 mb-6 mx-auto">
                <img src={profile.avatar_url} alt="GitHub Avatar" className="w-full h-full rounded-full object-cover" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">{profile.name || profile.login}</h3>
              <p className="text-gray-400 mb-6">@{profile.login}</p>
              
              <div className="grid grid-cols-2 gap-4 w-full">
                <div className="glass-neon p-4 rounded-xl flex flex-col items-center">
                  <FiUsers className="text-neon mb-2" size={24} />
                  <span className="text-xl font-bold text-white">{profile.followers}</span>
                  <span className="text-xs text-gray-400">Followers</span>
                </div>
                <div className="glass-neon p-4 rounded-xl flex flex-col items-center">
                  <FiBookOpen className="text-neon mb-2" size={24} />
                  <span className="text-xl font-bold text-white">{profile.public_repos}</span>
                  <span className="text-xs text-gray-400">Repos</span>
                </div>
              </div>
              
              <a href={profile.html_url} target="_blank" rel="noreferrer" className="mt-8 px-6 py-2 bg-white/10 hover:bg-neon hover:text-black border border-white/20 hover:border-neon rounded-full font-semibold transition-all duration-300 w-full text-center">
                View Profile
              </a>
            </motion.div>

            <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
              {repos.length > 0 ? repos.map((repo, idx) => (
                <motion.div
                  key={repo.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass p-6 rounded-2xl hover:border-neon/50 transition-colors flex flex-col"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-bold text-white truncate mr-2">
                      <a href={repo.html_url} target="_blank" rel="noreferrer" className="hover:text-neon transition-colors">
                        {repo.name}
                      </a>
                    </h4>
                    <div className="flex gap-2 text-xs text-gray-400">
                      <span className="flex items-center"><FiStar className="mr-1" /> {repo.stargazers_count}</span>
                      <span className="flex items-center"><FiGitBranch className="mr-1" /> {repo.forks_count}</span>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm mb-4 flex-grow line-clamp-3">
                    {repo.description || 'No description available for this repository.'}
                  </p>
                  <div className="flex items-center justify-between text-xs mt-auto pt-4 border-t border-white/10">
                    <span className="text-neon font-mono">{repo.language || 'Markdown'}</span>
                    <span className="text-gray-500">Updated: {new Date(repo.updated_at).toLocaleDateString()}</span>
                  </div>
                </motion.div>
              )) : (
                <div className="col-span-2 glass p-10 rounded-2xl text-center text-gray-400">
                  Loading repositories...
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default GithubSection;`,

  'src/components/Contact.jsx': `import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin, FiDownload } from 'react-icons/fi';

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

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col justify-center space-y-8"
          >
            <a href="mailto:mousinaj@gmail.com" className="flex items-center group">
              <div className="w-14 h-14 bg-white/10 group-hover:bg-neon group-hover:text-black rounded-full flex items-center justify-center text-neon transition-all duration-300 mr-6 shadow-lg">
                <FiMail size={24} />
              </div>
              <div>
                <h4 className="text-gray-400 text-sm font-medium">Email Me</h4>
                <p className="text-lg font-bold text-white group-hover:text-neon transition-colors">mousinaj@gmail.com</p>
              </div>
            </a>
            
            <a href="tel:+917034111376" className="flex items-center group">
              <div className="w-14 h-14 bg-white/10 group-hover:bg-neon group-hover:text-black rounded-full flex items-center justify-center text-neon transition-all duration-300 mr-6 shadow-lg">
                <FiMail size={24} />
              </div>
              <div>
                <h4 className="text-gray-400 text-sm font-medium">Phone</h4>
                <p className="text-lg font-bold text-white group-hover:text-neon transition-colors">+91 7034111376</p>
              </div>
            </a>

            <a href="https://github.com/Mujthab2772" target="_blank" rel="noreferrer" className="flex items-center group">
              <div className="w-14 h-14 bg-white/10 group-hover:bg-neon group-hover:text-black rounded-full flex items-center justify-center text-neon transition-all duration-300 mr-6 shadow-lg">
                <FiGithub size={24} />
              </div>
              <div>
                <h4 className="text-gray-400 text-sm font-medium">GitHub</h4>
                <p className="text-lg font-bold text-white group-hover:text-neon transition-colors">Mujthab2772</p>
              </div>
            </a>

            <a href="https://www.linkedin.com/in/muhammedmujthab" target="_blank" rel="noreferrer" className="flex items-center group">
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

export default Contact;`,

  'src/components/Footer.jsx': `import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="py-8 bg-[#050505] border-t border-white/10 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon to-transparent opacity-50"></div>
      
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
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

export default Footer;`,

  'src/App.jsx': `import React, { useState, useEffect } from 'react';
import Preloader from './components/Preloader';
import MouseFollower from './components/MouseFollower';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Statistics from './components/Statistics';
import Playground from './components/Playground';
import GithubSection from './components/GithubSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Preloader />;
  }

  return (
    <div className="relative bg-light dark:bg-dark text-darker dark:text-light transition-colors duration-300">
      <MouseFollower />
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Services />
        <Skills />
        <Projects />
        <Experience />
        <Statistics />
        <Playground />
        <GithubSection />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;`
};

for (const [filePath, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(__dirname, filePath), content, 'utf8');
}
console.log('Successfully restored all files and added Services component!');
