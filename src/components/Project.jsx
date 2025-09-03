// import React from "react";
// import { FaGithub, FaExternalLinkAlt, FaReact, FaNodeJs } from "react-icons/fa";
// import { SiTailwindcss, SiMongodb, SiExpress, SiCloudinary, SiClerk } from "react-icons/si";
// import { motion } from "framer-motion";

// const techIcons = {
//   React: <FaReact className="text-cyan-400" />,
//   "React.js": <FaReact className="text-cyan-400" />,
//   "Tailwind CSS": <SiTailwindcss className="text-sky-400" />,
//   "Node.js": <FaNodeJs className="text-green-500" />,
//   "Express.js": <SiExpress className="text-gray-300" />,
//   MongoDB: <SiMongodb className="text-green-600" />,
//   Cloudinary: <SiCloudinary className="text-blue-400" />,
//   Clerk: <SiClerk className="text-purple-400" />,
// };

// const Project = () => {
//   const projects = [
//     {
//       title: "Urban Nest – Full-Stack PG Listing Platform",
//       stack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Clerk", "Cloudinary"],
//       description: [
//         "Modern PG accommodation platform with advanced search & filtering for seamless discovery",
//         "Secure authentication using Clerk and optimized media storage with Cloudinary",
//         "Scalable RESTful APIs for property listings, user management, and bookings",
//       ],
//       github: "https://github.com/NiteshKumar254/UrbanNest",
//       live: "https://urbannest.vercel.app",
//       image: "/image.png",
//     },
//     {
//       title: "SmartQR – Smart QR Code Generator",
//       stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
//       description: [
//         "Generates dynamic & static QR codes with instant real-time preview",
//         "User accounts with QR history tracking and simple dashboard",
//         "Lightweight, responsive design optimized for mobile and desktop users",
//       ],
//       github: "https://github.com/your-repo",
//       live: "https://smartqr.vercel.app",
//       image: "/Screenshot 2025-08-26 230746.png",
//     },
//     {
//       title: "CareHub – Hospital Management System",
//       stack: ["React.js", "Tailwind CSS"],
//       description: [
//         "Streamlined hospital operations with separate modules for patients, doctors, and admins",
//         "Interactive appointment scheduling system with real-time updates",
//         "Intuitive UI for managing records, forms, and hospital workflows",
//       ],
//       github: "https://github.com/your-repo",
//       live: "https://carehub.vercel.app",
//       image: "/Screenshot 2025-08-26 231658.png",
//     },
//   ];

//   return (
//     <section id="projects" className="py-20 px-4 sm:px-8 lg:px-16 bg-gray-900 text-white">
//       <div className="max-w-6xl mx-auto text-center">
//         <motion.h2
//           className="text-3xl sm:text-4xl font-bold mb-12 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text"
//           initial={{ opacity: 0, y: -20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//         >
//           My Projects
//         </motion.h2>

//         {/* Animated Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {projects.map((project, index) => (
//             <motion.div
//               key={index}
//               className="group flex flex-col bg-gray-800 rounded-xl p-5 shadow-md relative overflow-hidden 
//                          border border-gray-700 hover:border-blue-500"
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: index * 0.2 }}
//               whileHover={{ scale: 1.05 }}
//             >
//               {/* Glow effect */}
//               <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 
//                               opacity-0 group-hover:opacity-20 transition duration-500 pointer-events-none"></div>

//               {/* Project Image */}
//               <div className="h-40 w-full overflow-hidden rounded-lg mb-4">
//                 <img
//                   src={project.image}
//                   alt={project.title}
//                   className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
//                 />
//               </div>

//               <h3 className="text-xl font-semibold mb-3 text-blue-400 group-hover:text-purple-400 transition relative z-10">
//                 {project.title}
//               </h3>

//               {/* Tech Stack */}
//               <div className="flex flex-wrap justify-center gap-2 mb-4 relative z-10">
//                 {project.stack.map((tech, i) => (
//                   <span
//                     key={i}
//                     className="flex items-center gap-1 bg-gray-700 px-2 py-1 rounded-full text-xs"
//                   >
//                     {techIcons[tech] || null}
//                     <span>{tech}</span>
//                   </span>
//                 ))}
//               </div>

//               {/* Description */}
//               <ul className="text-left list-disc list-inside space-y-1 mb-4 text-gray-300 text-sm flex-1">
//                 {project.description.map((point, i) => (
//                   <li key={i}>{point}</li>
//                 ))}
//               </ul>

