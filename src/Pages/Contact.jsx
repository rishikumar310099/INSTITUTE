import { useState } from "react";
import { useLocation } from "react-router-dom";
import Cool from "../assets/Cool.jpg";

export default function ContactForm() {
  const [form, setForm] = useState({ fullName: "", email: "", message: "" });
  const location = useLocation(); // ✅ Get current route

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", form);
  };

  // ✅ Check if we are on home page
  const isHomePage = location.pathname === "/";

  return (
    <div
      className={`flex flex-col items-center min-h-screen bg-[#f4f4f4] py-12 w-full ${
        isHomePage ? "mt-0" : "mt-14"
      }`}
    >
      {/* Top Heading */}
      <div className="text-center mb-10">
        <h2 className="text-2xl font-bold mb-1">Do you have any question?</h2>
        <p className="text-gray-800 text-sm">
          Our team will answer all your questions
        </p>
      </div>

      {/* Main Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 w-full max-w-5xl">
        {/* Left Illustration */}
        <div className="flex justify-center items-center p-6">
          <img src={Cool} alt="Illustration" className="w-[500px]" />
        </div>

        {/* Right Form */}
        <div className="flex flex-col justify-center px-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex gap-4">
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={form.fullName}
                onChange={handleChange}
                className="w-1/2 border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 bg-[#e9ebed]"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                className="w-1/2 border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 bg-[#e9ebed]"
              />
            </div>

            <textarea
              name="message"
              placeholder="Your message..."
              value={form.message}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-3 h-40 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 bg-[#e9ebed]"
            ></textarea>

            <button
              type="submit"
              className="bg-[#3375b9] text-white rounded-full py-3 text-sm flex justify-center items-center ml-20 gap-2 transition w-[300px]"
            >
              Send Message <span className="text-xs">✈️</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
