import React, { useEffect, useState } from "react";
import bg1 from "../assets/bg1.png"
import bg2 from "../assets/bg2.png"
import bg3 from "../assets/bg3.png"
import bg4 from "../assets/bg4.png"

export default function Hero() {
  const [currentSlide , setCurrentSlide] = useState(0)
   
  const imges = [
        `${bg1}`,
        `${bg2}`,
        `${bg3}`,
        `${bg4}`,
  ]
    useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % imges.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative flex flex-col items-center justify-center overflow-hidden px-2.5 py-30">

      {/* Background Image */}
      {imges.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-2000 ${
            index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
          }`}
        >
          <img
            src={slide}
             loading="lazy"
             alt="images"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/10 via-black/20 to-black/10"></div>
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10  max-w-7xl m-auto w-full text-center mt-7">

        <p className="text-blue-600 font-semibold mb-3 text-xs sm:text-sm uppercase tracking-wider">
          ✨ 11 Days of Sacred Renewal
        </p>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 leading-tight">
          Soul Reset
          <br />
          <span className="text-blue-600">2026</span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-white mb-8 max-w-2xl mx-auto leading-relaxed">
          Not a retreat. A life reset. Transform at the Sacred Confluence in Prayagraj with guided spiritual practices,
          daily Ganga rituals, and profound inner renewal.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-10">
          <button className="px-6 sm:px-8 py-3 sm:py-4 bg-blue-600 text-white rounded-full hover:shadow-lg transition-all duration-300 font-medium text-base sm:text-lg">
            Reserve Your Spot
          </button>

          <button className="px-6 sm:px-8 py-3 sm:py-4 border border-blue-600 text-blue-600 bg-white rounded-full hover:bg-blue-50 transition-all duration-300 font-medium text-base sm:text-lg">
            Learn More
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 sm:gap-6 mt-6 sm:mt-10 bg-white/50 backdrop-blur-md rounded-2xl px-4 py-3 sm:px-6 sm:py-4 max-w-xs sm:max-w-md mx-auto shadow-sm">

          <div>
            <p className="text-xl sm:text-2xl font-bold text-blue-600">11</p>
            <p className="text-[10px] sm:text-sm text-gray-700 mt-1">Days</p>
          </div>

          <div>
            <p className="text-xl sm:text-2xl font-bold text-blue-600">50</p>
            <p className="text-[10px] sm:text-sm text-gray-700 mt-1">Seekers</p>
          </div>

          <div>
            <p className="text-xl sm:text-2xl font-bold text-blue-600">∞</p>
            <p className="text-[10px] text-gray-700 mt-1">Transformation</p>
          </div>

        </div>
      </div>
    </section>
  );
}
