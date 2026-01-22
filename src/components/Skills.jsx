import React from "react";

export default function Skills() {
  const skills = ["HTML", "CSS", "JavaScript", "React","Nodejs","Expressjs","MongoDB","Bootstrap", "Tailwind CSS", "Github", "Responsive Design" ,"Basic DSA" ,"Dbms",
    "Excel"
  ];

  return (
    <section id="skills" className="py-16 px-4 max-w-6xl mx-auto">
      <h2 className="text-3xl font-semibold mb-8 text-center">My Skills</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 text-center">
        {skills.map((skill, index) => (
          <div key={index} className="bg-[#2c2c3a] p-4 rounded-lg hover:bg-cyan-400 hover:text-black transition">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}
