import React from "react";
import { Typewriter } from "react-simple-typewriter";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaGithub } from "react-icons/fa";

export default function Content() {
  return (
    <div className="text-center md:text-left">
      <h3 className="text-lg mb-2">Hello, It's Me</h3>
      <h1 className="text-4xl md:text-5xl font-bold mb-2">Deepanshu Tyagi</h1>
      <h2 className="text-2xl md:text-3xl font-semibold mb-4">
        And I'm a <span className="text-cyan-400">
          <Typewriter
            words={[ "MERN Stack","Frontend Developer" ]}
            loop={true}
            cursor
            cursorStyle="|"
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1500}
          />
        </span>
      </h2>
      <p className="text-gray-400 max-w-md mb-6">
        I am a passionate fullStack developer with experience in creating beautiful and responsive web applications.
      </p>
      <div className="flex gap-4 justify-center md:justify-start mb-6">
        <a href="https://www.facebook.com/profile.php?id=100039510037666" className="text-cyan-400 text-xl hover:text-white"><FaFacebookF /></a>
        <a href="https://x.com/Deepanshu1200" className="text-cyan-400 text-xl hover:text-white"><FaTwitter /></a>
        <a href="https://www.instagram.com/deepanshu._.tyagi/?next=%2F&hl=en" className="text-cyan-400 text-xl hover:text-white"><FaInstagram /></a>
        <a href="https://www.linkedin.com/in/deepanshu-tyagi-271541221/" className="text-cyan-400 text-xl hover:text-white"><FaLinkedinIn /></a>
         <a href="https://github.com/deepanshu-tyagi05" className="text-cyan-400 text-xl hover:text-white"><FaGithub /></a>

      </div>
      <a href="https://drive.google.com/file/d/10q5u8KkYi_KncalPSJ1PsDKw0R-uVkZQ/view?usp=sharing
" className="inline-block bg-cyan-400 text-black px-6 py-3 rounded-full font-semibold hover:bg-cyan-500 transition">Download CV</a>
    </div>
  );
}
