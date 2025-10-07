import React from "react";
import { motion } from "framer-motion";

const offers = [
  {
    id: 1,
    title: "SSC Exam Dictation Practice",
    desc: "Specially designed 10-minute passages (800 to 1000 words) at 80 WPM and 100 WPM to mirror SSC Group C & D skill tests.",
  },
  {
    id: 2,
    title: "Accuracy & Transcription Training",
    desc: "Step-by-step drills to improve shorthand outline symmetry and reduce errors under limited transcription time.",
  },
  {
    id: 3,
    title: "Speed Building Sessions",
    desc: "Progressive speed practice with structured exercises to help students gradually move from 80 WPM to higher speeds confidently.",
  },
  {
    id: 4,
    title: "Advanced Shorthand Techniques",
    desc: "Focused lessons on grammalogues, contractions, phraseography, and intersections to make note-taking faster and more efficient.",
  },
  {
    id: 5,
    title: "Personalized Mentorship",
    desc: "One-to-one guidance, performance reviews, and improvement plans tailored to each student's needs and learning pace.",
  },
  {
    id: 6,
    title: "Exam Simulation & Feedback",
    desc: "Full-length mock dictation tests under exam conditions with detailed feedback on speed, accuracy, and transcription strategy.",
  },
];

const WhatWeOffer = () => {
  return (
    <div className="bg-[#d1e3f0] py-16 px-6 ">
      <h2 className="text-center text-2xl font-bold text-gray-900 mb-12">
        What We Offer
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className="relative bg-white rounded-xl shadow-md overflow-hidden w-[280px]  mx-auto hover:shadow-xl transition"
          >
            {/* Top Animated Wave Design */}
            <motion.div
              initial={{ y: -10 }}
              animate={{ y: 0 }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse",
              }}
              className="absolute top-0 left-0 w-full"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 500 150"
                preserveAspectRatio="none"
                className="w-full h-12 text-blue-600"
              >
                <path
                  d="M0.00,49.98 C150.00,150.00 350.00,-50.00 500.00,49.98 L500.00,0.00 L0.00,0.00 Z"
                  className="fill-blue-600"
                ></path>
              </svg>
              <div className="absolute inset-0 flex justify-center items-center text-white font-bold">
                {offer.id}
              </div>
            </motion.div>

            <div className="p-6 text-center mt-10">
              <h3 className="text-lg font-semibold text-gray-900">
                {offer.title}
              </h3>
              <p className="mt-3 text-gray-600 text-sm">{offer.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhatWeOffer;
