import React from "react";
import { Link } from "react-router-dom";

// SVG Icons (PhoneIcon & MailIcon) same as before
const PhoneIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"/>
  </svg>
);

const MailIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"/>
  </svg>
);

function Footer() {
  return (
    <footer className="bg-[#fcf8e3] py-12 px-6 font-sans relative mt- w-full border-t border-gray-200 shadow-inner">
      <div className="absolute left-1/2 -top-4 transform -translate-x-1/2 bg-[#fcf8e3] px-6 py-1.5 rounded-t-2xl shadow-sm text-center font-bold text-black text-sm">
        SSC SHORTHAND ACADEMY
      </div>

      <div className="max-w-screen-lg mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-y-10 md:gap-x-8 items-start">
          <div className="md:col-span-2 flex justify-center md:justify-start">
            <div className="flex space-x-12 text-bold text-black">
              <div className="flex flex-col space-y-3">
                <Link to="/" className="hover:underline">Home</Link>
                <Link to="/resources" className="hover:underline">Resources</Link>
              </div>
              <div className="flex flex-col space-y-3">
                <Link to="/about" className="hover:underline">About</Link>
                <Link to="/contact" className="hover:underline">Contact</Link>
              </div>
              <div className="flex flex-col space-y-3">
                <Link to="/courses" className="hover:underline">Courses</Link>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 text-sm text-black leading-relaxed text-center md:text-left">
            <p>
              Join our learning center and start your journey towards fluency
              today. Our experienced teachers and engaging courses will help you
              improve your English skills and achieve your goals. Enroll now and
              discover the power of language!
            </p>
          </div>

          <div className="md:col-span-1 space-y-4 text-sm justify-self-center md:justify-self-end">
            <div className="flex items-center text-black">
              <PhoneIcon className="w-4 h-4 mr-2.5 flex-shrink-0" />
              <span>0093786754378</span>
            </div>
            <div className="flex items-center text-black">
              <MailIcon className="w-4 h-4 mr-2.5 flex-shrink-0" />
              <span>EnglishLearning@gmail.com</span>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <hr className="border-t border-gray-300/70" />
        </div>

        <div className="text-center mt-6">
          <p className="text-xs text-gray-500">
            © 2023 SSC Shorthand Academy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
