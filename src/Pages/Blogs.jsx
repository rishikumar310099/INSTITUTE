import React from "react";
import { useNavigate } from "react-router-dom";

const Blogs = () => {
  const navigate = useNavigate();

  const blogs = [
    {
      id: 1,
      title: "How to Build Speed in Dictation Practice",
      desc: "Discover simple methods to move from 80 WPM to 100 WPM with consistency, accuracy, and confidence.",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&auto=format&fit=crop&q=80",
    },
    {
      id: 2,
      title: "Best Practices for SSC Skill Test",
      desc: "Proven strategies to excel in SSC skill test preparation.",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=60",
    },
    {
      id: 3,
      title: "Common Mistakes in Dictation Practice",
      desc: "Avoid the top 10 dictation errors to improve accuracy.",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&auto=format&fit=crop&q=60",
    },
  ];

  return (
    <div className="bg-[#d1e3f0] py-12 px-6 flex justify-center">
      <div className="w-full max-w-6xl">
        <h2 className="text-left text-xl md:text-2xl font-semibold mb-2">
          Latest Blogs & Stenography Tips
        </h2>
        <p className="text-left text-gray-700 mb-8">
          Explore practical advice, proven techniques, and expert insights to boost your dictation speed, accuracy, and SSC skill test preparation.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-lg shadow-sm overflow-hidden cursor-pointer"
              onClick={() => navigate(`/blog/${blog.id}`, { state: blog })}
            >
              <img src={blog.image} alt={blog.title} className="w-full h-40 object-cover" />
              <div className="p-4 text-left">
                <h3 className="font-semibold text-base mb-2">{blog.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{blog.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <button
            onClick={() => navigate("/blogs")}
            className="bg-white px-8 py-2 rounded-full shadow-md border border-gray-200 text-black font-medium hover:shadow-lg transition"
          >
            Explore All
          </button>
        </div>
      </div>
    </div>
  );
};

export default Blogs;
