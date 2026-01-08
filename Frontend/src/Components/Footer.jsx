import React from "react";
import logo from "../assets/logo.png"
export default function Footer({
  onProgram,onSchedule,onPricing,onEnroll,onHome
}) {
  return (
    <footer className=" border-t border-gray-200 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          
          <div className="">
             <div className="mb-2">
               <img src={logo} onClick={onHome} alt="logo" className="h-22 cursor-pointer" />
             </div>
            <p className="text-gray-600 text-sm">
              Not a retreat. A life reset. 11 days of sacred renewal at the Sangam, Prayagraj.
            </p>
          </div>

          <div className="">
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={onProgram}  className="text-gray-600 cursor-pointer hover:text-blue-600 transition-colors">
                  Program Details
                </button>
              </li>
              <li>
                <button onClick={onSchedule}  className="text-gray-600 cursor-pointer hover:text-blue-600 transition-colors">
                  Daily Schedule
                </button>
              </li>
              <li>
                <button onClick={onPricing} className="text-gray-600 cursor-pointer hover:text-blue-600 transition-colors">
                  Pricing
                </button>
              </li>
              <li>
                <button onClick={onEnroll} className="text-gray-600 cursor-pointer hover:text-blue-600 transition-colors">
                  Enroll
                </button>
              </li>
            </ul>
          </div>

          <div className="">
            <h4 className="font-semibold mb-4">Contact</h4>
            <p className="text-sm text-gray-600 mb-2">
              <span className="block">Prayagraj, India</span>
              <span className="block">Seasonal: Jan–Mar & Oct–Dec</span>
            </p>
          </div>

        </div>

        <div className="border-t border-gray-200 pt-8 text-center text-sm text-gray-500">
          <p>© 2026 Soul Reset. All rights reserved. Limited to seekers aligned with transformative renewal.</p>
        </div>

      </div>
    </footer>
  );
}
