import React, { useState } from "react";

export default function DailyFlow() {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const schedule = [
    {
      time: "🌅 Morning (5:00 - 9:00 AM)",
      activities: [
        "Wake-up bell & herbal detox",
        "Silent Walk to Ganga",
        "Sacred Ganga Snanam",
        "Sunrise breathwork & pranayama",
        "Yogic asana flow",
        "Light sattvic breakfast",
      ],
      color: "from-orange-100 to-yellow-100 border-orange-200",
    },
    {
      time: "☀️ Mid-Morning (10:00 - 1:00 PM)",
      activities: [
        "Kriya Yoga Session",
        "Chakra & energy-body awareness",
        "Guided journaling",
        "Silence window (30-60 mins)",
      ],
      color: "from-yellow-100 to-amber-100 border-yellow-200",
    },
    {
      time: "🍛 Afternoon (1:00 - 4:00 PM)",
      activities: [
        "Ayurvedic Sattvic Lunch",
        "Rest / nap / optional spa",
        "One-on-one reflection",
        "Sacred reading / nature contemplation",
      ],
      color: "from-green-100 to-emerald-100 border-green-200",
    },
    {
      time: "🌇 Evening (4:30 - 7:30 PM)",
      activities: [
        "Gentle yoga / walking meditation",
        "Ganga aarti",
        "Group sharing circle",
        "Emotional detox practices",
        "Herbal tea & light snack",
      ],
      color: "from-blue-100 to-cyan-100 border-blue-200",
    },
    {
      time: "🌙 Night (7:30 - 9:30 PM)",
      activities: [
        "Light Dinner",
        "Night meditation / Yoga Nidra",
        "Gratitude practice",
        "Digital detox & silence",
      ],
      color: "from-indigo-100 to-purple-100 border-indigo-200",
    },
  ];

  return (
    <section id="daily-flow" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Sample Daily Flow
          </h2>
          <p className="text-lg text-gray-600">
            A harmonious rhythm designed for deep transformation
          </p>
        </div>

        <div className="space-y-4">
          {schedule.map((period, index) => (
            <div key={index}>
              <button
                onClick={() =>
                  setExpandedIndex(expandedIndex === index ? null : index)
                }
                className={`w-full bg-linear-to-r ${period.color} border rounded-xl p-6 text-left font-semibold text-lg transition-all duration-300 hover:shadow-lg`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-gray-900">{period.time}</span>

                  <svg
                    className={`w-6 h-6 transition-transform duration-300 ${
                      expandedIndex === index ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 14l-7 7m0 0l-7-7m7 7V3"
                    />
                  </svg>
                </div>
              </button>

              {expandedIndex === index && (
                <div className="mt-2 bg-white border border-gray-200 rounded-xl p-6 space-y-3">
                  {period.activities.map((activity, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className="text-blue-600 mt-1">•</span>
                      <p className="text-gray-800">{activity}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
