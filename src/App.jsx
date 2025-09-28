import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

function App() {
  // NOTE: For the navbar to work correctly, we will add an "About" section component later,
  // or you can remove "About" from the navLinks array in Navbar.jsx
  return (
    <div className="bg-dark-bg">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="bg-gray-900 text-center py-4">
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Basheer Ahmed Qasim. All rights
          reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
