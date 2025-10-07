import React from "react";
import { useNavigate } from "react-router-dom";

const BlogsDetails = () => {
  const navigate = useNavigate();

  const allBlogs = [
    { id: 1, title: "Mastering Dictation Speed Techniques", desc: "Learn advanced dictation speed techniques...", image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600&auto=format&fit=crop&q=60" },
    { id: 2, title: "Best Practices for SSC Skill Test", desc: "Discover proven preparation strategies...", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=60" },
    { id: 3, title: "Common Mistakes in Dictation Practice", desc: "Avoid the top 10 dictation errors...", image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&auto=format&fit=crop&q=60" },
    { id: 4, title: "How to Build Speed in Dictation Practice", desc: "Discover simple methods to move from 80 WPM to 100 WPM...", image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&auto=format&fit=crop&q=80" },
    { id: 5, title: "Developing Accuracy in Dictation Writing", desc: "Focus on methods to maintain top-level accuracy...", image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&auto=format&fit=crop&q=80" },
    { id: 6, title: "Stenography Routine for Beginners", desc: "Daily routine tips for beginners...", image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&auto=format&fit=crop&q=80" },
  ];

  return (
    <div className="bg-[#eef5fb] min-h-screen py-16 px-6 mt-10">
      <h1 className="text-4xl font-bold text-center mb-10 text-gray-800">
        All <span className="text-[#2874A6]">Blogs</span>
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {allBlogs.map((blog) => (
          <div key={blog.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2 overflow-hidden">
            <img src={blog.image} alt={blog.title} className="w-full h-48 object-cover" />
            <div className="p-5 text-left">
              <h2 className="text-lg font-semibold mb-2 text-gray-800">{blog.title}</h2>
              <p className="text-gray-600 text-sm mb-4">{blog.desc}</p>
              <button
                onClick={() => navigate(`/blog/${blog.id}`, { state: blog })}
                className="bg-[#2874A6] text-white px-5 py-2 rounded-full text-sm hover:bg-[#1B4F72] transition"
              >
                Read Blog
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogsDetails;
