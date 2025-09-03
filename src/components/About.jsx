import React from "react";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaJava,
} from "react-icons/fa";
import { SiTailwindcss, SiMongodb, SiExpress, SiMysql } from "react-icons/si";
import { motion } from "framer-motion";

function About() {
  return (
    <section
      id="about"
      className="py-10 px-4 sm:px-8 lg:px-16 bg-gray-900 text-white relative overflow-hidden"
    >
      {/* Gradient Background Blur Effects */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"></div>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 min-h-screen relative z-10">
        {/* Profile Image Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex-shrink-0 relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-2xl hover:scale-105 transition-transform duration-500"
        >
          <img
            src="/Screenshot 2025-05-03 120407.png"
            alt="Nitesh Kumar"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 opacity-30 transition-opacity duration-300 hover:opacity-0"></div>
        </motion.div>

        {/* Content Section */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center md:text-left"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
            About Me
          </h2>

          {/* About Me Description */}
          <p className="text-lg sm:text-xl mb-6 leading-relaxed text-gray-200 drop-shadow-md">
            Hi, I’m{" "}
            <span className="text-blue-400 font-semibold">Parul Bopche</span>, an
            aspiring{" "}
            <span className="text-purple-400 font-semibold">
              Software Developer
            </span>{" "}
            with strong expertise in the{" "}
            <span className="text-blue-400 font-semibold">MERN Stack</span>,{" "}
            <span className="text-pink-400 font-semibold">Core Java</span>, and{" "}
            <span className="text-green-400 font-semibold">
              Data Structures & Algorithms
            </span>
            .
          </p>

          <motion.ul
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="list-disc list-inside space-y-2 text-gray-300 text-base sm:text-lg mb-8"
          >
            <li className="drop-shadow-sm">
              Built responsive web apps using modern frameworks
            </li>
            <li className="drop-shadow-sm">
              Solved 300+ coding challenges improving problem-solving skills
            </li>
            <li className="drop-shadow-sm">
              Passionate about scalable systems & impactful products
            </li>
            <li className="drop-shadow-sm">
              Quick learner & analytical thinker eager to grow in tech
            </li>
          </motion.ul>

          {/* Skills Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
            {/* Frontend */}
            <motion.div
              whileHover={{ scale: 1.05, rotate: 1 }}
              className="bg-gray-800/60 backdrop-blur-md p-5 rounded-xl shadow-lg border border-gray-700 hover:border-blue-500 transition"
            >
              <h3 className="text-xl font-semibold mb-3 text-blue-400 flex items-center gap-2">
                Frontend
              </h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center gap-2">
                  <FaReact className="text-cyan-400 animate-spin-slow" /> React.js
                </li>
                <li className="flex items-center gap-2">
                  <FaHtml5 className="text-orange-500" /> HTML5
                </li>
                <li className="flex items-center gap-2">
                  <FaCss3Alt className="text-blue-500" /> CSS3
                </li>
                <li className="flex items-center gap-2">
                  <SiTailwindcss className="text-sky-400" /> Tailwind CSS
                </li>
              </ul>
            </motion.div>

            {/* Backend */}
            <motion.div
              whileHover={{ scale: 1.05, rotate: -1 }}
              className="bg-gray-800/60 backdrop-blur-md p-5 rounded-xl shadow-lg border border-gray-700 hover:border-purple-500 transition"
            >
              <h3 className="text-xl font-semibold mb-3 text-purple-400 flex items-center gap-2">
                Backend & Database
              </h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center gap-2">
                  <FaNodeJs className="text-green-500" /> Node.js
                </li>
                <li className="flex items-center gap-2">
                  <SiExpress className="text-gray-300" /> Express.js
                </li>
                <li className="flex items-center gap-2">
                  <SiMongodb className="text-green-600" /> MongoDB
                </li>
                <li className="flex items-center gap-2">
                  <SiMysql className="text-blue-400" /> MySQL
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Extra Skills */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mt-8 text-lg text-gray-300"
          >
            <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text drop-shadow-md">
              Other Skills
            </h3>
            <p className="leading-relaxed">
              <span className="text-blue-300 font-semibold">Core Java</span>,{" "}
              <span className="text-purple-300 font-semibold">DSA</span>,{" "}
              <span className="text-pink-300 font-semibold">REST APIs</span>,{" "}
              <span className="text-green-300 font-semibold">Git & GitHub</span>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
export default About;
