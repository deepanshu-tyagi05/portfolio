import React from "react";

export default function Image() {
  return (
    <div className="flex justify-center">
      <div className="bg-cyan-400 p-1 rounded-3xl overflow-hidden shadow-lg transform hover:scale-105 transition">
        <img
          src="portfolio.jpg"
          alt="Profile"
          className="rounded-3xl object-cover w-64 h-64"
        />
      </div>
    </div>
  );
}