import React from "react";
import { FaEnvelope, FaWhatsapp, FaLinkedin, FaCode } from "react-icons/fa";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-20 px-4 sm:px-8 lg:px-16 bg-gray-900 text-white"
    >
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-5xl sm:text-6xl font-extrabold mb-6 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent drop-shadow-lg">
          Get in Touch
        </h2>

        {/* Subtext */}
        <p className="text-xl sm:text-2xl text-gray-300 font-medium leading-relaxed max-w-3xl mx-auto drop-shadow-md mb-12">
          🚀 Feel free to reach out to me! I'm always open to discussing{" "}
          <span className="text-blue-400 font-semibold">new projects</span>,{" "}
          <span className="text-purple-400 font-semibold">creative ideas</span>,{" "}
          or{" "}
          <span className="text-pink-400 font-semibold">
            exciting opportunities
          </span>
          .
        </p>

        <div className="flex flex-col md:flex-row justify-center items-stretch gap-12">
          {/* Contact Info Section */}
          <motion.div
            className="flex-1 text-left bg-gray-800/50 p-8 rounded-xl shadow-lg backdrop-blur-md flex flex-col justify-between"
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            {/* Image at top */}
            <div className="mb-8 flex justify-center">
              <img
                src="/Screenshot 2025-08-26 234036.png"
                alt="Contact"
                className="rounded-lg shadow-md border border-gray-700"
              />
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-6 text-blue-400">
                Contact Details
              </h3>
              <ul className="space-y-5">
                <li>
                  <a
                    href="mailto:parulbopche0420@gmail.com"
                    className="flex items-center space-x-4 group"
                  >
                    <FaEnvelope className="text-gray-400 group-hover:text-blue-500 text-xl transition-colors duration-300" />
                    <span className="text-gray-300 group-hover:text-blue-500 transition-colors duration-300">
                      parulbopche0420@gmail.com
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/919340351967"
                    className="flex items-center space-x-4 group"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaWhatsapp className="text-gray-400 group-hover:text-green-500 text-xl transition-colors duration-300" />
                    <span className="text-gray-300 group-hover:text-green-500 transition-colors duration-300">
                      WhatsApp Me
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/parul-bopche-7a9055253/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-4 group"
                  >
                    <FaLinkedin className="text-gray-400 group-hover:text-blue-400 text-xl transition-colors duration-300" />
                    <span className="text-gray-300 group-hover:text-blue-400 transition-colors duration-300">
                      LinkedIn Profile
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://leetcode.com/u/parulbopche24/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-4 group"
                  >
                    <FaCode className="text-gray-400 group-hover:text-yellow-400 text-xl transition-colors duration-300" />
                    <span className="text-gray-300 group-hover:text-yellow-400 transition-colors duration-300">
                      LeetCode Profile
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Contact Form Section */}
          <motion.div
            className="flex-1 w-full max-w-md bg-gray-800/70 rounded-xl p-8 shadow-xl backdrop-blur-md flex flex-col justify-center"
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <h3 className="text-2xl font-semibold mb-6 text-blue-400">
              Send Me a Message
            </h3>
            <form action="#" method="POST" className="space-y-4">
              <div>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 bg-gray-700/80 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-200"
                  required
                />
              </div>
              <div>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-3 bg-gray-700/80 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-200"
                  required
                />
              </div>
              <div>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder="Your Message"
                  className="w-full px-4 py-3 bg-gray-700/80 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-200"
                  required
                ></textarea>
              </div>
              <motion.button
                type="submit"
                className="w-full bg-blue-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-600 hover:shadow-lg transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Send Message
              </motion.button>
            </form>
            <p className="mt-4 text-sm text-center text-gray-500">
              ⚡ Note: This form requires a backend service (like Formspree or a
              custom API) to work.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
