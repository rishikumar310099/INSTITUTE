import React from "react";
import { motion } from "framer-motion";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const HeroSection = () => {
  return (
    <div className="bg-[#f4f4f4] min-h-[550px] flex items-center justify-between px-32">
      {/* Left Side */}
      <div className="flex flex-col items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white shadow-md rounded-xl px-6 py-4 flex flex-col items-center"
        >
          <span className="text-xl font-semibold text-black mr-14">1200+</span>
          <p className="text-black font-sm text-base ml-5 ">Satisfied Learners</p>
        </motion.div>
      </div>

      {/* Right Side */}
      <div className="max-w-xl text-left">
        <h1 className="text-3xl font-bold text-gray-900">
          Master Stenography for SSC —
        </h1>
        <h2 className="text-xl font-semibold text-gray-800 mt-2">
          Dictation Practice at 80 WPM & 100 WPM
        </h2>
        <p className="text-black text-bold mt-4">
          Specially-designed 10-minute dictation passages and precision
          transcription training to pass SSC Stenographer Group C & D skill
          tests.
        </p>

        {/* Social Icons */}
       <div className="flex">
         <p className="text-black mt-6 ">Follow us on social media</p>
        <div className="flex gap-3 mt-6 text-blue-600 text-xl ml-5">
          {[
            { icon: FaFacebook },
            { icon: FaInstagram },
            { icon: FaTwitter },
            { icon: FaYoutube },
          ].map(({ icon: Icon }, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.3, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="cursor-pointer"
            >
              <Icon />
            </motion.div>
          ))}
        </div>
       </div>

        {/* Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-6 bg-[#3375b9] text-white px-6 py-3 rounded-full shadow-md transition"
        >
          Watch Latest YouTube Lessons
        </motion.button>
      </div>
    </div>
  );
};

export default HeroSection;
