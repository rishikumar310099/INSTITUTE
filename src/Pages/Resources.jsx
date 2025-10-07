import React, { useState } from "react";
import { FaDownload } from "react-icons/fa";
import { useLocation } from "react-router-dom"; // 👈 import this
import Footer from "../Component/Footer";

const initialResources = [
  {
    title: "English Grammar Guide",
    subTitle: "Free latest resource",
    file: "/resources/English_Grammar_Guide.pdf",
    img: "https://images.unsplash.com/photo-1509266272358-7701da638078?w=600&auto=format&fit=crop&q=60",
  },
  {
    title: "Vocabulary Builder",
    subTitle: "Free latest resource",
    file: "/resources/Vocabulary_Build.pdf",
    img: "https://images.unsplash.com/photo-1509266272358-7701da638078?w=600&auto=format&fit=crop&q=60",
  },
  {
    title: "Writing Tips",
    subTitle: "Free latest resource",
    file: "/resources/Writing_Tips.pdf",
    img: "https://images.unsplash.com/photo-1509266272358-7701da638078?w=600&auto=format&fit=crop&q=60",
  },
];

export default function LatestResources() {
  const [resources] = useState(initialResources);
  const location = useLocation(); 
  const isHomePage = location.pathname === "/";

  const handleDownload = (file) => {
    const link = document.createElement("a");
    link.href = file;
    link.download = file.split("/").pop();
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div>
      <div
        className={`w-full py-20 bg-gradient-to-b from-[#f0f4f8] to-[#ffffff] flex flex-col items-center ${
          isHomePage ? "mt-0" : "mt-10"
        }`}
      >
        <h1 className="text-5xl font-bold text-gray-800 mb-3 text-center">
          Latest <span className="text-[#3375b9]">Resources</span>
        </h1>
        <p className="text-gray-600 text-lg mb-12 text-center max-w-xl">
          Explore our free and up-to-date learning materials designed to boost your skills.
          Download instantly and start learning today!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl w-full px-6">
          {resources.map((res, index) => (
            <div
              key={index}
              className="bg-white rounded-md shadow-xl hover:shadow-2xl transition transform hover:-translate-y-2 border border-gray-200 flex flex-col justify-between overflow-hidden"
            >
              {res.img && (
                <img
                  src={res.img}
                  alt={res.title}
                  className="w-full h-52 object-cover rounded mb-6"
                />
              )}

              <div className="p-6 flex flex-col justify-between flex-1">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">{res.title}</h2>
                  <p className="text-gray-500 text-sm">{res.subTitle}</p>
                </div>

                <button
                  onClick={() => handleDownload(res.file)}
                  className="mt-auto bg-[#3375b9] text-white px-5 py-3 rounded-full font-medium flex items-center justify-center gap-3 shadow hover:scale-105 transition transform"
                >
                  <FaDownload /> Download
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* <Footer/> */}
    </div>
  );
}
