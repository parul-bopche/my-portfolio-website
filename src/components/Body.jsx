import React, { useState, useEffect } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

function Body() {
  const textToType = "Hi, I'm Parul Bopche!";
  const roles = ["Full Stack Developer", "Problem Solver", "Tech Enthusiast"];
  const [displayText, setDisplayText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    if (isTypingComplete) return;

    const handleType = () => {
      if (displayText.length < textToType.length) {
        setDisplayText(prev => prev + textToType.charAt(displayText.length));
      } else {
        setIsTypingComplete(true);
      }
    };

    const ticker = setInterval(handleType, 50);
    return () => clearInterval(ticker);
  }, [displayText, isTypingComplete]);

  // Role Rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole(prev => (prev + 1) % roles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className='relative flex flex-col md:flex-row items-center justify-center h-screen px-4 md:px-16 overflow-hidden bg-gray-900'>
      
      {/* Background Gradient */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black opacity-75"></div>

      <div className='relative z-10 flex flex-col md:flex-row items-center justify-center text-white text-center md:text-left md:space-x-12 animate-fade-in'>
        
        {/* Left Section */}
        <div className='mb-8 md:mb-0 max-w-lg'>
          <h1 className='text-4xl sm:text-6xl font-extrabold mb-4 animate-slide-in-left'>
            {displayText}
          </h1>
          {isTypingComplete && (
            <h2 className="text-2xl sm:text-3xl font-semibold text-blue-400 mb-4 transition-all duration-500">
              {roles[currentRole]}
            </h2>
          )}
          <p className='text-lg sm:text-xl text-gray-300 mb-6 leading-relaxed'>
            I love building modern, scalable and responsive web applications using the MERN stack.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <a href="#contact">
              <button className='bg-blue-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 hover:bg-blue-700'>
                Contact Me
              </button>
            </a>
            <a href="https://drive.google.com/file/d/11HVwWzP-CLpW9oi4FY2ngEUihFyA1ppp/view?usp=drivesdk" download>
              <button className='bg-gray-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 hover:bg-gray-600'>
                Download Resume
              </button>
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex justify-center md:justify-start gap-8">
            <a href="https://www.linkedin.com/in/parul-bopche-7a9055253/" target="_blank" rel="noopener noreferrer"
              className="flex flex-col items-center text-blue-400 hover:text-blue-300 transition-transform transform hover:scale-110">
              <FaLinkedin className="text-3xl mb-1" />
              <span className="text-sm">LinkedIn</span>
            </a>
            <a href="https://github.com/parul-bopche" target="_blank" rel="noopener noreferrer"
              className="flex flex-col items-center text-gray-300 hover:text-white transition-transform transform hover:scale-110">
              <FaGithub className="text-3xl mb-1" />
              <span className="text-sm">GitHub</span>
            </a>
            <a href="https://leetcode.com/u/parulbopche24/" target="_blank" rel="noopener noreferrer"
              className="flex flex-col items-center text-orange-400 hover:text-orange-300 transition-transform transform hover:scale-110">
              <SiLeetcode className="text-3xl mb-1" />
              <span className="text-sm">LeetCode</span>
            </a>
            <a href="mailto:parulbopche0420@gmail.com"
              className="flex flex-col items-center text-red-400 hover:text-red-300 transition-transform transform hover:scale-110">
              <FaEnvelope className="text-3xl mb-1" />
              <span className="text-sm">Email</span>
            </a>
          </div>

          {/* Quick Stats */}
          <div className="mt-10 grid grid-cols-3 gap-4 text-center">
            <div>
              <h3 className="text-2xl font-bold text-blue-400">300+</h3>
              <p className="text-sm text-gray-400">DSA Problems</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-green-400">3+</h3>
              <p className="text-sm text-gray-400">Projects</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-yellow-400">1+</h3>
              <p className="text-sm text-gray-400">Internships</p>
            </div>
          </div>
        </div>

        {/* Profile Image */}
        <div className='relative group mt-6 md:mt-0'>
          <div className='absolute inset-0 bg-blue-500 rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-300'></div>
          <img 
            src="/parulP.jpg" 
            alt="Parul Bopche" 
            className="relative w-64 h-64 md:w-80 md:h-80 object-cover rounded-full border-4 border-blue-400 transform transition-all duration-500 hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
}

export default Body;
