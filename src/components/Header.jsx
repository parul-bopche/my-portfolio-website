// import React from 'react';

// function Header() {
//   return (
//     <header className="sticky top-0 z-50 bg-gray-900 bg-opacity-90 backdrop-filter backdrop-blur-lg text-white font-sans flex justify-between items-center px-4 py-4 md:px-8 shadow-lg">
//       <h1 className="text-2xl md:text-3xl font-bold text-blue-400">Nitesh Kumar</h1>
//       <nav className="flex gap-4 md:gap-8 text-sm md:text-lg">
//         <a 
//           href="#home" 
//           className="relative group transition-colors duration-300 hover:text-blue-400"
//         >
//           Home
//           <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300 ease-in-out"></span>
//         </a>
//         <a 
//           href="#about" 
//           className="relative group transition-colors duration-300 hover:text-blue-400"
//         >
//           About
//           <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300 ease-in-out"></span>
//         </a>
//         <a 
//           href="#projects" 
//           className="relative group transition-colors duration-300 hover:text-blue-400"
//         >
//           Projects
//           <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300 ease-in-out"></span>
//         </a>
//         <a 
//           href="#contact" 
//           className="relative group transition-colors duration-300 hover:text-blue-400"
//         >
//           Contact
//           <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300 ease-in-out"></span>
//         </a>
//       </nav>
//     </header>
//   );
// }

// export default Header;
import React from 'react';

// Accept the onHomeClick prop
function Header({ onHomeClick }) {
  return (
    <header className="sticky top-0 z-50 bg-gray-900 bg-opacity-90 backdrop-filter backdrop-blur-lg text-white font-sans flex justify-between items-center px-4 py-4 md:px-8 shadow-lg">
      <h1 className="text-2xl md:text-3xl font-bold text-blue-400">Parul Bopche</h1>
      <nav className="flex gap-4 md:gap-8 text-sm md:text-lg">
        <a 
          href="#home" 
          onClick={onHomeClick} // This will trigger the re-render
          className="relative group transition-colors duration-300 hover:text-blue-400"
        >
          Home
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300 ease-in-out"></span>
        </a>
        <a 
          href="#about" 
          className="relative group transition-colors duration-300 hover:text-blue-400"
        >
          About
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300 ease-in-out"></span>
        </a>
        <a 
          href="#projects" 
          className="relative group transition-colors duration-300 hover:text-blue-400"
        >
          Projects
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300 ease-in-out"></span>
        </a>
        <a 
          href="#contact" 
          className="relative group transition-colors duration-300 hover:text-blue-400"
        >
          Contact
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300 ease-in-out"></span>
        </a>
      </nav>
    </header>
  );
}

export default Header;