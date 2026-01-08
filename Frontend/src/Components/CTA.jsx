import React from "react";

export default function CTA() {
  return (
    <section
      id="cta"
      className="py-20 md:py-28"
    >
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready for Your Reset?
        </h2>

        <p className="text-xl text-gray-600 mb-8 leading-relaxed">
          Limited to 50 participants per session. Sacred spaces fill quickly.
          Join us for a transformative journey at the Sangam.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button className="px-8 py-4 bg-blue-600 text-white rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300 font-medium text-lg">
            Reserve Your Spot Now
          </button>

          <button className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-full hover:bg-blue-50 transition-all duration-300 font-medium text-lg">
            Request More Information
          </button>
        </div>

        <p className="text-sm text-gray-500">
          Next cohorts: January 2026 & October 2026
        </p>
      </div>
    </section>
  );
}
