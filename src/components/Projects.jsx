import React from "react";

export default function Projects() {
  const projectData = [
    { name: "Portfolio Website", description: "A personal portfolio built with React", link: "https://deepanshutyagiportfolio.netlify.app/" },
     { name: "Newspanda", description: "React news app using live News API integration.", link: "https://news-panda.netlify.app/" },
      { name: "A1 Ice Cream", description: "Developed and hosted an Ice Cream Ordering Web App using React.js with smooth UI/UX.", link: "https://youra1icecream.netlify.app/" },
    { name: "passop", description: "React frontend with API integration for password management.", link: "https://effortless-dusk-359d15.netlify.app/" },
      { name: "Bromate", description: "Automates daily tasks and controls hardware using simple voice commands..", link: "https://bromate.netlify.app/" },
       { name: "Word-twist", description: "Text utility app for case conversion, analysis, and cleanup.", link: "https://wordtwist.netlify.app/" },
    { name: "ReactTodo", description: "React ToDo app with CRUD API integration.", link: "https://markedtodo.netlify.app/" },
   
    { name: "Techfusion", description: "Modern tech blog frontend using React.", link: "https://blogtechfusion.netlify.app/" }
  ];

  return (
    <section id="projects" className="py-16 bg-[#1a1a2e] text-white px-4">
      <h2 className="text-3xl font-semibold mb-8 text-center">My Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {projectData.map((project, index) => (
          <div key={index} className="bg-[#2c2c3a] p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">{project.name}</h3>
            <p className="text-gray-400 mb-4">{project.description}</p>
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-block bg-cyan-400 text-black px-4 py-2 rounded hover:bg-cyan-500 transition ">Live Demo</a>
          </div>
        ))}
      </div>
    </section>
  );
}
