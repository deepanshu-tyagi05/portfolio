import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="py-16 px-4 max-w-4xl mx-auto">
      <h2 className="text-3xl font-semibold mb-6 text-center">Contact Me</h2>
      <p className="text-gray-400 text-lg text-center mb-6">
        I'd love to hear from you! Feel free to reach out for collaborations or just a friendly hello.
      </p>
      <div className="text-center">
        <p className="mb-2">Email: <a href="mailto:your.email@example.com" className="text-cyan-400">Tyagideepanshu5177@gmail.com</a></p>
        <p>Phone: <span className="text-cyan-400">9568157110</span></p>
      </div>
    </section>
  );
}
