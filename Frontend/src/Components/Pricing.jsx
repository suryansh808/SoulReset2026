import { useState } from "react";
import { loadRazorpay } from "../utils/loadRazorpay";
import { createOrder, verifyOrder } from "../api/bookingApi";
import { ToastContainer, toast } from "react-toastify";
export default function Pricing() {
  const [selectedType, setSelectedType] = useState("india");
  const [showForm, setShowForm] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    foodPreference: "Sattvic (No onion & garlic)",
    arrivalDate: "",
  })
  const [loading , setLoading] = useState(false)
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCreateOrder = async (e) => {
    e.preventDefault();
    setLoading(true)
    try {
      // 1️⃣ Load Razorpay SDK
      const isLoaded = await loadRazorpay();
      if (!isLoaded) {
        toast.error("Payment SDK failed to load. Please try again.");
        return;
      }

      // 2️⃣ Validate
      if (!selectedPackage?.totalAmount) {
        toast.error("Invalid package selection");
        return;
      }

      const amount = selectedPackage.totalAmount; // NUMBER

      // 3️⃣ Create order (Axios)
      const { data: order } = await createOrder(amount);

      // 4️⃣ Razorpay options
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: "INR",
        name: "Soul Reset 2026",
        description: "11-Day Spiritual Immersion",
        order_id: order.id,

        handler: async (response) => {
          try {
            const verifyPayload = {
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,

              bookingData: {
                ...form,
                packageName: selectedPackage.name,
                amount,
              },
            };

            const { data } = await verifyOrder(verifyPayload);

            if (data.success) {
              toast.success("Payment successful! Booking confirmed.");
               handleFormCLose()
            } else {
              toast.error("Payment verification failed.");
            }
          } catch (err) {
            console.error("Verification Error:", err);
            toast.error("Verification failed. Please contact support.");
          }
        },

        modal: {
          ondismiss: () => {
            console.warn("Payment popup closed by user");
          },
        },

        prefill: {
          name: form.name,
          email: form.email,
          contact: form.phone,
        },

        // 🔴 PAYMENT FAILED (bank/auth/decline)
        error: function (err) {
          console.error("Razorpay Failure:", err);
          toast.error("Payment failed. Please try again.");
          handleFormCLose()
        },

        // 🚪 USER CLOSED CHECKOUT WITHOUT PAYING
        modal: {
          ondismiss: function () {
            toast.info("Payment cancelled");
            handleFormCLose()
          },
        },


        theme: {
          color: "#2563eb",
        },
      };

      // 5️⃣ Open Razorpay
      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error("Payment Flow Error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  const handleFormCLose = () => {
    setShowForm(false);
    setLoading(false)
    setForm({
      name: "",
      phone: "",
      email: "",
      foodPreference: "Sattvic (No onion & garlic)",
      arrivalDate: "",
    });
  };

  const pricingData = {
    india: [
      {
        name: "Twin Sharing",
        price: "₹1,25,000",
        gst: "₹26,250",
        total: "₹1,51,250",
        totalAmount: 151250, // ✅ REQUIRED
      },
      {
        name: "Single Occupancy",
        price: "₹1,55,000",
        gst: "₹32,550",
        total: "₹1,87,550",
        totalAmount: 187550,
      },
      {
        name: "Premium Riverside Tent",
        price: "₹2,00,000",
        gst: "₹42,000",
        total: "₹2,42,000",
        totalAmount: 242000,
      },
    ],
    international: [
      {
        name: "Twin Sharing",
        price: "$2,200",
        total: "$2,200",
        totalAmount: 2200,
      },
      {
        name: "Single Occupancy",
        price: "$2,600",
        total: "$2,600",
        totalAmount: 2600,
      },
      {
        name: "Premium Riverside",
        price: "$3,000",
        total: "$3,000",
        totalAmount: 3000,
      },
    ],
  };

  const includes = [
    "Stay (10 nights)",
    "All meals & detox drinks",
    "Yoga & meditation sessions",
    "Daily Ganga rituals",
    "Program kit + journal",
    "Airport transfers",
  ];

  const current = pricingData[selectedType];

  return (
    <section id="pricing" className="py-20 md:py-28">
      <ToastContainer />
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Investment in Renewal
          </h2>

          <p className="text-lg text-gray-600 mb-8">
            Choose your currency and accommodation preference
          </p>

          {/* Currency Toggle */}
          <div className="inline-flex gap-2 bg-gray-100 rounded-full p-1 mb-12">
            <button
              onClick={() => setSelectedType("india")}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedType === "india"
                  ? "bg-blue-600 text-white"
                  : "text-gray-800 hover:text-blue-600"
              }`}
            >
              India
            </button>

            <button
              onClick={() => setSelectedType("international")}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedType === "international"
                  ? "bg-blue-600 text-white"
                  : "text-gray-800 hover:text-blue-600"
              }`}
            >
              International
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {current.map((option, index) => (
            <div
              key={index}
              className={`rounded-2xl p-8 border transition-all duration-300 group hover:shadow-lg ${
                index === 2
                  ? "bg-linear-to-br from-blue-50 to-indigo-50 border-blue-300 ring-2 ring-blue-200"
                  : "bg-white border-gray-200 hover:border-blue-300"
              }`}
            >
              {index === 2 && (
                <span className="inline-block bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium mb-4">
                  Most Popular
                </span>
              )}

              <h3 className="text-xl font-bold mb-2">{option.name}</h3>

              <div className="mb-6">
                <p className="text-3xl font-bold text-blue-600">
                  {option.price}
                </p>

                {selectedType === "india" && (
                  <p className="text-sm text-gray-600 mt-1">
                    + {option.gst} GST
                  </p>
                )}

                <p className="text-lg font-semibold text-indigo-600 mt-2">
                  {option.totalAmount}
                </p>
              </div>

              <button
                onClick={() => {
                  setSelectedPackage(option);
                  setShowForm(true);
                }}
                className={`w-full cursor-pointer py-3 rounded-full font-medium transition-all duration-300 ${
                  index === 2
                    ? "bg-blue-600 text-white hover:shadow-lg hover:scale-105"
                    : "border border-blue-600 text-blue-600 hover:bg-blue-50"
                }`}
              >
                Reserve Now
              </button>
            </div>
          ))}
        </div>

        {showForm && (
          <div className="fixed inset-0 px-2.5 bg-black/50 flex items-center justify-center z-50">
              <div className="bg-white rounded-2xl p-5 max-w-md w-full">
                   <form onSubmit={handleCreateOrder}>
                <span
                  onClick={handleFormCLose}
                  className="float-right cursor-pointer"
                >
                  X
                </span>
                <h3 className="text-md lg:text-xl font-bold mb-4">
                  Complete Your Reservation
                </h3>

                <input
                  name="name"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full mb-3 border p-3 rounded-lg"
                />

                <input
                  name="phone"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={handleChange}
                   required
                  className="w-full mb-3 border p-3 rounded-lg"
                />

                <input
                  name="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full mb-3 border p-3 rounded-lg"
                />

                <select
                  name="foodPreference"
                  value={form.foodPreference}
                  onChange={handleChange}
                  required
                  className="w-full mb-3 border p-3 rounded-lg"
                >
                  <option>Sattvic (No onion & garlic)</option>
                  <option>Jain Food</option>
                  <option>Regular Vegetarian</option>
                </select>

                <input
                  type="date"
                  name="arrivalDate"
                  value={form.arrivalDate}
                  onChange={handleChange}
                  required
                  className="w-full mb-4 border p-3 rounded-lg"
                />

                <button className="w-full cursor-pointer bg-blue-600 text-white py-3 rounded-full">
                    { loading ? "Processing....." : "  Proceed to Payment"}
                </button>
                  </form>
              </div>
          </div>
        )}

        {/* Includes Section */}
        <div className="bg-white border border-gray-200 rounded-2xl p-8 md:p-12">
          <h3 className="text-2xl font-bold mb-6">What's Included</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {includes.map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-blue-600"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>

                <span className="text-gray-800">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
