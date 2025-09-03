// import React, { useState } from 'react'

// import Header from "./components/Header"
// import Body from "./components/Body"
// import About from"./components/About"
// import Project from "./components/Project"
// import Contact from "./components/Contact"



// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//     <Header/>
//     <Body/>
//     <About/>
//     <Project/>
//     <Contact/>
    

    



//     </>
//   )
// }

// export default App
import React, { useState } from 'react';
import Header from './components/Header';
import Body from './components/Body';
import About from './components/About';
import Project from './components/Project';
import Contact from './components/Contact';


function App() {
  // New state to re-trigger the Body component
  const [homeKey, setHomeKey] = useState(0);

  // Function to update the state and force a re-render
  const handleHomeClick = () => {
    setHomeKey(prevKey => prevKey + 1);
  };

  return (
    <div className="bg-gray-900 font-sans">
      {/* Pass the handler to the Header component */}
      <Header onHomeClick={handleHomeClick} />

      {/* The key prop forces the Body component to re-mount and re-run its effects */}
      <Body key={homeKey} />

      {/* Other components remain the same */}
      <About />
      <Project />
      <Contact />
  
    </div>
  );
}

export default App;