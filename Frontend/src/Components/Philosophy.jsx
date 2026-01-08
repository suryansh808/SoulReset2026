import React from "react";

export default function Philosophy() {
  const promises = [
    { icon: "🧠", title: "Reset the Nervous System", desc: "Deep relaxation through proven yogic practices" },
    { icon: "✨", title: "Cleanse Emotional & Karmic Residue", desc: "Release trauma and stress with guided techniques" },
    { icon: "🔮", title: "Reprogram Identity & Purpose", desc: "Discover clarity and renewed direction" },
    { icon: "🌟", title: "Return Renewed", desc: "Mentally, emotionally, and spiritually transformed" },
  ];

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Program Philosophy
          </h2>
          <p className="text-lg text-gray-600">
            Designed for burnt-out professionals, entrepreneurs, spiritual seekers, and anyone at a life transition point
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {promises.map((promise, index) => (
            <div
              key={index}
              className="group bg-linear-to-br from-blue-50 to-blue-100/30 border border-gray-200 rounded-2xl p-8 transition-all duration-300 hover:border-blue-400"
            >
              <p className="text-4xl mb-4 transition-transform duration-300 group-hover:scale-110">
                {promise.icon}
              </p>

              <h3 className="text-xl font-bold mb-2 text-gray-900">
                {promise.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {promise.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
