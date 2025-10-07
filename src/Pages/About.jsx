import React from "react";

const AboutSection = () => {
  return (
    <section className="w-full flex flex-col md:flex-row min-h-[250px]">
      
      {/* Left Content */}
      <div className="bg-[#fdf8e1] flex-1 flex items-center justify-center px-6 py-8">
        <div className="max-w-md">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            I’m <span className="text-blue-600">Suman Dutta</span>
          </h2>
          <h3 className="text-sm font-semibold text-gray-800 mb-2">
            I am a dedicated Dictation Teacher with 25+ years of experience in stenography training for 
            SSC Stenographers Group C & D.
          </h3>
          <p className="text-gray-700 text-xs leading-relaxed">
            I help aspirants develop shorthand speed, accurate outlines, and confident transcription 
            skills by training with realistic dictation passages, proven note-taking methods, and focused 
            transcription drills.
          </p>
        </div>
      </div>

      {/* Right Image */}
      <div className="flex-1">
        <img 
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8d29tYW58ZW58MHx8MHx8fDA%3D"   // public folder
          alt="Suman Dutta" 
          className="w-full h-[550px] object-cover"
        />
      </div>
    </section>
  );
};

export default AboutSection;
