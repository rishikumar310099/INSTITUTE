import React from "react";
import { Routes, Route } from "react-router-dom";

import Nav from "./Component/Nav";
import AboutSection from "./Pages/About";
import Herosection from "./Pages/Herosection";
import Offers from "./Pages/Offers";
import YoutubeLessons from "./Pages/YoutubeLessons";
import Blogs from "./Pages/Blogs";
import Testimonials from "./Pages/Testimonials";
import Contact from "./Pages/Contact";
import Footer from "./Component/Footer";
import Resources from "./Pages/Resources";
import AllVideos from "./Pages/Allvideos";
import BlogsDetails from "./Pages/AllBlogs";
import SingleBlog from "./Pages/SingleBlog";
import ScrollToTop from "./Component/ScrollToTop";

const App = () => {
  return (
    <>
      <Nav />
       <ScrollToTop />
      <Routes>
       
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <Herosection />
              <AboutSection />
              <Offers />
              <YoutubeLessons />
              <Blogs />
              <Testimonials />
              <Resources />
              <Contact />
            </>
          }
        />

        {/* Other Pages */}
        <Route path="/courses" element={<AllVideos />} />
        <Route path="/all-videos" element={<AllVideos />} />
        <Route path="/blogs" element={<BlogsDetails />} />
        <Route path="/blog/:id" element={<SingleBlog />} />
        <Route path="/resources" element={<Resources />} />   {/* ✅ Fixed path */}
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<AboutSection />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
