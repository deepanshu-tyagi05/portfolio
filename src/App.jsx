import React from "react";
import Header from "./components/Header";

import Image from "./components/Image";
import Projects from "./components/Projects";
import About from "./components/About";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Content from "./components/Content";

export default function App() {
  return (
    <div className="min-h-screen bg-[#1a1a2e] text-white">
      <Header />
      <div className="flex items-center justify-center px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center max-w-6xl w-full">
          <Content />
          <Image />
        </div>
      </div>
      <About />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}