//               {/* Buttons */}
//               <div className="flex justify-center gap-3 relative z-10 mt-auto">
//                 <a
//                   href={project.github}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="flex items-center gap-1 bg-gray-700 hover:bg-gray-600 px-3 py-1.5 rounded-lg text-sm transition"
//                 >
//                   <FaGithub /> Code
//                 </a>
//                 <a
//                   href={project.live}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="flex items-center gap-1 bg-blue-600 hover:bg-blue-500 px-3 py-1.5 rounded-lg text-sm transition text-white shadow"
//                 >
//                   <FaExternalLinkAlt /> Live
//                 </a>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Project;
import React from "react";
import { FaGithub, FaExternalLinkAlt, FaReact, FaNodeJs } from "react-icons/fa";
import { SiTailwindcss, SiMongodb, SiExpress, SiCloudinary, SiClerk, SiFirebase } from "react-icons/si";
import { motion } from "framer-motion";

const techIcons = {
  React: <FaReact className="text-cyan-400" />,
  "React.js": <FaReact className="text-cyan-400" />,
  "Tailwind CSS": <SiTailwindcss className="text-sky-400" />,
  "Node.js": <FaNodeJs className="text-green-500" />,
  "Express.js": <SiExpress className="text-gray-300" />,
  MongoDB: <SiMongodb className="text-green-600" />,
  Cloudinary: <SiCloudinary className="text-blue-400" />,
  Clerk: <SiClerk className="text-purple-400" />,
  Firebase: <SiFirebase className="text-yellow-400" />,
};

const Project = () => {
  const projects = [
    {
      title: "EcoManage",
      stack: ["Node.js", "Express.js", "MongoDB", "React.js", "Tailwind CSS"],
      description: [
        "Developed a full-stack waste management platform with secure user authentication and a complaint system.",
        "Leveraged REST APIs for backend services and data storage.",
        "Planned a responsive UI, which increased simulated user engagement by 15%."
      ],
      github: "https://github.com/parul-bopche/EcoManage", // Update this with the correct URL
      live: "https://ecomanage-sepia.vercel.app/", // Update this with the correct URL
      image: "Ecomanage.png", // Update this with the correct image
    },
    {
      title: "VegeSwift",
      stack: ["React.js", "Tailwind CSS", "Firebase"],
      description: [
        "Engineered a full-stack e-commerce platform for fresh produce with real-time data management.",
        "Implemented a complete user journey, from authentication to a persistent shopping cart.",
        "Created a secure admin panel, which improved product management efficiency by an estimated 30%."
      ],
      github: "https://github.com/parul-bopche/Vegeswift", // Update this with the correct URL
      live: "https://vegeswift.web.app/", // Update this with the correct URL
      image: "Vegeswift.png", // Update this with the correct image
    },
    {
      title: "LearnScape",
      stack: ["React.js", "Node.js"],
      description: [
        "Developed a full-stack study platform with a responsive UI that reduced navigation time in usability simulations.",
        "Integrated user authentication, payment gateways, and a rating system.",
        "Ensured secure transactions and collected user feedback to improve the platform."
      ],
      github: "https://github.com/parul-bopche/Learn-Scape", // Update this with the correct URL
      live: "https://studynotion-frontend.vercel.app/", // Update this with the correct URL
      image: "LearnScape.png", // Update this with the correct image
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-8 lg:px-16 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          className="text-3xl sm:text-4xl font-bold mb-12 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          My Projects
        </motion.h2>

        {/* Animated Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="group flex flex-col bg-gray-800 rounded-xl p-5 shadow-md relative overflow-hidden 
                         border border-gray-700 hover:border-blue-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 
                              opacity-0 group-hover:opacity-20 transition duration-500 pointer-events-none"></div>

              {/* Project Image */}
              <div className="h-40 w-full overflow-hidden rounded-lg mb-4">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <h3 className="text-xl font-semibold mb-3 text-blue-400 group-hover:text-purple-400 transition relative z-10">
                {project.title}
              </h3>

              {/* Tech Stack */}
              <div className="flex flex-wrap justify-center gap-2 mb-4 relative z-10">
                {project.stack.map((tech, i) => (
                  <span
                    key={i}
                    className="flex items-center gap-1 bg-gray-700 px-2 py-1 rounded-full text-xs"
                  >
                    {techIcons[tech] || null}
                    <span>{tech}</span>
                  </span>
                ))}
              </div>

              {/* Description */}
              <ul className="text-left list-disc list-inside space-y-1 mb-4 text-gray-300 text-sm flex-1">
                {project.description.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>

              {/* Buttons */}
              <div className="flex justify-center gap-3 relative z-10 mt-auto">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 bg-gray-700 hover:bg-gray-600 px-3 py-1.5 rounded-lg text-sm transition"
                >
                  <FaGithub /> Code
                </a>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 bg-blue-600 hover:bg-blue-500 px-3 py-1.5 rounded-lg text-sm transition text-white shadow"
                >
                  <FaExternalLinkAlt /> Live
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Project;