import React from "react";

export default function TransformationArc() {
  const phases = [
    {
      phase: "Phase 1",
      days: "Days 1–3",
      title: "Detox & Grounding",
      description: "Physical and emotional cleansing to begin the journey",
    },
    {
      phase: "Phase 2",
      days: "Days 4–6",
      title: "Release & Healing",
      description: "Release trauma, stress, and karmic patterns",
    },
    {
      phase: "Phase 3",
      days: "Days 7–9",
      title: "Rewiring Identity",
      description: "Discover purpose, abundance, and clarity",
    },
    {
      phase: "Phase 4",
      days: "Days 10–11",
      title: "Integration & Vision",
      description: "Anchor your life reset and vision for the future",
    },
  ];

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            11-Day Transformation Arc
          </h2>
          <p className="text-lg text-gray-600">
            A carefully structured journey of inner renewal
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {phases.map((item, index) => (
            <div key={index} className="relative group">

              {/* Hover Glow Overlay */}
              <div className="absolute inset-0 bg-linear-to-br from-blue-500 to-indigo-400 opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300" />

              <div className="relative bg-white border border-gray-200 rounded-2xl p-8 h-full flex flex-col justify-between transition-all duration-300 hover:border-blue-400">

                <div>
                  <p className="text-sm font-medium text-blue-600 mb-2">
                    {item.days}
                  </p>

                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {item.title}
                  </h3>

                  <p className="text-gray-600">
                    {item.description}
                  </p>
                </div>

                {/* Arrow Connector (Desktop) */}
                {index < phases.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 text-blue-300">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
