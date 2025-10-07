import React from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowLeft, FaWhatsapp, FaLink } from "react-icons/fa";

export default function SingleBlog() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const blog = location.state || null; // Safe guard

  const relatedBlogs = [
    {
      id: 2,
      title: "Best Practices for SSC Skill Test",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=60",
    },
    {
      id: 3,
      title: "Common Mistakes in Dictation Practice",
      image:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&auto=format&fit=crop&q=60",
    },
  ];

  const handleShare = (platform) => {
    const url = window.location.href;
    if (platform === "whatsapp") {
      window.open(`https://wa.me/?text=${encodeURIComponent(url)}`, "_blank");
    } else if (platform === "copy") {
      navigator.clipboard.writeText(url);
      alert("🔗 Blog link copied to clipboard!");
    }
  };

  if (!blog) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#eef5fb] text-gray-700">
        <p className="text-lg">Blog not found or page refreshed without data.</p>
        <button
          onClick={() => navigate("/blogs")}
          className="mt-4 bg-[#2874A6] text-white px-5 py-2 rounded-full hover:bg-[#1B4F72] transition"
        >
          Back to Blogs
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#eef5fb] min-h-screen py-16 px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8 relative"
      >
        {/* Back Button */}
        <button
          onClick={() => navigate("/blogs")}
          className="absolute top-6 left-6 flex items-center gap-2 text-[#2874A6] hover:text-[#1B4F72] transition"
        >
          <FaArrowLeft /> <span>Back</span>
        </button>

        {/* Blog Image */}
        {blog.image && (
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-72 object-cover rounded-xl mb-6 mt-10"
          />
        )}

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800 leading-tight">
          {blog.title}
        </h1>

        {/* Description */}
        <p className="text-gray-600 text-base mb-8 leading-relaxed">
          {blog.desc || blog.content || "This blog currently has no description."}
        </p>

        {/* Share Buttons */}
        <div className="flex items-center gap-4 mt-8">
          <span className="font-semibold text-gray-700">Share:</span>
          <button
            onClick={() => handleShare("whatsapp")}
            className="bg-green-500 text-white p-2 rounded-full hover:bg-green-600 transition"
          >
            <FaWhatsapp />
          </button>
          <button
            onClick={() => handleShare("copy")}
            className="bg-gray-300 text-gray-700 p-2 rounded-full hover:bg-gray-400 transition"
          >
            <FaLink />
          </button>
        </div>
      </motion.div>

      {/* Related Blogs */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="max-w-6xl mx-auto mt-16"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
          Related <span className="text-[#2874A6]">Blogs</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {relatedBlogs.map((r) => (
            <motion.div
              key={r.id}
              whileHover={{ scale: 1.03 }}
              className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition"
              onClick={() => navigate(`/blog/${r.id}`, { state: r })}
            >
              <img
                src={r.image}
                alt={r.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 text-left">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {r.title}
                </h3>
                <p className="text-sm text-gray-500">Read more →</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
