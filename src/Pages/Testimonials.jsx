import { useState } from "react";
import { motion } from "framer-motion";

const testimonials = [
    {
        name: "Rohit Sharma",
        role: "English Learner",
        feedback:
            "I recently completed an English course at this education center and I couldn’t be happier with my experience. The teachers were knowledgeable, experienced, and supportive. They used a variety of teaching methods to keep the lessons engaging and interactive.",
        img: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
        name: "Anjali Verma",
        role: "English Learner",
        feedback:
            "I recently completed an English course at this education center and I couldn’t be happier with my experience. The teachers were knowledgeable, experienced, and supportive. They used a variety of teaching methods to keep the lessons engaging and interactive.",
        img: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
        name: "Aman Gupta",
        role: "English Lerner",
        feedback:
            "I recently completed an English course at this education center and I couldn’t be happier with my experience. The teachers were knowledgeable, experienced, and supportive. They used a variety of teaching methods to keep the lessons engaging and interactive.",
        img: "https://randomuser.me/api/portraits/men/65.jpg",
    },
];

export default function TestimonialCarousel() {
    const [activeIndex, setActiveIndex] = useState(1); // center testimonial

    const handleCardClick = (index) => {
        setActiveIndex(index);
    };

    return (
        <div className="w-full flex flex-col justify-center items-center py-14 bg-[#f4f4f4]">
            {/* Heading */}
            <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">
                What <span className="text-[#3375b9]">Students</span> Say About Us
            </h2>

            {/* Cards */}
            <div className="relative flex gap-6 ">
                {testimonials.map((item, index) => {
                    const isActive = index === activeIndex;
                    return (
                        <motion.div
                            key={index}
                            className={`cursor-pointer rounded-2xl shadow-lg p-4 bg-white text-center w-[460px] transition-all duration-500 border border-[#3375b9] ${isActive ? "z-20 scale-110" : "z-10 scale-90 blur-sm opacity-80"
                                }`}
                            onClick={() => handleCardClick(index)}
                            whileHover={{ scale: isActive ? 1.12 : 0.95 }}
                        >
                            <img
                                src={item.img}
                                alt={item.name}
                                className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-[#3375b9]"
                            />
                            <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
                            <p className="text-sm text-gray-600">{item.role}</p>
                            <p className="text-gray-600 mt-3 text-sm">“{item.feedback}”</p>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
