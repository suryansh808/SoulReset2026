import { useState } from "react";
import { createEnquiry } from "../api/enquiry";
  import { ToastContainer, toast } from 'react-toastify';
export default function AboutEnquiry() {
  const [loading , setLoading] = useState(false)
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createEnquiry(form);

      toast.success("Your enquiry has been successfully logged. We’ll revert ASAP.");

      setForm({
        name: "",
        phone: "",
        email: "",
        message: ""
      });
      setLoading(false);
    } catch (err) {
      toast.error("Submission failed. Please retry or escalate.");
    }
  };


  return (
    <section className="px-2.5 py-17">
      <ToastContainer />
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* LEFT — ABOUT CONTENT */}
        <div className="flex flex-col justify-center">
          <h2 className="text-3xl lg:text-4xl md:text-5xl font-bold mb-6">
            About Soul Reset
          </h2>

          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            Soul Reset is a curated 11-day inner-transformation immersion hosted 
            at the sacred confluence of the Sangam, Prayagraj. Designed for 
            entrepreneurs, professionals, and seekers navigating burnout or 
            transition, the program integrates yogic science, meditation, 
            silence, breathwork, and guided reflection to reset the nervous 
            system, emotions, and identity.
          </p>

          <p className="text-lg text-gray-600 leading-relaxed">
            This is not a vacation. It is a structured reset experience 
            designed to realign your inner operating system and help you return 
            renewed mentally, emotionally, and spiritually.
          </p>
        </div>

        {/* RIGHT — ENQUIRY FORM */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-md p-8">
          <h3 className="text-2xl font-bold mb-6">
            Enquire / Book Your Spot
          </h3>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your name"
                required
              />
            </div>

            <div>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your phone"
                required
              />
            </div>

            <div>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your email"
                required
              />
            </div>

            <div>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="4"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Share your intention or enquiry"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full cursor-pointer py-3 bg-blue-600 text-white font-semibold rounded-full hover:shadow-lg hover:scale-[1.01] transition-all duration-300"
            >
              { loading ? "Submitting....." : "Submit Enquiry" }
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
