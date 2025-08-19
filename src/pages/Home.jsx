import React from "react";
import Hero from "../components/Hero";
import OtherSection from "../components/OtherSection";
import Blog from "../components/Blog"; // Import your blog component

const Home = () => {
  return (
    <div>
      <Hero />
      <OtherSection />
      
      {/* Blog Section with an ID so we can scroll to it */}
      <div id="blogs">
        <Blog />
      </div>
    </div>
  );
};

export default Home;
