import React from "react";
import { FaYoutube } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const YoutubeLessons = () => {
  const navigate = useNavigate();

  // Array of videos with title, subheading, link, and optional custom thumbnail
  const videos = [
    {
      title: "Dictation Practice #1",
      subheading: "Learn basic dictation skills step by step.",
      link: "https://www.youtube.com/watch?v=VIDEO_ID_1",
      thumbnail: "https://images.unsplash.com/photo-1726409724841-016b6f4f8b1b?w=600&auto=format&fit=crop&q=60",
    },
    {
      title: "Dictation Practice #2",
      subheading: "Advanced dictation techniques explained.",
      link: "https://www.youtube.com/watch?v=VIDEO_ID_2",
      thumbnail: "https://images.unsplash.com/photo-1726409724841-016b6f4f8b1b?w=600&auto=format&fit=crop&q=60",
    },
    {
      title: "Dictation Practice #3",
      subheading: "Improve your listening and writing speed.",
      link: "https://www.youtube.com/watch?v=VIDEO_ID_3",
      thumbnail: "https://images.unsplash.com/photo-1726409724841-016b6f4f8b1b?w=600&auto=format&fit=crop&q=60",
    },
  ];

  // Function to get thumbnail (custom or YouTube default)
  const getThumbnail = (video) => {
    if (video.thumbnail) return video.thumbnail;
    const videoId = video.link.split("v=")[1];
    return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  };

  return (
    <div className="bg-[#fdf8e1] py-12 px-6 flex justify-center">
      <div className="w-full max-w-3xl">
        {/* Heading */}
        <h2 className="text-left text-xl md:text-2xl font-semibold mb-2">
          Latest YouTube Lessons
        </h2>
        <p className="text-left text-gray-700 mb-8">
          Learn dictation anywhere, anytime. Watch my latest YouTube dictation practice sessions and follow along.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10 ">
          {videos.map((video, index) => (
            <a
              key={index}
              href={video.link}
              target="_blank"
              rel="noopener noreferrer"
              className="relative bg-white rounded-lg overflow-hidden transform hover:scale-105 shadow-md shadow-red-400 transition"
            >
              <img
                src={getThumbnail(video)}
                alt={video.title}
                className="w-full h-48 object-cover"
              />
              {/* YouTube icon overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <FaYoutube className="text-red-600 text-6xl opacity-80" />
              </div>
              <div className="p-3 bg-white">
                <h3 className="text-sm font-medium text-gray-800">{video.title}</h3>
                <p className="text-xs text-gray-600 mt-1">{video.subheading}</p>
              </div>
            </a>
          ))}
        </div>

        {/* Explore All Videos Button */}
        <div className="flex justify-center">
          <button
            onClick={() => navigate("/all-videos")}
            className="bg-white px-6 py-2 rounded-full shadow-md border border-gray-200 text-black font-medium hover:shadow-lg transition"
          >
            Explore All Videos
          </button>
        </div>
      </div>
    </div>
  );
};

export default YoutubeLessons;
