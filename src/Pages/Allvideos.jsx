import React from "react";
import { FaYoutube } from "react-icons/fa";
import Footer from "../Component/Footer";

const AllVideos = () => {
  // Array of videos with title, subheading, link, and optional custom thumbnail
  const videos = [
    {
      title: "Dictation Practice #1",
      subheading: "Learn basic dictation skills step by step.",
      link: "https://www.youtube.com/watch?v=VIDEO_ID_1",
      thumbnail:
        "https://images.unsplash.com/photo-1726409724841-016b6f4f8b1b?w=600&auto=format&fit=crop&q=60",
    },
    {
      title: "Dictation Practice #2",
      subheading: "Advanced dictation techniques explained.",
      link: "https://www.youtube.com/watch?v=VIDEO_ID_2",
      thumbnail:
        "https://images.unsplash.com/photo-1726409724841-016b6f4f8b1b?w=600&auto=format&fit=crop&q=60",
    },
    {
      title: "Dictation Practice #3",
      subheading: "Improve your listening and writing speed.",
      link: "https://www.youtube.com/watch?v=VIDEO_ID_3",
      thumbnail:
        "https://images.unsplash.com/photo-1726409724841-016b6f4f8b1b?w=600&auto=format&fit=crop&q=60",
    },
    {
      title: "Dictation Practice #4",
      subheading: "Master shorthand dictation in less time.",
      link: "https://www.youtube.com/watch?v=VIDEO_ID_4",
      thumbnail:
        "https://images.unsplash.com/photo-1726409724841-016b6f4f8b1b?w=600&auto=format&fit=crop&q=60",
    },
    {
      title: "Dictation Practice #5",
      subheading: "Improve transcription accuracy with this guide.",
      link: "https://www.youtube.com/watch?v=VIDEO_ID_5",
      thumbnail:
        "https://images.unsplash.com/photo-1726409724841-016b6f4f8b1b?w=600&auto=format&fit=crop&q=60",
    },
    {
      title: "Dictation Practice #6",
      subheading: "Learn dictation for exam preparation.",
      link: "https://www.youtube.com/watch?v=VIDEO_ID_6",
      thumbnail:
        "https://images.unsplash.com/photo-1726409724841-016b6f4f8b1b?w=600&auto=format&fit=crop&q=60",
    },
  ];

  // Function to get thumbnail (custom or YouTube default)
  const getThumbnail = (video) => {
    if (video.thumbnail) return video.thumbnail;
    const videoId = video.link.split("v=")[1];
    return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  };

  return (
    <>
      <div className="bg-[#fdf8e1] py-12 px-6 flex justify-center mt-14">
        <div className="w-full max-w-5xl">
          {/* Heading */}
          <h2 className="text-left text-2xl md:text-3xl font-semibold mb-2">
            All YouTube Dictation Videos
          </h2>
          <p className="text-left text-gray-700 mb-8">
            Watch all our dictation lessons and improve your shorthand listening and writing skills at your own pace.
          </p>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10">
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
                  <h3 className="text-sm font-medium text-gray-800">
                    {video.title}
                  </h3>
                  <p className="text-xs text-gray-600 mt-1">
                    {video.subheading}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Section */}
      {/* <Footer /> */}
    </>
  );
};

export default AllVideos;
