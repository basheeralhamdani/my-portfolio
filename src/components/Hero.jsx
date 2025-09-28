import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-scroll";

const Hero = () => {
  return (
    <section
      id="hero"
      className="h-screen flex items-center justify-center bg-dark-bg text-light-text"
    >
      <div className="text-center max-w-4xl mx-auto px-4">
        <motion.h1
          className="text-5xl md:text-7xl font-bold mb-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Basheer Ahmed Qasim
        </motion.h1>
        <motion.h2
          className="text-2xl md:text-3xl text-primary mb-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Full-Stack Developer & AI Enthusiast
        </motion.h2>
        <motion.p
          className="max-w-2xl mx-auto mb-8 text-gray-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          I build intelligent, full-stack applications that solve real-world
          problems. With expertise in Flutter, Firebase, and Python, I transform
          complex ideas into user-friendly mobile and web experiences.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <Link
            to="projects"
            smooth={true}
            duration={500}
            className="bg-primary text-white font-bold py-3 px-6 rounded-lg mr-4 hover:bg-blue-600 transition-colors cursor-pointer"
          >
            View My Work
          </Link>
          <Link
            to="contact"
            smooth={true}
            duration={500}
            className="bg-gray-700 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-600 transition-colors cursor-pointer"
          >
            Get In Touch
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
