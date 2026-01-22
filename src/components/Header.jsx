import React, { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-[#0f0f1e] p-4 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white">Portfolio<span className="text-cyan-400">.</span></h1>
        <nav className="hidden md:flex space-x-8 font-medium">
          <a href="#home" className="hover:text-cyan-400 text-cyan-400">Home</a>
          <a href="#about" className="hover:text-cyan-400">About</a>
          <a href="#skills" className="hover:text-cyan-400">Skills</a>
          <a href="#projects" className="hover:text-cyan-400">Projects</a>
          <a href="#contact" className="hover:text-cyan-400">Contact</a>
        </nav>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden mt-2 space-y-2 text-center font-medium">
          <a href="#home" className="block hover:text-cyan-400 text-cyan-400">Home</a>
          <a href="#about" className="block hover:text-cyan-400">About</a>
          <a href="#skills" className="block hover:text-cyan-400">Skills</a>
          <a href="#projects" className="block hover:text-cyan-400">Portfolio</a>
          <a href="#contact" className="block hover:text-cyan-400">Contact</a>
        </div>
      )}
    </header>
  );
}
