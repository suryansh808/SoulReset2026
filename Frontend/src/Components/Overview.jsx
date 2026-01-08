import React from "react";

export default function Overview() {
  const details = [
    { label: "Location", value: "Prayagraj, India" },
    { label: "Duration", value: "10 Nights / 11 Days" },
    { label: "Cohort Size", value: "Only 50 Participants" },
    { label: "Seasons", value: "Jan–Mar & Oct–Dec" },
  ];

  return (
    <section id="overview" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Program Essentials
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Carefully designed for profound transformation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {details.map((detail, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 hover:border-blue-300"
            >
              <p className="text-sm font-medium text-blue-600 mb-3">
                {detail.label}
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {detail.value}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
