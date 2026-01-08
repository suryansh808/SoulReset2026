import { useState, useEffect } from "react";
import logo from "../assets/logo.png";

export default function Header({ onHome, onProgram, onSchedule, onPricing, onEnroll }) {

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-99 transition-all duration-300`}
    >
      <div className="container m-auto w-full sm:rounded-xl lg:rounded-2xl lg:mt-2 bg-[#ffffff91] backdrop-blur-md shadow-lg">
        <div className="px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between py-2">
            <div className="text-2xl font-bold text-blue-600">
              <img onClick={onHome} src={logo} alt="logo" className="h-8 lg:h-16 cursor-pointer" />
            </div>

            <div className="hidden md:flex items-center gap-8 text-sm">
              <button
                onClick={onProgram}
                className="hover:text-blue-600 cursor-pointer transition-colors duration-300"
              >
                Program
              </button>
              <button
                onClick={onSchedule}
                className="hover:text-blue-600 cursor-pointer transition-colors duration-300"
              >
                Schedule
              </button>
              <button
                onClick={onPricing}
                className="hover:text-blue-600 cursor-pointer transition-colors duration-300"
              >
                Pricing
              </button>
              <button
                onClick={onEnroll}
                className="hover:text-blue-600 cursor-pointer transition-colors duration-300"
              >
                Enroll
              </button>
            </div>

            <button   onClick={onPricing} className="hidden lg:flex px-6 py-2 bg-blue-600 cursor-pointer text-white rounded-full hover:opacity-90 transition-opacity duration-300 lg:text-sm text-xs font-medium">
              Book Now
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
